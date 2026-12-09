"""Nightly job: real supermarket prices and deals for every area the families chose.

Reads the families from Firestore (areas + list items), downloads the official
price-transparency files of a few chains for one branch per chain in each area,
matches the list items to products, and writes prices/{area} and deals/{area}.
Runs on GitHub Actions (free for public repos); Firestore usage is a few
documents per area per night, far inside the free Spark plan.
Without the FIREBASE_SERVICE_ACCOUNT secret it runs as a dry run on DRY_AREAS.
"""
import asyncio, glob, json, os, re, shutil, sys, time
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta

from il_supermarket_scarper import ScraperFactory
from il_supermarket_scarper.utils.file_output import DiskFileOutput

CHAINS = [  # (factory name, Hebrew name)
    ("SHUFERSAL", "שופרסל"),
    ("RAMI_LEVY", "רמי לוי"),
    ("YOHANANOF", "יוחננוף"),
    ("OSHER_AD", "אושר עד"),
    ("VICTORY_NEW_SOURCE", "ויקטורי"),
]
WORK = "/tmp/prices"
IL = timezone(timedelta(hours=2))
SA = os.environ.get("FIREBASE_SERVICE_ACCOUNT", "").strip()
DRY = not SA or os.environ.get("DRY") == "1"


def log(*a):
    print(*a, flush=True)


def area_key(a):
    a = re.sub(r"[\/.#$\[\]]", " ", str(a or "").strip().lower())
    return re.sub(r"\s+", " ", a)[:60]


FINALS = str.maketrans("ךםןףץ", "כמנפצ")


def norm(s):
    s = str(s or "").translate(FINALS)
    s = re.sub(r"[\"'׳״`\-–_,.()]", " ", s)
    s = s.replace("קריית", "קרית").replace("קרייה", "קריה")
    return re.sub(r"\s+", " ", s).strip()


# ---------- downloading ----------
async def fetch(chain, types, store_id=None, limit=1):
    out = os.path.join(WORK, chain, "_".join(types) + (f"_{store_id}" if store_id else ""))
    if os.path.isdir(out) and os.listdir(out):
        return out
    os.makedirs(out, exist_ok=True)
    try:
        scr = ScraperFactory.get(chain)(file_output=DiskFileOutput(out))
        n = 0
        async for _ in scr.scrape(files_types=types, store_id=store_id, limit=limit):
            n += 1
        log(f"  {chain} {types} store={store_id}: {n} file(s)")
    except Exception as e:  # one chain failing must not stop the others
        log(f"  {chain} {types} store={store_id}: FAILED {e}")
    return out


def xml_files(folder):
    fs = [f for f in glob.glob(os.path.join(folder, "**", "*"), recursive=True)
          if os.path.isfile(f) and not f.endswith((".json", ".gz", ".zip"))]
    return sorted(fs, key=os.path.getsize, reverse=True)


def parse(path):
    try:
        raw = open(path, "rb").read()
        if raw[:2] in (b"\xff\xfe", b"\xfe\xff"):
            raw = raw.decode("utf-16").encode("utf-8")
        raw = re.sub(rb"^\s*<\?xml[^>]*\?>", b"", raw.lstrip(b"\xef\xbb\xbf"))
        return ET.fromstring(raw)
    except Exception as e:
        log("  parse error", path, e)
        return None


def rows(root, need):
    """Every element that has all the `need` children (case-insensitive) -> dict."""
    out = []
    for el in root.iter():
        kids = {c.tag.split("}")[-1].lower(): (c.text or "").strip() for c in el}
        if all(k in kids for k in need):
            out.append((el, kids))
    return out


# ---------- stores ----------
async def stores_of(chain):
    folder = await fetch(chain, ["STORE_FILE"])
    res = []
    for f in xml_files(folder):
        root = parse(f)
        if root is None:
            continue
        for _, k in rows(root, ["storeid"]):
            res.append({"id": k.get("storeid", "").lstrip("0") or "0",
                        "raw_id": k.get("storeid", ""),
                        "name": k.get("storename", ""), "city": k.get("city", ""),
                        "addr": k.get("address", "")})
        if res:
            break
    log(f"  {chain}: {len(res)} stores")
    return res


def pick_store(stores, area):
    a = norm(area)
    if not a:
        return None
    exact = [s for s in stores if norm(s["city"]) == a]
    loose = [s for s in stores if a in norm(s["city"]) or a in norm(s["name"]) or a in norm(s["addr"])]
    for group in (exact, loose):
        if group:
            # prefer a regular branch over express / online
            group = [s for s in group if not re.match(r"\s*be\b", s["name"], re.I) and "פארם" not in s["name"]] or group
            group.sort(key=lambda s: (bool(re.search(r"אקספרס|express|online|אונליין|דיל|גוד", s["name"], re.I)), s["name"]))
            return group[0]
    return None


# ---------- prices ----------
def num(x):
    try:
        return float(str(x).replace(",", "."))
    except Exception:
        return None


async def products_of(chain, store):
    folder = await fetch(chain, ["PRICE_FULL_FILE"], store_id=int(store["id"]))
    prods = {}
    for f in xml_files(folder):
        root = parse(f)
        if root is None:
            continue
        for _, k in rows(root, ["itemcode", "itemname", "itemprice"]):
            p = num(k.get("itemprice"))
            if not p or p <= 0:
                continue
            uq = (k.get("unitqty", "") + " " + k.get("unitofmeasure", "")).lower()
            weighed = k.get("bisweighted") == "1" or bool(re.search(r"ק.?ג|קילו|kg", uq))
            prods[k["itemcode"]] = {"n": k["itemname"], "p": p, "w": weighed,
                                    "u": num(k.get("unitofmeasureprice"))}
        if prods:
            break
    log(f"  {chain} {store['id']}: {len(prods)} products")
    return prods


async def promos_of(chain, store, products, wanted=()):
    folder = await fetch(chain, ["PROMO_FULL_FILE"], store_id=int(store["id"]))
    out = []
    for f in xml_files(folder):
        root = parse(f)
        if root is None:
            continue
        for el, k in rows(root, ["promotiondescription"]):
            codes = [ (c.text or "").strip() for c in el.iter() if c.tag.split("}")[-1].lower() == "itemcode"]
            names = [products[c]["n"] for c in codes if c in products][:3]
            if not names:
                continue
            price = num(k.get("discountedprice"))
            out.append({"n": names[0], "desc": k["promotiondescription"][:80],
                        "price": price if price and price > 0 else None,
                        "until": (k.get("promotionenddate") or "")[:10]})
        if out:
            break
    stems = [[stem(w) for w in norm(n).split() if w not in STOP] for n in wanted]
    hit = lambda d: any(ws and all(w in norm(d["n"]) for w in ws) for ws in stems)
    for d in out:
        d["hit"] = hit(d)
    out.sort(key=lambda d: not d["hit"])
    for d in out:
        d.pop("hit", None)
    return out


STOP = {"של", "עם", "ללא", "בטעם", "טרי", "טריים", "טריות"}


def stem(w):
    """Rough Hebrew base form: עגבניות/עגבניה -> עגבנ, מלפפונים -> מלפפונ."""
    if len(w) >= 5:
        for suf in ("ימ", "ות", "יה"):
            if w.endswith(suf):
                w = w[:-2]
                break
    if len(w) >= 5 and w[-1] in "יהת":
        w = w[:-1]
    return w


PROCESSED = ("בחומצ", "במלח", "במי מלח", "כבוש", "חמוצ", "קורניש", "ציפס", "מיובש", "קפוא", "משומר", "רסק", "מרוסק", "חתוכ", "מרוכז", "אבקת", "שרי", "אורגני", "מיצ", "ממרח", "רוטב")


def match(name, prods, weighed_hint):
    """Typical price of the product the list item most likely means."""
    words = [stem(w) for w in norm(name).split() if w not in STOP]
    if not words:
        return None
    cands = []
    for p in prods.values():
        pn = norm(p["n"])
        toks = pn.split()
        if not toks or not all(w in pn for w in words):
            continue
        if not toks[0].startswith(words[0]) or p["p"] > 150:
            continue  # "milk chocolate" is not milk
        exact = stem(toks[0]) == words[0]
        processed = any(x in pn for x in PROCESSED) and not any(x in norm(name) for x in PROCESSED)
        cands.append({"p": p, "exact": exact, "proc": processed, "nt": len(toks)})
    if not cands:
        return None
    if DRY:
        log("      cands:", " | ".join(sorted({c["p"]["n"] for c in cands}, key=len)[:10]))
    for key in ("exact", "proc_ok"):
        if key == "exact":
            sub = [c for c in cands if c["exact"]]
        elif key == "proc_ok":
            sub = [c for c in cands if not c["proc"]]
        else:
            sub = [c for c in cands if c["p"]["w"]] if weighed_hint else cands
        cands = sub or cands
    plain = [c for c in cands if c["nt"] <= len(words)]
    if plain:  # the bare product name, e.g. "עגבניה" sold by weight
        cands = plain
    mn = min(c["nt"] for c in cands)
    short = sorted([c["p"] for c in cands if c["nt"] <= mn + 2], key=lambda p: p["p"])[:9]
    return short[(len(short) - 1) // 2]


# ---------- main ----------
# Always priced, so the comparison is ready as soon as someone adds these.
COMMON = {n: "kg" for n in ["עגבניות", "מלפפונים", "בצל", "תפוחי אדמה", "גזר", "פלפל", "בננות", "תפוחים", "לימון", "אבוקדו", "חסה"]}
COMMON.update({n: "u" for n in ["חלב", "ביצים", "לחם", "גבינה לבנה", "קוטג", "גבינה צהובה", "יוגורט", "חמאה", "שמנת", "אורז", "פסטה", "קמח", "סוכר", "שמן", "קפה", "תה", "טחינה", "חומוס", "טונה", "קטשופ", "שוקו", "מים מינרליים", "נייר טואלט", "סבון כלים", "חזה עוף", "שניצל", "בשר טחון"]})


def load_families():
    import firebase_admin
    from firebase_admin import credentials, firestore
    firebase_admin.initialize_app(credentials.Certificate(json.loads(SA)))
    db = firestore.client()
    by_area = {}
    for d in db.collection("families").stream():
        v = d.to_dict() or {}
        cities = {(a or {}).get("city", "") for a in (v.get("areas") or {}).values()}
        names = {}
        for src in [v.get("items") or {}] + [(c or {}).get("items") or {} for c in (v.get("carts") or {}).values()]:
            for it in src.values():
                if isinstance(it, dict) and it.get("n"):
                    names[it["n"]] = it.get("u") or ""
        for c in cities:
            if area_key(c):
                a = by_area.setdefault(area_key(c), {"area": c.strip(), "items": dict(COMMON)})
                a["items"].update(names)
    return db, by_area


async def main():
    shutil.rmtree(WORK, ignore_errors=True)
    if DRY:
        log("DRY RUN (no Firestore)")
        db = None
        areas = [a.strip() for a in os.environ.get("DRY_AREAS", "קרית ביאליק").split(",") if a.strip()]
        sample = {"עגבניות": "kg", "מלפפונים": "kg", "חלב": "u", "ביצים": "u", "לחם": "u", "בננות": "kg", "גבינה לבנה": "u", "קוטג": "u"}
        by_area = {area_key(a): {"area": a, "items": dict(sample)} for a in areas}
    else:
        db, by_area = load_families()
    log("areas:", [v["area"] for v in by_area.values()])
    if not by_area:
        return
    stores = {c: await stores_of(c) for c, _ in CHAINS}
    today = datetime.now(IL).strftime("%d/%m/%Y")
    for key, a in by_area.items():
        log(f"== {a['area']} ({len(a['items'])} items)")
        cols, deals = [], []
        for chain, heb in CHAINS:
            st = pick_store(stores[chain], a["area"])
            if not st:
                log(f"  {heb}: no branch in area")
                continue
            prods = await products_of(chain, st)
            if not prods:
                continue
            cols.append((heb, st, prods))
            for d in (await promos_of(chain, st, prods, a["items"].keys()))[:40]:
                d.update(store=heb, branch=st["name"])
                deals.append(d)
        if not cols:
            log("  no stores found for area; skipping")
            continue
        rows_out = []
        for n, u in sorted(a["items"].items()):
            pr, unit = [], ""
            for _, _, prods in cols:
                m = match(n, prods, u == "kg")
                pr.append(round(m["p"], 2) if m else None)
                if DRY:
                    log(f"    {n} -> {m['n'] if m else '-'} {m['p'] if m else ''}")
                if m and m["w"]:
                    unit = "לק״ג"
            if any(p is not None for p in pr):
                rows_out.append({"n": n, "unit": unit, "prices": pr})
        stores_out = []
        for i, (heb, st, _) in enumerate(cols):
            got = [r["prices"][i] for r in rows_out if r["prices"][i] is not None]
            stores_out.append({"name": heb, "branch": st["name"], "total": round(sum(got), 2),
                               "missing": len(rows_out) - len(got)})
        doc = {"area": a["area"], "date": today, "who": "מחירים רשמיים מהרשתות",
               "note": "מחיר ליחידה או לק״ג, לפי הסניף הקרוב באזור. מבצעים לא כלולים בסכום.",
               "stores": stores_out, "items": rows_out, "t": int(time.time() * 1000)}
        ddoc = {"area": a["area"], "date": today, "items": deals[:120], "t": int(time.time() * 1000)}
        log(json.dumps({"stores": stores_out, "sample": rows_out[:8], "deals": len(deals)}, ensure_ascii=False))
        if db is not None:
            db.collection("prices").document(key).set(doc)
            db.collection("deals").document(key).set(ddoc)
            log("  saved")


asyncio.run(main())
