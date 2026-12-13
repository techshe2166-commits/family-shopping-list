// node tests/voice.test.cjs : checks how spoken text is split into separate products
const fs=require('fs');const src=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const js=src.slice(src.indexOf('/* VOICE-PARSE-START */'),src.indexOf('/* VOICE-PARSE-END */'));
const parseSpeech=new Function(js+';return parseSpeech')();
const html=fs.readFileSync(require('path').join(__dirname,'..','index.html'),'utf8');
const cats=html.slice(html.indexOf('const CATS=['),html.indexOf('const PROD='));
const names=[...cats.matchAll(/\['[a-z0-9-]+','([^']+)'/g)].map(m=>m[1]);
const cases=[
['חלב, לחם',['חלב','לחם']],['חלב לחם',['חלב','לחם']],['חלב לחם ביצים',['חלב','לחם','ביצים']],
['חלב ולחם',['חלב','לחם']],['חלב וגם לחם',['חלב','לחם']],['חלב לחם ועגבניות',['חלב','לחם','עגבניות']],
['תפוחי אדמה בצל גבינה צהובה',['תפוחי אדמה','בצל','גבינה צהובה']],['שמן זית סוכר',['שמן זית','סוכר']],
['לחם מלא חלב סויה',['לחם מלא','חלב סויה']],['ופלים במבה',['ופלים','במבה']],
['קוטג\' יוגורט',['קוטג','יוגורט']],['שני חלב שלוש לחמניות',['חלב','לחמניות']],
['2 קילו עגבניות מלפפון',['עגבניות','מלפפון']],['עגבנייה מלפפון ביצה',['עגבנייה','מלפפון','ביצה']],
['תוסיף חלב וגם במבה בבקשה',['חלב','במבה']],['סבון כביסה',['סבון כביסה']],['נייר טואלט ושמפו',['נייר טואלט','שמפו']],
['יין אדום ובירה',['יין אדום','בירה']],['חיתולים מגבונים',['חיתולים','מגבונים']],['פיתות חומוס טחינה',['פיתות','חומוס','טחינה']],['שמן חלה',['שמן','חלה']],['פיתה',['פיתה']],
];
let bad=0;for(const [t,exp] of cases){const r=parseSpeech(t,names);const got=r.map(o=>o.n);const ok=JSON.stringify(got)===JSON.stringify(exp);if(!ok)bad++;console.log(ok?'OK ':'BAD',t,'=>',JSON.stringify(r))}
console.log(bad?bad+' failed':'all passed');process.exit(bad?1:0)
