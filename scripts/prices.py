"""Nightly job: real supermarket prices and deals for every area the families chose.

Reads the families from Firestore (areas + list items), downloads the official
price-transparency files of a few chains for one branch per chain in each area,
matches the list items to products, and writes prices/{area} and deals/{area}.
Runs on GitHub Actions (free for public repos); Firestore usage is a few
documents per area per night, far inside the free Spark plan.
Without the FIREBASE_SERVICE_ACCOUNT secret it runs as a dry run on DRY_AREAS.
"""
import asyncio, glob, hashlib, json, os, re, shutil, sys, time, zlib
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta

from il_supermarket_scarper import ScraperFactory
from il_supermarket_scarper.utils.file_output import DiskFileOutput

CHAINS = [  # (factory name, Hebrew name): every grocery chain the scraper knows
    ("SHUFERSAL", "שופרסל"),
    ("RAMI_LEVY", "רמי לוי"),
    ("YOHANANOF", "יוחננוף"),
    ("OSHER_AD", "אושר עד"),
    ("VICTORY_NEW_SOURCE", "ויקטורי"),
    ("YAYNO_BITAN_AND_CARREFOUR", "קרפור / יינות ביתן"),
    ("HAZI_HINAM", "חצי חינם"),
    ("TIV_TAAM", "טיב טעם"),
    ("MAHSANI_ASHUK_NEW_SOURCE", "מחסני השוק"),
    ("KESHET", "קשת טעמים"),
    ("KING_STORE", "קינג סטור"),
    ("MAAYAN_2000", "מעיין 2000"),
    ("NETIV_HASED", "נתיב החסד"),
    ("POLIZER", "פוליצר"),
    ("SALACH_DABACH", "סאלח דבאח"),
    ("SHEFA_BARCART_ASHEM", "שפע ברכת השם"),
    ("SHUK_AHIR", "שוק העיר"),
    ("STOP_MARKET", "סטופ מרקט"),
    ("SUPER_YUDA", "סופר יודה"),
    ("SUPER_SAPIR", "סופר ספיר"),
    ("FRESH_MARKET_AND_SUPER_DOSH", "פרשמרקט"),
    ("ZOL_VEBEGADOL", "זול ובגדול"),
    ("CITY_MARKET_SHOPS", "סיטי מרקט"),
    ("HET_COHEN_NEW_SOURCE", "ח. כהן"),
    ("MESHMAT_YOSEF_1", "משנת יוסף"),
    ("MESHMAT_YOSEF_2", "משנת יוסף"),
]
TIMEOUT = 90  # seconds per download
MAX_KM = 15      # stores are collected up to this distance; each person picks 3/5/10/15 km in the app
MAX_STORES = 30
PAR = 5  # stores downloaded at the same time  # nearest stores priced per area
SKIP_STORE = re.compile(r"אונליין|online|אינטרנט|משלוח|מחסן|לוגיסטי|^\s*be\b|פארם|מרלו|מרכז הפצה", re.I)
WORK = "/tmp/prices"
IL = timezone(timedelta(hours=2))
SA = os.environ.get("FIREBASE_SERVICE_ACCOUNT", "").strip()
DRY = not SA or os.environ.get("DRY") == "1"


T0 = time.time()


def log(*a):
    print(f"[{int(time.time() - T0)}s]", *a, flush=True)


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
        n = 0
        # today's file may not be out yet early in the morning: fall back to yesterday
        for when in (None, datetime.now(IL) - timedelta(days=1), datetime.now(IL) - timedelta(days=2)):
            scr = ScraperFactory.get(chain)(file_output=DiskFileOutput(out))

            async def run():
                k = 0
                async for _ in scr.scrape(files_types=types, store_id=store_id, limit=limit, when_date=when):
                    k += 1
                return k
            try:  # a slow chain server must not hold up everyone else
                n += await asyncio.wait_for(run(), timeout=TIMEOUT)
            except asyncio.TimeoutError:
                log(f"  {chain} {types} store={store_id}: timed out")
                break
            if n or any(os.scandir(out)):
                break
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


# ---------- distance ----------
import math, urllib.request, urllib.parse
GEO, GEO_DIRTY, CBS = {}, [False], {}
UA = "family-shopping-list-prices/1.0 (https://github.com/techshe2166-commits/family-shopping-list)"


def http_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "he"})
    with urllib.request.urlopen(req, timeout=30) as r:
        return json.loads(r.read().decode("utf-8"))


def load_cbs():
    """Official locality codes (the chains often write 9500 instead of קרית ביאליק)."""
    try:
        url = "https://data.gov.il/api/3/action/datastore_search?resource_id=5c78e9fa-c2e2-4771-93ff-7f400a12f7ba&limit=2000"
        for r in http_json(url)["result"]["records"]:
            code = str(r.get("סמל_ישוב") or "").strip().lstrip("0")
            name = re.sub(r"\s+", " ", str(r.get("שם_ישוב") or "")).strip()
            if code and name:
                CBS[code] = name
        log(f"  locality codes: {len(CBS)}")
    except Exception as e:
        log("  locality codes FAILED", e)


def city_name(c):
    c = str(c or "").strip()
    return CBS.get(c.lstrip("0"), c) if c.isdigit() else c


def geocode(q):
    q = re.sub(r"\s+", " ", str(q or "")).strip()
    k = norm(q)
    if not k:
        return None
    if k in GEO:
        return GEO[k] or None
    pt = None
    try:
        time.sleep(1.1)  # OpenStreetMap's free geocoder: at most one request per second
        res = http_json("https://nominatim.openstreetmap.org/search?" + urllib.parse.urlencode(
            {"q": q, "format": "json", "limit": 1, "countrycodes": "il"}))
        if res:
            pt = [round(float(res[0]["lat"]), 5), round(float(res[0]["lon"]), 5)]
    except Exception as e:
        log("  geocode failed", q, type(e).__name__)
        return None  # not cached: try again next run
    GEO[k] = pt or 0
    GEO_DIRTY[0] = True
    return pt


def km(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a[0], a[1], b[0], b[1]))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 6371 * 2 * math.asin(math.sqrt(h))


def store_point(s):
    city = city_name(s["city"])
    cpt = geocode(city) if city else None
    addr = re.sub(r"\s+", " ", s.get("addr") or "").strip()
    if addr and city and addr != city and len(addr) > 3:
        pt = geocode(f"{addr}, {city}")
        if pt and (not cpt or km(pt, cpt) < 8):  # a wrong street match far away: use the city
            return pt, city
    return cpt, city


def near_stores(stores, area):
    """All branches of all chains within MAX_KM of the area, nearest first."""
    center = geocode(area)
    if not center:
        log("  could not place area on the map:", area)
        return []
    out = []
    for chain, heb in CHAINS:
        for s in stores.get(chain) or []:
            if SKIP_STORE.search(s["name"] or ""):
                continue
            city = city_name(s["city"])
            cpt = geocode(city) if city else None
            if not cpt or km(cpt, center) > MAX_KM + 8:
                continue
            pt, _ = store_point(s)
            if not pt:
                continue
            d = km(pt, center)
            if d <= MAX_KM:
                out.append({"chain": chain, "heb": heb, "st": s, "km": round(d, 1), "city": city})
    out.sort(key=lambda x: x["km"])
    seen, res = set(), []
    for x in out:  # the same branch can appear in two chain sources
        k = (x["heb"], x["st"]["id"])
        if k not in seen:
            seen.add(k)
            res.append(x)
    return res[:MAX_STORES]


# ---------- prices ----------
def num(x):
    try:
        return float(str(x).replace(",", "."))
    except Exception:
        return None


UNITS = [  # (pattern, base unit, factor to the base unit)
    (r"מ\s*ל|מיליליטר|מ\"ל|ml", "l", 0.001), (r"ליטר|^ל$|ל'|lit", "l", 1.0),
    (r"ק\s*ג|קילו|kg", "kg", 1.0), (r"גר|גרם|^ג$|g\b|gr", "kg", 0.001)]


def unit_of(txt):
    t = norm(txt).lower()
    for pat, base, f in UNITS:
        if re.search(pat, t):
            return base, f
    return None, None


def pack(k, weighed):
    """Pack size in kg or litres, from the file's fields or else from the name ("1.5 ליטר")."""
    if weighed:
        return 1.0, "kg"
    q = num(k.get("quantity"))
    base, f = unit_of(k.get("unitqty", ""))
    if q and q > 0 and base:
        amt = q * f
    else:
        m = re.search(r"(\d+(?:[.,]\d+)?)\s*(מ\"?ל|מל|ליטר|ל|ק\"?ג|קג|קילו|גרם|גר|ג)(?![א-ת])", k.get("itemname", ""))
        if not m:
            return None, None
        base, f = unit_of(m.group(2))
        if not base:
            return None, None
        amt = num(m.group(1)) * f
    if not amt or amt <= 0 or amt > 30:
        return None, None
    return amt, base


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
            amt, base = pack(k, weighed)
            prods[k["itemcode"]] = {"n": k["itemname"], "p": p, "w": weighed, "c": k["itemcode"],
                                    "u": num(k.get("unitofmeasureprice"))}
            if amt and not weighed:
                prods[k["itemcode"]].update(b=base, pu=round(p / amt, 2))
        if prods:
            break
    log(f"  {chain} {store['id']}: {len(prods)} products")
    if not prods and DRY:
        try:
            scr = ScraperFactory.get(chain)(file_output=DiskFileOutput(os.path.join(WORK, chain, "diag")))
            async for r in scr.scrape(files_types=["PRICE_FULL_FILE"], limit=5):
                log("    diag:", str(r)[:200])
        except Exception as e:
            log("    diag failed", e)
    return prods


def multi_buy(desc, k, reg):
    """(quantity, total price) of a deal, e.g. "3 ב-100" -> (3, 100.0)."""
    m = re.search(r"(\d+)\s*(?:יח'?|יחידות)?\s*ב\s*[-־]?\s*(\d+(?:\.\d+)?)", norm(desc).replace(" ש ח", "").replace("₪", ""))
    if m and 1 < int(m.group(1)) <= 20:
        return int(m.group(1)), float(m.group(2))
    q = int(num(k.get("minqty")) or 1) or 1
    per = num(k.get("discountedpricepermipuy"))
    tot = num(k.get("discountedprice"))
    if per and per > 0:
        return q, per * q
    if tot and tot > 0:
        # some chains give the total for the whole bundle, others the price per unit
        if q > 1 and reg and tot > reg * 1.05:
            return q, tot
        return q, tot * q if q > 1 else tot
    return q, None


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
            desc = k["promotiondescription"]
            if re.search(r"פיצוי|הנחת עובד|זיכוי אריזה|עובדים", desc):
                continue  # not for ordinary shoppers (compensation / staff)
            # ClubId is "0" or text like "0 - כלל הלקוחות"; keep just the number
            if DRY:
                CLUBV.update((c.text or "").strip()[:30] for c in el.iter() if c.tag.split("}")[-1].lower() == "clubid")
            clubs = {("0" if "כלל" in (c.text or "") else (re.match(r"\s*(\d+)", c.text or "") or [None, ""])[1])
                     for c in el.iter() if c.tag.split("}")[-1].lower() == "clubid"} - {""}
            reg = next((products[c]["p"] for c in codes if c in products), None)
            # coupons and members-only deals (the official files mark them; ClubId 0 = everyone)
            coupon = k.get("additionaliscoupon") == "1" or "קופון" in desc
            club = 2 if "2" in clubs and not clubs & {"0", "1"} else 1 if (clubs and "0" not in clubs) or "מועדון" in desc else 0
            qty, total = multi_buy(desc, k, reg)
            d = {"n": names[0], "desc": desc[:80], "until": (k.get("promotionenddate") or "")[:10],
                 "code": next(c for c in codes if c in products), "_codes": [c for c in codes if c in products][:200]}
            if total:
                d["price"] = round(total, 2)
                if qty > 1:
                    d["qty"] = qty
                    d["each"] = round(total / qty, 2)
                if reg and reg > (total / qty) * 1.01:
                    d["reg"] = reg
                    d["save"] = round(100 * (1 - (total / qty) / reg))
            if coupon:
                d["coupon"] = 1
            if club:
                d["club"] = club
            out.append(d)
        if out:
            break
    stems = [[stem(w) for w in norm(n).split() if w not in STOP] for n in wanted]
    hit = lambda d: any(ws and all(w in norm(d["n"]) for w in ws) for ws in stems)
    for d in out:
        d["hit"] = hit(d)
    out.sort(key=lambda d: not d["hit"])
    for d in out:
        if d.pop("hit", None):
            d["m"] = 1
    return out


CLUBV = set()
STOP = {"של", "עם", "ללא", "בטעם", "טרי", "טריים", "טריות"}
VARIANT = ("ירוק", "סגול", "שאלוט", "בייבי", "מיני", "ננסי", "פרימיום", "מארז", "סלסל", "גבעול", "ארוז", "אשכול", "שלמות", "קצוצ", "קוקוס", "להקצפה", "שקדים", "סויה", "שיבולת")
PACK = re.compile(r"\d\s*(ק ?ג|קילו|גר|גרם|יח)")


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


def match(name, prods, weighed_hint, keep=None):
    """Typical price of the product the list item most likely means.
    `keep` (a list) receives every product that fits the name, for cheaper alternatives."""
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
    if keep is not None:
        keep.extend(c["p"] for c in cands if not c["proc"])
    if not cands:
        return None
    if DRY:
        log("      cands:", " | ".join(sorted({c["p"]["n"] for c in cands}, key=len)[:10]))
    qn = norm(name)
    for key in ("exact", "proc_ok", "variant", "weighed"):
        if key == "exact":
            sub = [c for c in cands if c["exact"]]
        elif key == "proc_ok":
            sub = [c for c in cands if not c["proc"]]
        elif key == "variant":
            # "בצל" is not green onion, shallots or a baby/mini pack
            sub = [c for c in cands if not any(v in norm(c["p"]["n"]) and v not in qn for v in VARIANT)]
        else:
            # by-weight items: compare the price per kg sold loose, not a 3 kg bag or a 500 g tray
            sub = [c for c in cands if c["p"]["w"] and not PACK.search(norm(c["p"]["n"]))] if weighed_hint else cands
        cands = sub or cands
    plain = [c for c in cands if c["nt"] <= len(words)]
    if plain:  # the bare product name, e.g. "עגבניה" sold by weight
        cands = plain
    mn = min(c["nt"] for c in cands)
    short = sorted([c["p"] for c in cands if c["nt"] <= mn + 2], key=lambda p: p["p"])[:9]
    return short[(len(short) - 1) // 2]


# ---------- price memory: is a deal really a deal? ----------
HIST_DAYS = 120


def day_num(t=None):
    d = datetime.now(IL) if t is None else t
    return int(d.strftime("%Y%m%d"))


def days_between(a, b):
    f = lambda x: datetime.strptime(str(x), "%Y%m%d")
    return (f(b) - f(a)).days


def remember(hist, key, name, price, today):
    """Keep the lowest price of each day; store only days when the price changed.
    hist[key] = {"n": name, "f": first day seen, "d": {"YYYYMMDD": price}}."""
    if not price or price <= 0:
        return
    price = round(price, 2)
    h = hist.setdefault(key, {"n": name[:40], "f": today, "d": {}})
    h["s"] = today  # last day seen
    pts = h["d"]
    last = max(pts) if pts else None
    if last == str(today):
        pts[last] = min(pts[last], price)
    elif last is None or abs(pts[last] - price) > 0.004:
        pts[str(today)] = price


def pack_hist(hist):
    """One compressed field. As a plain map Firestore indexes every price separately,
    and a document may hold at most 40,000 index entries."""
    return zlib.compress(json.dumps(hist, ensure_ascii=False, separators=(",", ":")).encode(), 9)


def unpack_hist(doc):
    if doc.get("z"):
        return json.loads(zlib.decompress(doc["z"]))
    return doc.get("p") or {}  # the older, uncompressed format


def prune(hist, today):
    for k in list(hist):
        pts = hist[k]["d"]
        old = sorted(d for d in pts if days_between(d, today) > HIST_DAYS)
        for d in old[:-1]:  # keep the price that was in force when the window starts
            del pts[d]
        if not pts or days_between(hist[k].get("s") or max(pts), today) > 30:
            del hist[k]  # not seen for a month


def verdict(h, eff, reg, today):
    """{"v": "low", "lowd": days} = cheapest in that many days; {"v": "fake"} = no real saving."""
    if reg and eff >= reg * 0.98:
        return {"v": "fake"}
    if not h or not eff:
        return {}
    known = days_between(h["f"], today)
    before = [p for d, p in h["d"].items() if int(d) < today]
    if known < 14 or not before:
        return {}
    low = min(before)
    if eff < low * 0.99:
        return {"v": "low", "lowd": min(known, HIST_DAYS)}
    if eff >= low * 1.01 and reg and reg > max(before) * 1.02:
        return {"v": "fake"}  # the "regular" price was raised just before the deal
    return {}


# ---------- cheaper alternatives ----------
ALT_BAD = ("שוקול", "הפתעה", "ממתק", "סוכרי", "מסטיק", "סויה", "שקד", "שיבולת", "קוקוס", "צמחי", "טבעונ", "דיאט", "לייט", "ללא סוכר", "ללא לקטוז", "אורגנ", "תינוק", "פרווה")


def alternatives(name, chosen, pool):
    """Up to 3 products of the same kind that cost clearly less per kg/litre this week.
    `chosen` = the matched products (one per store), `pool` = (product, store info, deal price) tuples."""
    words = [stem(w) for w in norm(name).split() if w not in STOP]
    same = lambda p: bool(words) and stem((norm(p["n"]).split() or [""])[0]) == words[0]  # "ביצי שוקולד" is not eggs
    chosen = [p for p in chosen if same(p)]
    base = sorted(p["pu"] for p in chosen if p.get("pu"))
    if not base or len(base) < 0.6 * len(chosen) or any(p["w"] for p in chosen):
        return None, []
    mid = base[(len(base) - 1) // 2]
    b = next(p["b"] for p in chosen if p.get("pu"))
    amt = sorted(p["p"] / p["pu"] for p in chosen if p.get("pu"))[(len(base) - 1) // 2]
    nm = norm(name)
    best = {}
    for p, x, deal in pool:
        if not p.get("pu") or p.get("b") != b or not same(p):
            continue
        a = p["p"] / p["pu"]
        if not (amt * 0.4 <= a <= amt * 2.5):
            continue
        pn = norm(p["n"])
        if any(w in pn and w not in nm for w in ALT_BAD):
            continue
        pay = min(p["p"], deal or p["p"])
        pu = pay / a
        if pu > mid * 0.85:
            continue
        key = pn
        if key not in best or pu < best[key]["pu"]:
            best[key] = {"n": p["n"][:50], "p": round(pay, 2), "pu": round(pu, 2), "b": b,
                         "s": x["heb"], "br": x["st"]["name"], "km": x["km"],
                         "save": round(100 * (1 - pu / mid)), **({"deal": 1} if deal and deal < p["p"] else {})}
    alts = sorted(best.values(), key=lambda a: a["pu"])
    out, seen = [], set()
    for a in alts:  # keep a spread of distances so every search radius gets an answer
        if a["km"] in seen and len(out) >= 1:
            continue
        seen.add(a["km"])
        out.append(a)
        if len(out) == 3:
            break
    return {"pu": round(mid, 2), "b": b}, out


def running_out(buys, now_ms):
    """{name: days left} for things the family buys regularly and that are about to run out."""
    out = {}
    for v in (buys or {}).values():
        d = sorted(x for x in (v or {}).get("d") or [] if isinstance(x, (int, float)))
        if not v or not v.get("n") or len(d) < 2:
            continue
        gaps = sorted(b - a for a, b in zip(d, d[1:]))
        med = gaps[len(gaps) // 2]
        if med < 864e5:
            continue
        left = (d[-1] + med - now_ms) / 864e5
        if -7 <= left <= 10:
            out[v["n"]] = max(0, round(left))
    return out


# ---------- main ----------
# Always priced, so the comparison is ready as soon as someone adds these.
COMMON = {n: "kg" for n in ["עגבניות", "מלפפונים", "בצל", "תפוחי אדמה", "גזר", "פלפל", "בננות", "תפוחים", "לימון", "אבוקדו", "חסה"]}
COMMON.update({n: "u" for n in ["חלב", "ביצים", "לחם", "גבינה לבנה", "קוטג", "גבינה צהובה", "יוגורט", "חמאה", "שמנת", "אורז", "פסטה", "קמח", "סוכר", "שמן", "קפה", "תה", "טחינה", "חומוס", "טונה", "קטשופ", "שוקו", "מים מינרליים", "נייר טואלט", "סבון כלים", "חזה עוף", "שניצל", "בשר טחון"]})


def load_families():
    import firebase_admin
    from firebase_admin import credentials, firestore
    firebase_admin.initialize_app(credentials.Certificate(json.loads(SA)))
    db = firestore.client()
    by_area, fams = {}, []
    for d in db.collection("families").stream():
        v = d.to_dict() or {}
        cities = {(a or {}).get("city", "") for a in (v.get("areas") or {}).values()}
        names = {}
        for src in [v.get("items") or {}] + [(c or {}).get("items") or {} for c in (v.get("carts") or {}).values()]:
            for it in src.values():
                if isinstance(it, dict) and it.get("n"):
                    names[it["n"]] = it.get("u") or ""
        # things the family buys again and again also count for the deals agent
        often = [b.get("n") for b in (v.get("buys") or {}).values()
                 if isinstance(b, dict) and b.get("n") and len(b.get("d") or []) >= 2]
        keys = {area_key(c) for c in cities if area_key(c)}
        push = {u: p.get("tok") for u, p in (v.get("push") or {}).items()
                if isinstance(p, dict) and p.get("tok") and p.get("deals", True) is not False}
        soon = running_out(v.get("buys"), time.time() * 1000)
        watch = {n for n in (v.get("watch") or {}) if isinstance(n, str) and n.strip()}
        radius = max([int((a or {}).get("r") or 10) for a in (v.get("areas") or {}).values()] or [10])
        fams.append({"id": d.id, "areas": keys, "wanted": set(names) | set(often) | set(soon) | watch, "soon": soon,
                     "r": radius, "mute": set(v.get("noDeal") or {}),
                     "alerts": v.get("dealAlerts") or {}, "push": push})
        for c in cities:
            if area_key(c):
                a = by_area.setdefault(area_key(c), {"area": c.strip(), "items": dict(COMMON)})
                a["items"].update(names)
                a.setdefault("watch", set()).update(watch)
    return db, by_area, fams


def changed(db, col, key, doc):
    """Write only when the content really changed (saves free-tier writes)."""
    body = json.dumps({k: v for k, v in doc.items() if k not in ("t", "date")}, ensure_ascii=False, sort_keys=True)
    h = hashlib.sha1(body.encode()).hexdigest()[:16]
    doc["h"] = h
    if db is None:
        return True
    cur = db.collection(col).document(key).get()
    return not (cur.exists and (cur.to_dict() or {}).get("h") == h)


def words_of(n):
    return [stem(w) for w in norm(n).split() if w not in STOP]


def send_push(db, f, deals):
    """Phone alert even when the app is closed (FCM is free on the Spark plan)."""
    from firebase_admin import messaging
    d = deals[0]
    if d.get("qty") and d.get("price"):
        what = f"{d['qty']} ב־{d['price']:g} ₪"
    else:
        what = d["desc"][:50]
    save = f" · חיסכון {d['save']}%" if (d.get("save") or 0) >= 5 else ""
    if d.get("v") == "low":
        save += " · הכי זול שראינו"
    if d.get("out") is not None:
        save += " · " + ("כנראה כבר נגמר" if d["out"] == 0 else f"ייגמר בעוד כ־{d['out']} ימים")
    more = f" ועוד {len(deals) - 1}" if len(deals) > 1 else ""
    title = f"🏷️ מבצע על {d['n'][:30]}"
    body = f"{what}{save} ב{d['store']}{more}"
    dead = []
    for uid, tok in f["push"].items():
        try:
            messaging.send(messaging.Message(token=tok, webpush=messaging.WebpushConfig(
                notification=messaging.WebpushNotification(title=title, body=body, icon="icons/icon-192.png", tag="shop-deal"),
                fcm_options=messaging.WebpushFCMOptions(link="https://techshe2166-commits.github.io/family-shopping-list/"))))
        except Exception as e:
            log("  push failed:", type(e).__name__)
            if "NotRegistered" in type(e).__name__ or "Unregistered" in type(e).__name__ or "not-registered" in str(e).lower():
                dead.append(uid)
    if dead:
        from firebase_admin import firestore
        db.collection("families").document(f["id"]).update({f"push.{u}": firestore.DELETE_FIELD for u in dead})


def agent(db, fams, area_deals, today_iso):
    """Deals agent: tell each family about new deals on what they need or buy often.
    At most one alert per product per week and a few per run, so it stays useful."""
    now = int(time.time() * 1000)
    for f in fams:
        # only stores within the largest search radius someone in the family chose
        pool = [d for k in f["areas"] for d in area_deals.get(k, []) if (d.get("km") or 0) <= f.get("r", 10)]
        old = {k: v for k, v in f["alerts"].items() if isinstance(v, dict) and v.get("v") == 2}
        alerts = {k: v for k, v in old.items()
                  if (v.get("until") or "9999") >= today_iso and now - (v.get("t") or 0) < 14 * 864e5}
        recent = {(v.get("for"), v.get("store")) for v in alerts.values() if now - (v.get("t") or 0) < 7 * 864e5}
        stems = {n: words_of(n) for n in f["wanted"]}
        best = {}
        for d in pool:
            dn = norm(d["n"]); toks = dn.split()
            hit = next((n for n, ws in stems.items() if ws and toks and toks[0].startswith(ws[0]) and all(w in dn for w in ws)), None)
            if not hit or (hit, d["store"]) in recent or d.get("v") == "fake" or hit in f.get("mute", ()):
                continue
            key = hashlib.sha1(f"{d['store']}|{d.get('branch')}|{d['n']}|{d['desc']}".encode()).hexdigest()[:12]
            if key in alerts:
                continue
            cur = best.get(hit)
            out = f.get("soon", {}).get(hit)
            score = (out is not None, d.get("v") == "low", d.get("save") or 0, d.get("price") is not None, d.get("until") or "")
            if cur is None or score > cur[0]:
                best[hit] = (score, key, d)
        added = []
        for hit, (_, key, d) in sorted(best.items(), key=lambda kv: kv[1][0], reverse=True)[:5]:
            added.append({**d, "out": f.get("soon", {}).get(hit)})
            extra = {k: d[k] for k in ("lowd", "km", "coupon", "club") if d.get(k) is not None}
            if d.get("v") == "low":
                extra["low"] = 1
            if f.get("soon", {}).get(hit) is not None:
                extra["out"] = f["soon"][hit]
            alerts[key] = {"v": 2, "for": hit, **extra, "n": d["n"], "desc": d["desc"], "price": d.get("price"),
                           "qty": d.get("qty"), "each": d.get("each"), "reg": d.get("reg"), "save": d.get("save"),
                           "store": d["store"], "branch": d.get("branch", ""), "until": d.get("until", ""), "t": now}
        if len(alerts) > 20:
            alerts = dict(sorted(alerts.items(), key=lambda kv: -(kv[1].get("t") or 0))[:20])
        new = len(alerts) - len(set(alerts) & set(old))
        if new or set(alerts) != set(f["alerts"]):
            log(f"  family {f['id'][:4]}…: {new} new deal alert(s)")
            if db is not None and not DRY:
                db.collection("families").document(f["id"]).update({"dealAlerts": alerts})
                if added and f.get("push"):
                    send_push(db, f, added)


async def main():
    shutil.rmtree(WORK, ignore_errors=True)
    if DRY:
        log("DRY RUN (no Firestore)")
        db = None
        areas = [a.strip() for a in os.environ.get("DRY_AREAS", "קרית ביאליק").split(",") if a.strip()]
        sample = {"עגבניות": "kg", "מלפפונים": "kg", "חלב": "u", "ביצים": "u", "לחם": "u", "בננות": "kg", "גבינה לבנה": "u", "קוטג": "u"}
        by_area = {area_key(a): {"area": a, "items": dict(sample)} for a in areas}
        fams = [{"id": "dry", "areas": set(by_area), "wanted": set(sample), "alerts": {}}]
    else:
        db, by_area, fams = load_families()
    log("areas:", [v["area"] for v in by_area.values()])
    if not by_area:
        return
    if db is not None:
        try:
            GEO.update((db.collection("meta").document("geo").get().to_dict() or {}).get("pts") or {})
        except Exception as e:
            log("  geo cache read failed", e)
    load_cbs()
    stores, cache = {}, {}
    if db is not None:  # branch lists hardly change: download them once a day
        try:
            cache = db.collection("meta").document("stores").get().to_dict() or {}
        except Exception as e:
            log("  stores cache read failed", e)
    fresh = time.time() - (cache.get("t") or 0) < 20 * 3600
    for c, _ in CHAINS:
        if fresh and c in (cache.get("chains") or {}):
            stores[c] = cache["chains"][c]
            continue
        try:
            stores[c] = await stores_of(c)
        except Exception as e:
            log(f"  {c}: stores FAILED {e}")
            stores[c] = []
        if not stores[c] and c in (cache.get("chains") or {}):
            stores[c] = cache["chains"][c]  # keep yesterday's list if the chain's server is down
    if db is not None and not DRY and not fresh:
        db.collection("meta").document("stores").set({"t": time.time(), "chains": stores})
        log("  stores cache saved")
    today = datetime.now(IL).strftime("%d/%m/%Y %H:%M")
    today_iso = datetime.now(IL).strftime("%Y-%m-%d")
    today_n = day_num()
    area_deals = {}
    for key, a in by_area.items():
        log(f"== {a['area']} ({len(a['items'])} items)")
        cols, deals = [], []
        prev, prevd, hist, hist_ok = {}, {}, {}, False
        if db is not None:  # last good data, used when a chain has not published today's file yet
            try:
                prev = (db.collection("prices").document(key).get().to_dict() or {})
                prevd = (db.collection("deals").document(key).get().to_dict() or {})
                hist = unpack_hist(db.collection("hist").document(key).get().to_dict() or {})
                hist_ok = True
            except Exception as e:
                log("  could not read previous data", e)
        near = near_stores(stores, a["area"])
        log(f"  {len(near)} stores within {MAX_KM} km:")
        for x in near:
            log(f"    {x['km']:>5} km  {x['heb']} | {x['st']['name']} | {x['st']['addr']}, {x['city']}")
        sem = asyncio.Semaphore(PAR)

        async def load(x):
            async with sem:
                prods = await products_of(x["chain"], x["st"])
                allp = await promos_of(x["chain"], x["st"], prods, list(a["items"].keys()) + sorted(a.get("watch", ()))) if prods else []
                return prods, allp
        got = await asyncio.gather(*(load(x) for x in near), return_exceptions=True)
        for x, g in zip(near, got):
            chain, heb, st = x["chain"], x["heb"], x["st"]
            if isinstance(g, Exception):
                log(f"  {heb} {st['name']}: FAILED {type(g).__name__}: {g}")
            prods, allp = g if not isinstance(g, Exception) else ({}, [])
            if not prods:
                ps = prev.get("stores") or []
                idx = next((i for i, y in enumerate(ps) if y.get("name") == heb and y.get("branch") == st["name"]), None)
                if idx is not None:
                    old_col = {r["n"]: (r["prices"][idx], (r.get("dp") or [None] * (idx + 1))[idx] if idx < len(r.get("dp") or []) else None,
                                        (r.get("dq") or [None] * (idx + 1))[idx] if idx < len(r.get("dq") or []) else None)
                               for r in prev.get("items") or [] if idx < len(r.get("prices") or [])}
                    cols.append((heb, st, None, old_col, x))
                    deals.extend([d for d in prevd.get("items") or [] if d.get("store") == heb and d.get("branch") == st["name"]])
                    log(f"  {heb} {st['name']}: no new file, keeping last prices")
                continue
            dmap = {}  # product code -> (price each, how many to buy) while the deal lasts
            for d in allp:
                d.update(store=heb, branch=st["name"], km=x["km"], ch=chain)
                each = d.get("each") or (d.get("price") if not d.get("qty") else None)
                for c in d.pop("_codes", []):
                    if each and (c not in dmap or each < dmap[c][0]):
                        dmap[c] = (each, d.get("qty") or 1)
                    if c == d["code"] and each and d.get("m"):
                        remember(hist, f"{chain}|{c}", d["n"], min(each, prods[c]["p"]), today_n)
            x["dmap"] = dmap
            cols.append((heb, st, prods, None, x))
            area_deals.setdefault(key, []).extend(allp)
            if DRY:
                mb = [d for d in allp if d.get("qty")]
                log(f"  {heb}: {len(allp)} deals, {len(mb)} multi-buy, {sum(1 for d in allp if d.get('coupon'))} coupons, {sum(1 for d in allp if d.get('club'))} club"
                    + "".join(f" | {d['desc'][:40]}" for d in [d for d in allp if d.get('coupon') or d.get('club')][:3]))
            deals.extend(allp[:25])
        if not cols:
            log("  no stores found for area; skipping")
            continue
        rows_out = []
        for n, u in sorted(a["items"].items()):
            pr, unit, dp, dq, chosen, pool = [], "", [], [], [], []
            for _, _, prods, old_col, x in cols:
                if prods is None:
                    o = old_col.get(n) or (None, None, None)
                    pr.append(o[0]); dp.append(o[1]); dq.append(o[2])
                    continue
                keep = []
                m = match(n, prods, u == "kg", keep)
                pr.append(round(m["p"], 2) if m else None)
                deal = x["dmap"].get(m["c"]) if m else None
                if deal and deal[0] < m["p"] * 0.99:
                    dp.append(round(deal[0], 2)); dq.append(deal[1] if deal[1] > 1 else None)
                else:
                    dp.append(None); dq.append(None)
                if m:
                    chosen.append(m)
                    remember(hist, f"{x['chain']}|{m['c']}", m["n"], min(m["p"], dp[-1] or m["p"]), today_n)
                    for p in keep:
                        dd = x["dmap"].get(p["c"])
                        pool.append((p, x, dd[0] if dd and dd[1] <= 1 else None))
                if DRY:
                    log(f"    {n} -> {m['n'] if m else '-'} {m['p'] if m else ''}")
                if m and m["w"]:
                    unit = "לק״ג"
            if any(p is not None for p in pr):
                row = {"n": n, "unit": unit, "prices": pr}
                if any(v is not None for v in dp):
                    row["dp"] = dp
                    if any(v is not None for v in dq):
                        row["dq"] = dq
                per, alts = alternatives(n, chosen, pool) if chosen else (None, [])
                if per:
                    row["per"] = per
                if alts:
                    row["alt"] = alts
                    if DRY:
                        log(f"    alt {n} ({per['pu']}/{per['b']}): " + " | ".join(f"{z['n']} {z['pu']} {z['s']} -{z['save']}%" for z in alts))
                rows_out.append(row)
        stores_out = []
        for i, (heb, st, _, _, x) in enumerate(cols):
            got = [r["prices"][i] for r in rows_out if r["prices"][i] is not None]
            stores_out.append({"name": heb, "branch": st["name"], "km": x["km"], "addr": f"{st.get('addr') or ''}, {x['city']}".strip(", "), "total": round(sum(got), 2),
                               "missing": len(rows_out) - len(got)})
        doc = {"area": a["area"], "date": today, "who": "מחירים רשמיים מהרשתות",
               "note": "מחיר ליחידה או לק״ג. המחיר הירוק הוא מחיר מבצע השבוע.",
               "stores": stores_out, "items": rows_out, "t": int(time.time() * 1000)}
        for d in {id(d): d for d in deals + area_deals.get(key, [])}.values():  # is it really cheaper than usual?
            d.pop("_codes", None)
            for k in ("v", "lowd"):
                d.pop(k, None)
            each = d.get("each") or d.get("price")
            if each and d.get("ch") and d.get("code"):
                d.update(verdict(hist.get(f"{d['ch']}|{d['code']}"), each, d.get("reg"), today_n))
        prune(hist, today_n)
        if DRY:
            log("  club values:", sorted(CLUBV)[:20])
            log("  verdicts:", sum(d.get("v") == "low" for d in deals), "lowest,", sum(d.get("v") == "fake" for d in deals), "not real")
        deals.sort(key=lambda d: (not d.get("m"), d.get("km") or 0))
        ddoc = {"area": a["area"], "date": today, "items": deals[:450], "t": int(time.time() * 1000)}
        log(json.dumps({"stores": stores_out, "sample": rows_out[:8], "deals": len(deals)}, ensure_ascii=False))
        for col, body in (("prices", doc), ("deals", ddoc)):
            if changed(db, col, key, body):
                if db is not None and not DRY:
                    db.collection(col).document(key).set(body)
                log(f"  {col}: saved")
            else:
                log(f"  {col}: no change")
        # last, and never fatal: the price memory must not hold back the prices themselves
        try:
            hdoc = {"area": a["area"], "p": hist}
            if changed(db, "hist", key, hdoc):
                z = pack_hist(hist)
                if db is not None and not DRY and hist_ok:  # after a failed read, don't replace the history
                    db.collection("hist").document(key).set({"area": a["area"], "z": z, "h": hdoc["h"]})
                log(f"  hist: {len(hist)} products, {len(z) // 1024} KB")
        except Exception as e:
            log("  hist: save FAILED", type(e).__name__, str(e)[:200])
    agent(db, fams, area_deals, today_iso)
    if db is not None and not DRY and GEO_DIRTY[0]:
        db.collection("meta").document("geo").set({"pts": GEO})
        log(f"  geo cache saved ({len(GEO)})")


asyncio.run(main())
