// Product drawings: a detailed picture for every product (replaces emoji).
// Each entry is the inside of a 64x64 SVG; gradient ids start with the product id.
(function(){
const A={};
const st=s=>s.map(x=>{const [o,c,a]=x.split(' ');return `<stop offset="${o}" stop-color="${c}"${a?` stop-opacity="${a}"`:''}/>`}).join('');
const lg=(id,x1,y1,x2,y2,...s)=>`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${st(s)}</linearGradient>`;
const rg=(id,cx,cy,r,...s)=>`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${st(s)}</radialGradient>`;
const SH=(rx=20,cy=60)=>`<ellipse cx="32" cy="${cy}" rx="${rx}" ry="2.6" fill="#3a2a1a" opacity=".13"/>`;
const GL='url(#art-gl)';
/* ---------- vegetables ---------- */
A.tomato=rg('to-b',.38,.35,.75,'0 #ff8a6a','.45 #e8352a','1 #a3170f')+SH(19)+
`<path d="M32 18c-14 0-24 8-24 21 0 12 11 20 24 20s24-8 24-20c0-13-10-21-24-21z" fill="url(#to-b)"/>
<path d="M22 22q-4 6-3 14M42 22q4 6 3 14" stroke="#b81d14" stroke-width="1.2" fill="none" opacity=".35"/>
<ellipse cx="22" cy="30" rx="6" ry="3.5" transform="rotate(-30 22 30)" fill="#fff" opacity=".45"/>
<path d="M32 21l-4-6 3 1.5L32 12l1 4.5 3-1.5-4 6 9-1-7 4 6 4-8-2-1 6-1-6-8 2 6-4-7-4z" fill="#3f8a2a" stroke="#2c6a1c" stroke-width=".6" stroke-linejoin="round"/>
<path d="M32 13q1-5 4-7" stroke="#3f8a2a" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
A.cucumber=lg('cu-b',0,0,0,1,'0 #4f8f3a','.35 #2f6b25','1 #1c4716')+SH(24)+
`<g transform="rotate(-28 32 34)"><rect x="5" y="26" width="54" height="17" rx="8.5" fill="url(#cu-b)"/>
<path d="M10 31h44M9 35h46M11 39h42" stroke="#7fb35e" stroke-width="1" opacity=".55"/>
<g fill="#cfe6a8" opacity=".85"><circle cx="14" cy="30" r=".9"/><circle cx="21" cy="33" r=".9"/><circle cx="27" cy="29.5" r=".9"/><circle cx="34" cy="33" r=".9"/><circle cx="40" cy="30" r=".9"/><circle cx="47" cy="34" r=".9"/><circle cx="18" cy="38" r=".9"/><circle cx="31" cy="38.5" r=".9"/><circle cx="44" cy="38.5" r=".9"/><circle cx="52" cy="30.5" r=".9"/></g>
<rect x="9" y="27.5" width="44" height="4" rx="2" fill="#fff" opacity=".22"/>
<path d="M59 34.5h3" stroke="#6b8a3a" stroke-width="2.4" stroke-linecap="round"/><circle cx="6.5" cy="34.5" r="2" fill="#a9c46a"/></g>`;
A.carrot=lg('ca-b',0,0,1,0,'0 #ffa040','.5 #f47c14','1 #c95a08')+
`<g transform="rotate(35 32 32)"><path d="M30 20Q22 8 18 1M32 20q0-11 1-19M34 20q6-9 12-14" stroke="#4c9a2f" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M18 1q-5 3-2 8 3-2 2-8zM33 1q-4 4 0 9 3-5 0-9zM46 6q-6 1-5 6 5 0 5-6zM24 7q-5 1-4 6 4 0 4-6zM40 5q-5 2-3 7 4-2 3-7z" fill="#5fae3c"/>
<path d="M25 20h14q2 0 1.6 3L33 63q-1 1.5-2 0L23.4 23Q23 20 25 20z" fill="url(#ca-b)"/>
<path d="M25 28h4M34 33h4M26 40h3.5M34 46h3M28 53h2.5M33 25h4" stroke="#b55006" stroke-width="1.1" stroke-linecap="round" opacity=".7"/>
<path d="M27 22l4 38" stroke="#fff" stroke-width="1.6" opacity=".3" stroke-linecap="round"/></g>`;
A.potato=rg('po-b',.4,.35,.8,'0 #ecd29a','.6 #c99c58','1 #9a6e34')+SH(22)+
`<path d="M10 36c-2-11 8-18 21-19 14-1 25 4 24 15-1 13-12 21-25 20-12-1-19-6-20-16z" fill="url(#po-b)"/>
<g fill="#8a5e2a" opacity=".75"><ellipse cx="20" cy="30" rx="1.6" ry=".9"/><ellipse cx="38" cy="26" rx="1.4" ry=".8"/><ellipse cx="45" cy="40" rx="1.6" ry=".9"/><ellipse cx="27" cy="44" rx="1.4" ry=".8"/><ellipse cx="33" cy="35" rx="1.1" ry=".7"/></g>
<g fill="#b98a4c" opacity=".5"><circle cx="16" cy="40" r=".8"/><circle cx="41" cy="33" r=".7"/><circle cx="50" cy="31" r=".8"/><circle cx="36" cy="47" r=".7"/><circle cx="24" cy="25" r=".7"/></g>
<ellipse cx="24" cy="25" rx="8" ry="3.5" transform="rotate(-15 24 25)" fill="#fff" opacity=".22"/>`;
A.onion=rg('on-b',.38,.4,.75,'0 #f3c06a','.55 #d28a2c','1 #93520f')+SH(18)+
`<path d="M32 12q2 6 6 9c10 5 15 12 14 21-1 11-10 17-20 17S13 53 12 42c-1-9 4-16 14-21q4-3 6-9z" fill="url(#on-b)"/>
<path d="M32 14q-8 14-8 30t8 15M32 14q8 14 8 30t-8 15M32 14q-16 16-16 28M32 14q16 16 16 28" stroke="#8a4c10" stroke-width=".9" fill="none" opacity=".45"/>
<path d="M30 13q1-6 2-9 1 3 2 9z" fill="#c9a26a"/><path d="M27 58l-2 4M32 59v4M37 58l2 4" stroke="#d9c39a" stroke-width="1" stroke-linecap="round"/>
<ellipse cx="22" cy="34" rx="3.5" ry="7" transform="rotate(20 22 34)" fill="#fff" opacity=".25"/>`;
A.garlic=rg('ga-b',.4,.35,.8,'0 #ffffff','.6 #f1ece2','1 #cfc3ae')+SH(18)+
`<path d="M32 10q2 6 4 9c11 4 17 12 16 22-1 10-9 17-20 17s-19-7-20-17c-1-10 5-18 16-22q2-3 4-9z" fill="url(#ga-b)"/>
<path d="M32 18q-9 8-9 24t9 16M32 18q9 8 9 24t-9 16M27 20q-12 10-12 22M37 20q12 10 12 22" stroke="#bfb196" stroke-width="1.1" fill="none"/>
<path d="M27 30q-2 8 0 16M39 30q1 7-1 14" stroke="#b07aa8" stroke-width="1.4" fill="none" opacity=".45" stroke-linecap="round"/>
<path d="M30 11q1-6 2-8 1 2 2 8z" fill="#d8ccb2"/><path d="M27 57l-2 4M31 58l-.5 4M35 58l1 4M38 57l2 3" stroke="#c9b993" stroke-width="1" stroke-linecap="round"/>`;
A.pepper=rg('pe-b',.35,.3,.8,'0 #ff7a62','.5 #e3241a','1 #8f0f0a')+SH(19)+
`<path d="M32 16c-6-3-15-2-18 5-4 9-3 22 1 30 3 6 9 9 13 6 2-1 3-1 4-1s2 0 4 1c4 3 10 0 13-6 4-8 5-21 1-30-3-7-12-8-18-5z" fill="url(#pe-b)"/>
<path d="M32 18q-4 18-4 38M32 18q4 18 4 38" stroke="#9e140d" stroke-width="1.3" fill="none" opacity=".5"/>
<path d="M19 22q-4 8-3 20" stroke="#fff" stroke-width="3" fill="none" opacity=".35" stroke-linecap="round"/>
<path d="M24 17q8-5 16 0-8 3-16 0z" fill="#3e8a2c"/><path d="M32 16q-1-6 3-10" stroke="#4c9a35" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
A.chili=lg('ch-r',0,0,0,1,'0 #ff5a44','1 #b3150c')+lg('ch-g',0,0,0,1,'0 #7fc451','1 #2f7a1f')+SH(22)+
`<path d="M14 14q-3 3 0 6 10 14 30 36 4 4 4 1-4-24-28-42-3-3-6-1z" fill="url(#ch-g)"/>
<path d="M18 17q10 10 24 32" stroke="#fff" stroke-width="1.6" opacity=".35" fill="none" stroke-linecap="round"/>
<path d="M12 18q-2-5-6-6" stroke="#3a7a26" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M11 15l5 5 3-3z" fill="#3a7a26"/>
<path d="M30 12q-4 2-1 6 6 14 20 38 3 4 4 0 0-24-16-42-3-4-7-2z" fill="url(#ch-r)"/>
<path d="M33 17q8 12 15 34" stroke="#fff" stroke-width="1.6" opacity=".4" fill="none" stroke-linecap="round"/>
<path d="M30 14q-1-6 3-9" stroke="#3a7a26" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M28 13l7 3 1-4z" fill="#3a7a26"/>`;
A.lettuce=rg('le-a',.5,.6,.6,'0 #f2f9d0','.5 #bfe07a','1 #7fb83e')+rg('le-b',.5,.3,.8,'0 #a6d86a','1 #4f9a2e')+SH(23)+
`<path d="M8 40c-3-10 4-16 8-14-2-8 6-14 11-10 2-6 10-6 12 0 5-4 13 1 11 9 6-1 9 6 6 13-3 9-12 15-24 15S11 48 8 40z" fill="url(#le-b)"/>
<path d="M14 42c-1-7 3-11 7-10 0-6 6-9 10-6 3-4 9-2 10 3 5-1 8 4 6 9-2 7-8 13-16 13s-15-3-17-9z" fill="url(#le-a)"/>
<path d="M32 58V30M32 50l-9-10M32 46l9-9M32 40l-6-7M32 38l6-6" stroke="#e8f5c4" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M8 40q2 3 5 2-2 3 1 6M56 40q-2 3-5 2 2 3-1 6" stroke="#3e8424" stroke-width="1" fill="none"/>`;
A.broccoli=lg('br-s',0,0,1,0,'0 #b9dc8a','1 #7fb055')+rg('br-f',.4,.35,.7,'0 #6fae48','1 #2c6a22')+SH(16)+
`<path d="M27 38l-3 21h16l-3-21z" fill="url(#br-s)"/><path d="M28 44l-7-6M36 44l7-6" stroke="#9cc970" stroke-width="3.5" stroke-linecap="round"/>
<g fill="url(#br-f)"><circle cx="17" cy="33" r="9"/><circle cx="47" cy="33" r="9"/><circle cx="24" cy="22" r="10"/><circle cx="40" cy="22" r="10"/><circle cx="32" cy="31" r="10"/><circle cx="32" cy="14" r="8"/></g>
<g fill="#1f5418" opacity=".55"><circle cx="20" cy="30" r="1.1"/><circle cx="14" cy="35" r="1.1"/><circle cx="26" cy="19" r="1.1"/><circle cx="22" cy="25" r="1.1"/><circle cx="38" cy="18" r="1.1"/><circle cx="43" cy="25" r="1.1"/><circle cx="49" cy="31" r="1.1"/><circle cx="31" cy="33" r="1.1"/><circle cx="35" cy="28" r="1.1"/><circle cx="31" cy="12" r="1.1"/><circle cx="45" cy="36" r="1.1"/></g>
<g fill="#a9d97a" opacity=".55"><circle cx="21" cy="18" r="2"/><circle cx="37" cy="17" r="2"/><circle cx="29" cy="11" r="1.6"/><circle cx="14" cy="29" r="1.8"/><circle cx="29" cy="27" r="1.8"/></g>`;
A.eggplant=rg('eg-b',.35,.3,.85,'0 #8b5aa8','.45 #4a1f63','1 #22092f')+SH(20)+
`<g transform="rotate(-30 32 34)"><path d="M28 18c-5 0-8 4-8 9 0 6 2 9 1 15-1 9 4 17 11 17s12-8 11-17c-1-6 1-9 1-15 0-5-3-9-8-9z" fill="url(#eg-b)"/>
<path d="M24 26q-2 10 0 18" stroke="#fff" stroke-width="2.6" fill="none" opacity=".35" stroke-linecap="round"/>
<path d="M22 22q4-6 10-7 6 1 10 7-4 0-5 4-2-3-5-3t-5 3q-1-4-5-4z" fill="#3f7f2b"/><path d="M32 16V6" stroke="#4d8f35" stroke-width="3" stroke-linecap="round"/></g>`;
A.corn=lg('co-h',0,0,1,0,'0 #7cbf4e','1 #3e8a2a')+lg('co-k',0,0,1,0,'0 #ffe27a','.5 #f8c52a','1 #d49a10')+SH(18)+
`<g transform="rotate(25 32 32)"><path d="M32 6c-8 0-11 10-11 24s3 26 11 28c8-2 11-14 11-28S40 6 32 6z" fill="url(#co-k)"/>
<g fill="none" stroke="#c98a0c" stroke-width=".8" opacity=".7"><path d="M24 14h16M22 20h20M21.5 26h21M21 32h22M21 38h22M22 44h20M23 50h18M25 55h14"/><path d="M27 8v50M32 6v52M37 8v50"/></g>
<path d="M32 58C20 52 16 40 18 28c2 10 6 20 14 26z" fill="url(#co-h)"/><path d="M32 58c12-6 16-18 14-30-2 10-6 20-14 26z" fill="#4f9a33"/>
<path d="M32 58q-1 4-1 6" stroke="#6f9a3a" stroke-width="2.4" stroke-linecap="round"/><path d="M30 6q-2-4 1-5M33 6q2-4 0-5" stroke="#b5894a" stroke-width="1" fill="none"/></g>`;
A.avocado=rg('av-s',.35,.3,.85,'0 #4d6b2a','1 #1d2d0d')+rg('av-f',.5,.55,.6,'0 #fff8b0','.6 #d8e67a','1 #9cc44a')+rg('av-p',.35,.3,.7,'0 #c58a5a','1 #6d3a17')+SH(22)+
`<path d="M20 10c-7 0-10 7-10 13 0 5-4 8-4 18 0 11 7 17 14 17s14-6 14-17c0-10-4-13-4-18 0-6-3-13-10-13z" fill="url(#av-s)"/>
<path d="M14 18q-2 6-2 10" stroke="#fff" stroke-width="2" opacity=".25" fill="none" stroke-linecap="round"/>
<path d="M44 12c-7 0-10 7-10 13 0 5-4 8-4 17 0 10 7 16 14 16s14-6 14-16c0-9-4-12-4-17 0-6-3-13-10-13z" fill="#2c4a14"/>
<path d="M44 14.5c-5.5 0-7.6 6-7.6 11 0 5-4 8-4 16.5 0 8.5 5.6 13.5 11.6 13.5s11.6-5 11.6-13.5c0-8.5-4-11.5-4-16.5 0-5-2.1-11-7.6-11z" fill="url(#av-f)"/>
<circle cx="44" cy="41" r="7.5" fill="url(#av-p)"/><ellipse cx="41.5" cy="38.5" rx="2.4" ry="1.6" fill="#fff" opacity=".35"/>`;
A.sweetpot=lg('sp-b',0,0,0,1,'0 #c0634a','.6 #93402c','1 #6a2a1c')+rg('sp-c',.5,.5,.6,'0 #ffb062','1 #f07a20')+SH(24)+
`<g transform="rotate(-20 32 34)"><path d="M4 34q1-9 14-11c10-2 22-2 30 1 7 2 10 6 10 10s-3 8-10 10c-8 3-20 3-30 1C5 43 3 40 4 34z" fill="url(#sp-b)"/>
<path d="M14 30q4 2 8 0M30 28q3 2 6 0M20 40q3 1 6-1M40 41q3-1 5 0" stroke="#5e2416" stroke-width="1" fill="none" opacity=".6"/>
<path d="M12 28q12-3 30-2" stroke="#fff" stroke-width="2" opacity=".2" fill="none" stroke-linecap="round"/>
<ellipse cx="57" cy="34" rx="3.2" ry="9" fill="url(#sp-c)"/><path d="M4 34q-2 0-3 2" stroke="#7a3322" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>`;
A.mushroom=rg('mu-c',.4,.3,.8,'0 #ffffff','.6 #efe6d8','1 #c9b79c')+lg('mu-s',0,0,1,0,'0 #f6efe4','1 #d9ccb6')+SH(24)+
`<path d="M37 40h12l-1 15q-5 3-10 0z" fill="url(#mu-s)"/><path d="M28 34c0-11 9-17 15-17s16 6 16 17q-16 4-31 0z" fill="url(#mu-c)"/>
<path d="M30 35q13 3 27 0" stroke="#a8977b" stroke-width="1" fill="none"/>
<path d="M14 42h11l-.6 14q-5 3-10 0z" fill="url(#mu-s)"/><path d="M5 43c0-12 9-19 15-19s15 7 15 19q-15 5-30 0z" fill="url(#mu-c)"/>
<path d="M7 44q13 4 26 0" stroke="#a8977b" stroke-width="1" fill="none"/><ellipse cx="15" cy="31" rx="5" ry="2.4" transform="rotate(-20 15 31)" fill="#fff" opacity=".8"/>
<g fill="#cdbb9e" opacity=".6"><circle cx="24" cy="33" r=".8"/><circle cx="20" cy="37" r=".7"/><circle cx="48" cy="24" r=".8"/><circle cx="52" cy="29" r=".7"/></g>`;
A.peas=lg('pa-p',0,0,0,1,'0 #9ad25e','1 #4f9a2a')+rg('pa-b',.35,.3,.7,'0 #c9f08a','.6 #6fbf34','1 #3f8a1c')+SH(25)+
`<g transform="rotate(-15 32 34)"><path d="M3 34q4-10 29-10t29 8q-4 14-29 14T3 34z" fill="url(#pa-p)"/>
<path d="M6 34q8-6 26-6t26 4q-6 8-26 8T6 34z" fill="#e5f5c8"/>
<g fill="url(#pa-b)"><circle cx="13" cy="34" r="4.6"/><circle cx="22.5" cy="33.5" r="5"/><circle cx="32.5" cy="33.5" r="5"/><circle cx="42.5" cy="33.5" r="5"/><circle cx="51.5" cy="33.5" r="4.4"/></g>
<path d="M3 34q14 10 29 10t29-12" stroke="#3a7a1e" stroke-width="1.1" fill="none"/><path d="M61 32q2-4 1-7" stroke="#4f8f2a" stroke-width="1.8" fill="none" stroke-linecap="round"/></g>`;
A.ginger=lg('gi-b',0,0,0,1,'0 #e6c48a','.6 #c99a58','1 #95683a')+SH(24)+
`<path d="M6 40c0-6 5-8 10-7 1-6 6-9 10-6 2-5 8-6 11-2 3-3 9-2 10 3 5 0 10 4 8 10-1 6-7 8-12 7-3 4-9 5-13 2-5 3-11 2-14-2-6 1-10-1-10-5z" fill="url(#gi-b)"/>
<path d="M15 33q-1-5 2-9M25 27q0-6 4-9M47 34q3-4 7-4" stroke="#c99a58" stroke-width="5" stroke-linecap="round" fill="none"/>
<path d="M12 42q4-2 8 0M24 39q4 1 7-1M36 44q3-2 7-1M44 38q3 1 6-1" stroke="#8a5a2a" stroke-width=".9" fill="none" opacity=".7"/>
<g fill="#e2ac6c"><ellipse cx="17" cy="23.5" rx="2" ry="1.4"/><ellipse cx="29" cy="17.5" rx="2" ry="1.4"/><ellipse cx="54.5" cy="30" rx="1.6" ry="2"/></g>
<path d="M14 36q10-6 22-4" stroke="#fff" stroke-width="2" opacity=".22" fill="none" stroke-linecap="round"/>`;
A.leek=lg('lk-w',0,0,1,0,'0 #fffef6','.6 #f2f0de','1 #d3cfac')+lg('lk-m',0,1,0,0,'0 #f2f0de','1 #a9cf6e')+lg('lk-a',0,1,0,0,'0 #7fb54e','1 #2a6224')+lg('lk-b',0,1,0,0,'0 #94c45c','1 #3a7a2c')+
`${SH(18,61)}<g transform="translate(32 31) rotate(40) scale(.82) translate(-32 -32)">
<path d="M26 63l-2 2.5M29 63.6l-.8 2.6M32 64v2.6M35 63.6l.8 2.6M38 63l2 2.5" stroke="#c4b384" stroke-width="1.1" stroke-linecap="round"/>
<path d="M26 24L12 2q-.5-2 1.5-2L30 22z" fill="url(#lk-a)"/>
<path d="M38 24L52 2q.5-2-1.5-2L34 22z" fill="url(#lk-a)"/>
<path d="M27.5 24L21 -2h4.5L32 22z" fill="url(#lk-b)"/>
<path d="M36.5 24L43 -2h-4.5L32 22z" fill="url(#lk-b)"/>
<path d="M30 24l1-26h2l1 26z" fill="#5d9c40"/>
<path d="M25.5 62V30q0-5 2-8h9q2 3 2 8v32q-6.5 2.4-13 0z" fill="url(#lk-w)"/>
<path d="M25.5 36q0-9 2-14h9q2 5 2 14z" fill="url(#lk-m)"/>
<path d="M29 28v33M32 26v36M35 28v33" stroke="#dcd8bb" stroke-width=".8"/><path d="M27.6 38v22" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/></g>`;
A.zucchini=lg('zu-b',0,0,0,1,'0 #c6e08e','.5 #9cc562','1 #6e9a3c')+
`${SH(24)}<g transform="rotate(-28 32 34)"><path d="M6 34c0-6 4-8 12-8h28c7 0 12 2 12 8s-5 8-12 8H18c-8 0-12-2-12-8z" fill="url(#zu-b)"/>
<g fill="#e6f3c8" opacity=".9"><ellipse cx="14" cy="31" rx="1.5" ry=".7"/><ellipse cx="22" cy="33" rx="1.8" ry=".7"/><ellipse cx="30" cy="30" rx="1.5" ry=".6"/><ellipse cx="38" cy="33.5" rx="1.8" ry=".7"/><ellipse cx="46" cy="30.5" rx="1.5" ry=".6"/><ellipse cx="18" cy="37.5" rx="1.6" ry=".6"/><ellipse cx="34" cy="38" rx="1.6" ry=".6"/><ellipse cx="50" cy="36" rx="1.6" ry=".6"/></g>
<path d="M10 29.5h42" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/>
<path d="M58 31h3.5q1.5 3 0 6H58z" fill="#7a8a3a"/><ellipse cx="6.5" cy="34" rx="1.8" ry="3" fill="#d8d07a"/></g>`;
A.beet=rg('bt-b',.38,.35,.8,'0 #b23a6a','.55 #7a1640','1 #43081f')+
`<path d="M29 25Q24 15 16 9M32 25V6M35 25q5-10 13-15" stroke="#b02a58" stroke-width="2.2" fill="none" stroke-linecap="round"/>
<path d="M16 9c-6-2-10 2-9 7 4 2 9 0 9-7zM32 6c-5-3-9 1-8 7 4 1 8-1 8-7zM48 10c1-6 6-8 10-5-1 5-6 7-10 5z" fill="#3f8a32"/>
<path d="M16 9q-4 2-6 5M32 6q-3 2-5 6M48 10q4-1 7-4" stroke="#b02a58" stroke-width=".9" fill="none"/>
${SH(14,61)}<path d="M32 52q1 6 2 11" stroke="#6a1232" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M32 24c-10 0-17 7-17 16 0 8 7 14 17 15 10-1 17-7 17-15 0-9-7-16-17-16z" fill="url(#bt-b)"/>
<ellipse cx="24" cy="34" rx="4" ry="2.5" transform="rotate(-35 24 34)" fill="#fff" opacity=".3"/>`;
A.cauli=rg('cf-c',.45,.4,.7,'0 #fffef6','.7 #f3ebd0','1 #d8c89c')+SH(24)+
`<path d="M4 36q4 22 28 24 24-2 28-24-8 12-28 12T4 36z" fill="#4c8f38"/><path d="M4 36q10 2 16 14-12-2-16-14zM60 36q-10 2-16 14 12-2 16-14z" fill="#62a845"/>
<path d="M14 44q6 2 10 8M50 44q-6 2-10 8" stroke="#a6d48a" stroke-width="1.2" fill="none"/>
<path d="M9 36c-2-8 4-14 9-13 1-6 8-10 14-7 6-3 13 1 14 7 5-1 11 5 9 13-3 6-12 10-23 10S12 42 9 36z" fill="url(#cf-c)"/>
<g fill="none" stroke="#d6c69b" stroke-width="1"><path d="M18 24q3 4 1 9M32 16q-2 6 0 12M46 24q-3 4-1 9M25 30q2 5-1 10M39 30q-2 5 1 10M14 34q4 2 4 6M50 34q-4 2-4 6"/></g>
<ellipse cx="24" cy="22" rx="6" ry="3" transform="rotate(-20 24 22)" fill="#fff" opacity=".7"/>`;
A.cabbage=rg('cb-b',.42,.38,.75,'0 #eef7d2','.55 #c3e08e','1 #86b85a')+SH(23)+
`<circle cx="32" cy="35" r="24" fill="url(#cb-b)"/>
<path d="M9 36q2-16 16-22-6 10-6 22 0 12 8 22Q10 52 9 36z" fill="#a6cf73"/><path d="M55 36q-2-16-16-22 6 10 6 22 0 12-8 22 17-6 18-22z" fill="#98c566"/>
<g fill="none" stroke="#f5fbe6" stroke-width="1.4" stroke-linecap="round"><path d="M32 12q-3 22 0 46"/><path d="M31 22q-8 2-12 8M31 32q-9 1-13 7M33 22q8 2 12 8M33 32q9 1 13 7M31 42q-6 1-9 6M33 42q6 1 9 6"/></g>
<path d="M14 30q2-8 8-12" stroke="#fff" stroke-width="2.4" opacity=".4" fill="none" stroke-linecap="round"/>`;
A.radish=rg('rd-b',.38,.35,.75,'0 #ff7a8e','.55 #dc2a48','1 #8f0f26')+
`<path d="M28 30Q20 20 14 10M32 30V8M36 30q6-12 16-19" stroke="#5f9b3c" stroke-width="1.8" fill="none" stroke-linecap="round"/>
<path d="M14 10c-5-4-11-1-10 5 4 3 9 1 10-5zM32 8c-3-5-9-4-9 2 3 3 8 3 9-2zM52 11c1-6 7-8 10-4-2 5-7 6-10 4zM23 18c-5-2-9 1-8 6 4 1 8-1 8-6z" fill="#4f9c3a"/>
${SH(20,61)}<path d="M22 50q-1 8-3 12M42 50q1 8 3 12" stroke="#e9dde0" stroke-width="1.2" fill="none" stroke-linecap="round"/>
<circle cx="21" cy="41" r="10" fill="url(#rd-b)"/><path d="M17 50q4 3 8 0l-4 4z" fill="#fbeef0"/>
<circle cx="43" cy="41" r="10" fill="url(#rd-b)"/><path d="M39 50q4 3 8 0l-4 4z" fill="#fbeef0"/>
<circle cx="32" cy="37" r="10" fill="url(#rd-b)"/><path d="M28 46q4 3 8 0l-4 5z" fill="#fbeef0"/><path d="M32 51v10" stroke="#e9dde0" stroke-width="1.2"/>
<g fill="#fff" opacity=".45"><ellipse cx="17" cy="37" rx="2.6" ry="1.5" transform="rotate(-30 17 37)"/><ellipse cx="28" cy="33" rx="2.6" ry="1.5" transform="rotate(-30 28 33)"/><ellipse cx="39" cy="37" rx="2.6" ry="1.5" transform="rotate(-30 39 37)"/></g>`;
A.celery=lg('cl-s',0,0,1,0,'0 #d8edb2','.5 #b0d67e','1 #86b85a')+SH(16)+
`<g fill="#3f8a30"><path d="M19 22c-7-1-10-7-6-11 3 2 2 5 6 4-2-4 2-8 6-6 0 4-2 5 1 7-1 4-4 6-7 6z"/><path d="M33 15c-5-3-5-9 0-11 2 3 0 5 3 6 1-4 6-5 8-2-2 3-4 3-3 6-2 2-5 3-8 1z"/><path d="M45 22c5-3 9 0 9 4-3 1-4-1-6 2 3 1 3 5 0 6-2-2-3-4-6-2z"/></g>
<g fill="#58a640"><circle cx="24" cy="17" r="4"/><circle cx="39" cy="14" r="4"/><circle cx="44" cy="19" r="3"/></g>
<path d="M20 60l4-40q2-1 4 0l-1 40q-3 1.5-7 0z" fill="url(#cl-s)"/><path d="M28 61l2-44q3-1 5 0l1 44q-4 1.5-8 0z" fill="url(#cl-s)"/><path d="M36 60l1-40q2-1 4 0l4 40q-4 1.5-9 0z" fill="url(#cl-s)"/>
<path d="M22 58l3.4-36M30.5 59l1.2-41M38.5 58l.4-37M42 58l-2-36" stroke="#eaf6d4" stroke-width=".9"/>`;
A.gonion=lg('go-w',0,0,1,0,'0 #fffef6','1 #e6e2cc')+SH(14,61)+
`<g stroke-linecap="round" fill="none"><path d="M24 46Q20 26 10 3" stroke="#2f7a24" stroke-width="3.4"/><path d="M28 46Q28 24 24 1" stroke="#3f8f2e" stroke-width="3.4"/><path d="M32 46q2-22 8-44" stroke="#2f7a24" stroke-width="3.4"/><path d="M36 46q6-18 18-38" stroke="#4fa03a" stroke-width="3.2"/><path d="M30 46q-4-18-12-34" stroke="#5aa83f" stroke-width="3"/></g>
<g stroke-linecap="round"><path d="M24 44v12M28 44v13M32 44v13M36 44v12" stroke="url(#go-w)" stroke-width="4.6"/></g>
<path d="M23 57l-2 4M28 58v4M32 58l1 4M36 57l2 4" stroke="#cbbf98" stroke-width=".9" stroke-linecap="round"/>`;
const herb=(id,leaf,col1,col2)=>SH(16,61)+`<path d="M29 62l2-18M33 62l-1-18M31 62l4-18" stroke="#6a9a3a" stroke-width="1.6" stroke-linecap="round"/><path d="M28 50q4 2 8 0" stroke="#d8c48a" stroke-width="3" stroke-linecap="round"/>`+leaf;
A.parsley=herb('pa',`<g stroke="#4a8a2c" stroke-width="1.2" fill="none" stroke-linecap="round"><path d="M31 46Q24 30 14 18M31 46Q31 28 30 8M32 46q6-14 18-26M31 46Q20 36 10 32M32 46q10-8 22-10"/></g>
<g fill="#3f8f2a"><path d="M14 18c-6-1-8-7-4-10 2 3 3 0 5 1 0-3 4-4 5-1-2 2-1 4 1 5-2 3-4 5-7 5z"/><path d="M30 8c-4-3-3-8 1-8 1 3 3 1 4 3-1 2 0 3 2 4-2 3-5 3-7 1z"/><path d="M50 20c2-5 8-5 9-1-3 1-1 3-3 4 2 2 0 5-3 4-1-2-3-2-3-7z"/><path d="M10 32c-5 1-8-4-5-7 2 1 3-1 5 0-1-3 3-5 5-2-1 2 0 4 1 5-2 2-3 4-6 4z"/><path d="M54 36c4-3 9-1 8 3-2 0-2 2-4 2 1 3-2 4-4 3 0-3-2-3 0-8z"/></g>
<g fill="#5aa83c"><path d="M22 24c-5 0-7-5-4-8 2 2 3 0 5 1 0-3 4-3 5 0-2 2 0 4 1 5-2 2-4 2-7 2z"/><path d="M40 16c0-5 5-7 8-4-2 2 0 3-2 5 3 1 2 5-1 5-1-2-4-2-5-6z"/><path d="M20 38c-5 1-7-3-5-6 2 1 3-1 5 0 0-3 4-3 4 0-1 2 0 3 1 4-1 2-3 2-5 2z"/><path d="M44 30c3-4 8-2 8 2-2 0-2 2-4 3 1 2-1 4-4 3 0-2-2-3 0-8z"/><path d="M30 24c-3-3-1-8 3-7 0 3 2 2 3 4-2 1-1 3 0 4-2 2-4 1-6-1z"/></g>`);
A.cilantro=herb('ci',`<g stroke="#5a9a3a" stroke-width="1.1" fill="none" stroke-linecap="round"><path d="M31 46Q24 30 14 18M31 46Q31 28 30 8M32 46q6-14 18-26M31 46Q20 36 10 32M32 46q10-8 22-10"/></g>
<g fill="#4c9a32"><circle cx="14" cy="16" r="5"/><circle cx="9" cy="20" r="3.5"/><circle cx="30" cy="7" r="5"/><circle cx="25" cy="10" r="3.4"/><circle cx="50" cy="18" r="5"/><circle cx="55" cy="22" r="3.5"/><circle cx="9" cy="31" r="4.4"/><circle cx="55" cy="35" r="4.4"/></g>
<g fill="#6cb84a"><circle cx="21" cy="25" r="4.4"/><circle cx="37" cy="15" r="4.4"/><circle cx="43" cy="27" r="4.2"/><circle cx="19" cy="36" r="3.8"/><circle cx="31" cy="21" r="3.6"/><circle cx="46" cy="37" r="3.4"/></g>
<g stroke="#2f7a1e" stroke-width=".7" fill="none" opacity=".6"><path d="M14 16l-3-3M14 16l3-3M30 7l-2-3M30 7l2-3M50 18l-2-3M50 18l3-2M21 25l-2-3M37 15l2-3M43 27l2-3"/></g>`);
A.dill=herb('di',`<g stroke="#5f9f3a" stroke-width="1.2" fill="none" stroke-linecap="round"><path d="M31 46Q24 30 14 14M31 46Q31 28 31 4M32 46q6-14 18-30M31 46Q20 36 8 30M32 46q10-8 24-12"/></g>
<g stroke="#4f9a2e" stroke-width=".9" fill="none" stroke-linecap="round"><path d="M20 24l-6-2M20 24l-2-6M17 19l-6-1M17 19l-1-6M24 32l-7 0M24 32l-3-6M14 14l-4-4M14 14l0-5M14 14l-5 0"/><path d="M31 20l-5-3M31 20l5-3M31 13l-4-3M31 13l4-3M31 6l-3-3M31 6l3-3M31 28l-5-2M31 28l5-2"/><path d="M42 28l6-1M42 28l1-6M46 22l6-1M46 22l1-6M50 16l4-3M50 16l1-5M50 16l5 0"/><path d="M16 34l-6 0M16 34l-3-5M11 31l-4-3M11 31l-2-5M44 38l6 1M44 38l4-4M52 35l4-3M52 35l3 3"/></g>
<g stroke="#7cc256" stroke-width=".8" fill="none" stroke-linecap="round"><path d="M22 28l-4-5M27 36l-5-3M36 18l4-5M26 16l-3-4M40 33l5-4M24 20l-5-1"/></g>`);
A.herbs=SH(18,61)+`<path d="M24 62l6-22M32 62v-24M40 62l-6-22" stroke="#6a8a3a" stroke-width="1.6" stroke-linecap="round"/><path d="M26 52q6 2 12 0" stroke="#c99a5a" stroke-width="3.2" stroke-linecap="round"/>
<path d="M29 42L16 6" stroke="#5a7a3a" stroke-width="1.4" stroke-linecap="round"/><g fill="#5f7f4a"><ellipse cx="18" cy="12" rx="1.2" ry="4" transform="rotate(-50 18 12)"/><ellipse cx="22" cy="10" rx="1.2" ry="4" transform="rotate(30 22 10)"/><ellipse cx="20" cy="18" rx="1.2" ry="4" transform="rotate(-50 20 18)"/><ellipse cx="24" cy="16" rx="1.2" ry="4" transform="rotate(30 24 16)"/><ellipse cx="22" cy="24" rx="1.2" ry="4" transform="rotate(-50 22 24)"/><ellipse cx="26" cy="22" rx="1.2" ry="4" transform="rotate(30 26 22)"/><ellipse cx="24" cy="30" rx="1.2" ry="4" transform="rotate(-50 24 30)"/><ellipse cx="28" cy="28" rx="1.2" ry="4" transform="rotate(30 28 28)"/></g>
<path d="M33 42q4-18 14-32" stroke="#4a8a2c" stroke-width="1.4" fill="none"/><g fill="#3f9a2e"><path d="M47 10c-1-6 4-10 9-8 0 5-4 8-9 8z"/><path d="M42 20c4-4 11-3 12 2-4 3-10 2-12-2z"/><path d="M40 22c-5-3-5-10-1-12 4 3 4 9 1 12z"/><path d="M36 32c4-4 11-3 12 2-4 3-10 2-12-2z"/><path d="M35 34c-6-2-7-9-3-11 4 2 5 8 3 11z"/></g>
<g stroke="#8fd06a" stroke-width=".7" opacity=".7"><path d="M47 10l7-6M42 20l10 1M36 32l10 1"/></g>`;
/* ---------- fruit ---------- */
const apple=(p,c1,c2,c3)=>rg(p,.38,.35,.8,'0 '+c1,'.55 '+c2,'1 '+c3)+SH(20)+
`<path d="M32 19c-5-4-14-5-19 1-6 7-5 19 0 28 4 8 10 12 15 10 2-1 3-1 4-1s2 0 4 1c5 2 11-2 15-10 5-9 6-21 0-28-5-6-14-5-19-1z" fill="url(#${p})"/>
<path d="M32 21q-2-8 2-14" stroke="#6b4423" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M34 13c4-6 12-6 15-3-4 5-11 6-15 3z" fill="#4c9a32"/><path d="M34 13q7-2 13-2" stroke="#2f7a1e" stroke-width=".7"/>
<ellipse cx="21" cy="28" rx="4" ry="7" transform="rotate(25 21 28)" fill="#fff" opacity=".35"/>`;
A.apple=apple('ap-b','#ff7a5c','#d8231c','#8f0f0f');
A.gapple=apple('ga2-b','#d8f58a','#8cc63f','#4f8a1c');
A.pear=rg('pr-b',.38,.4,.8,'0 #f2f08a','.55 #c9d34a','1 #8a9a22')+SH(16)+
`<path d="M32 12c-5 0-7 5-7 10 0 6-3 8-7 13-5 8-1 22 14 22s19-14 14-22c-4-5-7-7-7-13 0-5-2-10-7-10z" fill="url(#pr-b)"/>
<path d="M32 13q0-6 3-10" stroke="#6b4423" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M34 8c3-4 9-4 11-1-3 3-8 4-11 1z" fill="#4c9a32"/>
<g fill="#a08a2a" opacity=".5"><circle cx="26" cy="38" r=".7"/><circle cx="38" cy="43" r=".7"/><circle cx="30" cy="48" r=".7"/><circle cx="40" cy="34" r=".6"/></g>
<ellipse cx="24" cy="40" rx="3" ry="6" transform="rotate(20 24 40)" fill="#fff" opacity=".35"/><path d="M30 56q2 1 4 0" stroke="#8a7a2a" stroke-width="1"/>`;
const citrus=(p,c1,c2,c3,dot)=>rg(p,.38,.35,.8,'0 '+c1,'.55 '+c2,'1 '+c3);
A.orange=citrus('or-b','#ffc46a','#f6891a','#c45a06')+SH(20)+
`<circle cx="32" cy="36" r="22" fill="url(#or-b)"/>
<g fill="#d06a0a" opacity=".35"><circle cx="22" cy="40" r=".8"/><circle cx="30" cy="46" r=".8"/><circle cx="40" cy="42" r=".8"/><circle cx="44" cy="32" r=".8"/><circle cx="36" cy="26" r=".8"/><circle cx="26" cy="30" r=".8"/><circle cx="34" cy="52" r=".8"/><circle cx="48" cy="44" r=".8"/><circle cx="16" cy="34" r=".8"/></g>
<ellipse cx="23" cy="27" rx="6" ry="3.5" transform="rotate(-35 23 27)" fill="#fff" opacity=".4"/>
<circle cx="32" cy="15" r="2" fill="#7a8a2a"/><path d="M33 14c3-7 11-9 15-6-3 6-10 8-15 6z" fill="#3f8a2a"/><path d="M33 14q7-3 14-5" stroke="#2a6a1c" stroke-width=".7"/>`;
A.lemon=rg('lm-b',.38,.35,.8,'0 #fff6a0','.55 #f7d81c','1 #c9a206')+SH(21)+
`<path d="M6 35q2-2 5-3c3-9 11-15 21-15s18 6 21 15q3 1 5 3-2 2-5 3c-3 9-11 15-21 15S14 47 11 38q-3-1-5-3z" fill="url(#lm-b)"/>
<g fill="#c9a206" opacity=".35"><circle cx="20" cy="40" r=".7"/><circle cx="30" cy="45" r=".7"/><circle cx="42" cy="42" r=".7"/><circle cx="44" cy="30" r=".7"/><circle cx="34" cy="24" r=".7"/><circle cx="24" cy="28" r=".7"/></g>
<ellipse cx="24" cy="26" rx="8" ry="3" transform="rotate(-15 24 26)" fill="#fff" opacity=".45"/><path d="M38 17c2-6 9-9 14-6-3 5-9 7-14 6z" fill="#4c9a32"/>`;
A.banana=lg('bn-b',0,0,0,1,'0 #fff27a','.5 #f9d62a','1 #d9a90a')+lg('bn-c',0,0,0,1,'0 #f0c828','1 #b88a06')+SH(22)+
`<g transform="translate(-9 3) rotate(-8 32 32)" opacity=".95"><path d="M50 8q4 1 3 5c4 22-4 40-26 44-8 1-15-2-18-5 0-1 1-2 3-2 20 2 34-12 34-38 0-3 1-4 4-4z" fill="url(#bn-c)"/>
<path d="M50 9q4 2 3 6c1 22-10 36-30 37-6 0-11-2-13-4 20 0 33-14 34-36 0-3 3-4 6-3z" fill="url(#bn-b)"/>
<path d="M47 10q-6 2-8 6c-2 18-12 30-28 33-3 1-3 2 0 3 18-1 29-14 31-31 1-5 2-8 5-11z" fill="url(#bn-b)"/>
<path d="M44 16q-2 18-16 28" stroke="#fff" stroke-width="2" opacity=".4" fill="none" stroke-linecap="round"/>
<path d="M48 5l4-2 2 5-4 3z" fill="#6b5a1c"/><path d="M8 52l3-1 1 2-3 1z" fill="#4a3a14"/></g><path d="M50 8q4 1 3 5c4 22-4 40-26 44-8 1-15-2-18-5 0-1 1-2 3-2 20 2 34-12 34-38 0-3 1-4 4-4z" fill="url(#bn-c)"/>
<path d="M50 9q4 2 3 6c1 22-10 36-30 37-6 0-11-2-13-4 20 0 33-14 34-36 0-3 3-4 6-3z" fill="url(#bn-b)"/>
<path d="M47 10q-6 2-8 6c-2 18-12 30-28 33-3 1-3 2 0 3 18-1 29-14 31-31 1-5 2-8 5-11z" fill="url(#bn-b)"/>
<path d="M44 16q-2 18-16 28" stroke="#fff" stroke-width="2" opacity=".4" fill="none" stroke-linecap="round"/>
<path d="M48 5l4-2 2 5-4 3z" fill="#6b5a1c"/><path d="M8 52l3-1 1 2-3 1z" fill="#4a3a14"/>`;
A.watermelon=lg('wm-r',0,0,0,1,'0 #ff6a6a','1 #e2363a')+SH(24)+
`<path d="M4 26h56a28 28 0 0 1-56 0z" fill="#2f7a2a"/><path d="M6 26h52a26 26 0 0 1-52 0z" fill="#d8f0b0"/><path d="M8.5 26h47a23.5 23.5 0 0 1-47 0z" fill="url(#wm-r)"/>
<g fill="#2a1a14"><ellipse cx="20" cy="33" rx="1.2" ry="2" transform="rotate(-20 20 33)"/><ellipse cx="28" cy="38" rx="1.2" ry="2"/><ellipse cx="36" cy="38" rx="1.2" ry="2"/><ellipse cx="44" cy="33" rx="1.2" ry="2" transform="rotate(20 44 33)"/><ellipse cx="32" cy="31" rx="1.2" ry="2"/><ellipse cx="24" cy="44" rx="1.1" ry="1.8" transform="rotate(-20 24 44)"/><ellipse cx="40" cy="44" rx="1.1" ry="1.8" transform="rotate(20 40 44)"/></g>
<path d="M10 28h44" stroke="#fff" stroke-width="1.6" opacity=".35"/><path d="M12 40q6 9 14 12M50 42q-4 6-10 9" stroke="#1f5a1c" stroke-width="1.4" fill="none" opacity=".5"/>`;
A.melon=rg('ml-b',.4,.38,.8,'0 #f6efb0','.6 #d8c96a','1 #9a8a34')+SH(22)+
`<circle cx="32" cy="35" r="23" fill="url(#ml-b)"/>
<g fill="none" stroke="#efe6b8" stroke-width="1" opacity=".9"><path d="M14 28q6 2 10-3M20 40q6-2 8 4M30 26q4 4 10 2M36 44q4-4 10-2M44 32q2 4 8 4M12 40q4-2 6 2M26 52q4-3 8 0M24 18q4 3 8 0M40 18q2 3 6 2"/><path d="M14 28l6 12M24 25l6 1M28 44l-2 8M40 28l4 4M46 42l6-6M30 26l-6-8M40 28l2-10"/></g>
<path d="M32 12v6" stroke="#6b5a2a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="22" cy="25" rx="6" ry="3" transform="rotate(-35 22 25)" fill="#fff" opacity=".35"/>`;
A.grapes=rg('gr-b',.35,.3,.7,'0 #c9a8e8','.5 #7a3fae','1 #3e1662')+SH(14)+
`<path d="M32 14q0-6 4-10" stroke="#6b4423" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M34 10c3-6 12-7 16-3-4 6-12 7-16 3z" fill="#4c9a32"/><path d="M35 9q7-3 14-2" stroke="#2f7a1e" stroke-width=".7"/>
<g fill="url(#gr-b)"><circle cx="22" cy="20" r="6"/><circle cx="33" cy="19" r="6"/><circle cx="44" cy="21" r="6"/><circle cx="17" cy="30" r="6"/><circle cx="28" cy="29" r="6"/><circle cx="39" cy="30" r="6"/><circle cx="49" cy="31" r="5.5"/><circle cx="22" cy="40" r="6"/><circle cx="33" cy="39" r="6"/><circle cx="44" cy="40" r="5.8"/><circle cx="27" cy="49" r="6"/><circle cx="38" cy="49" r="5.8"/><circle cx="32" cy="57" r="5"/></g>`;
A.straw=rg('st-b',.4,.35,.8,'0 #ff6a6a','.55 #e3201f','1 #9a0c12')+SH(16)+
`<path d="M32 20c-10-3-21 1-20 12 1 12 11 24 20 27 9-3 19-15 20-27 1-11-10-15-20-12z" fill="url(#st-b)"/>
<g fill="#ffe27a"><ellipse cx="22" cy="30" rx=".8" ry="1.3"/><ellipse cx="30" cy="27" rx=".8" ry="1.3"/><ellipse cx="38" cy="28" rx=".8" ry="1.3"/><ellipse cx="45" cy="31" rx=".8" ry="1.3"/><ellipse cx="18" cy="38" rx=".8" ry="1.3"/><ellipse cx="26" cy="36" rx=".8" ry="1.3"/><ellipse cx="34" cy="36" rx=".8" ry="1.3"/><ellipse cx="42" cy="38" rx=".8" ry="1.3"/><ellipse cx="22" cy="45" rx=".8" ry="1.3"/><ellipse cx="30" cy="44" rx=".8" ry="1.3"/><ellipse cx="38" cy="45" rx=".8" ry="1.3"/><ellipse cx="28" cy="52" rx=".8" ry="1.3"/><ellipse cx="35" cy="52" rx=".8" ry="1.3"/></g>
<path d="M32 22l-12-2 7-3-6-6 9 3 2-8 2 8 9-3-6 6 7 3-12 2z" fill="#3f9a2a" stroke="#2a7a1c" stroke-width=".6" stroke-linejoin="round"/><path d="M32 14V7" stroke="#3f8a2a" stroke-width="2" stroke-linecap="round"/>
<ellipse cx="20" cy="29" rx="2.5" ry="5" transform="rotate(25 20 29)" fill="#fff" opacity=".3"/>`;
A.blue=rg('bl-b',.38,.32,.75,'0 #8fa8e6','.55 #3b4f9e','1 #1a2456')+SH(22)+
`<g fill="url(#bl-b)"><circle cx="20" cy="42" r="11"/><circle cx="43" cy="43" r="11"/><circle cx="31" cy="26" r="12"/></g>
<g fill="#1a2456"><path d="M31 20l-2.4 1.6.8 2.8 3.2 0 .8-2.8z"/><path d="M20 37l-2 1.4.6 2.4h2.8l.6-2.4z"/><path d="M43 38l-2 1.4.6 2.4h2.8l.6-2.4z"/></g>
<g fill="#c8d4f4" opacity=".35"><ellipse cx="25" cy="22" rx="3" ry="2"/><ellipse cx="15" cy="38" rx="2.6" ry="1.8"/><ellipse cx="38" cy="39" rx="2.6" ry="1.8"/></g>`;
A.cherry=rg('cr-b',.38,.35,.75,'0 #ff5a6a','.55 #c4102a','1 #6a0614')+SH(22)+
`<path d="M20 44Q24 20 38 8M44 44Q40 22 38 8" stroke="#5a7a2a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M38 8c4-6 12-6 16-2-5 5-12 5-16 2z" fill="#4c9a32"/>
<path d="M20 36c-7-3-15 2-14 10 1 8 9 12 14 9 5 3 13-1 14-9 1-8-7-13-14-10z" fill="url(#cr-b)"/>
<path d="M44 36c-7-3-15 2-14 10 1 8 9 12 14 9 5 3 13-1 14-9 1-8-7-13-14-10z" fill="url(#cr-b)"/>
<ellipse cx="13" cy="42" rx="2.4" ry="3.6" transform="rotate(30 13 42)" fill="#fff" opacity=".45"/><ellipse cx="37" cy="42" rx="2.4" ry="3.6" transform="rotate(30 37 42)" fill="#fff" opacity=".45"/>`;
A.peach=rg('pc-b',.32,.3,.85,'0 #ffe08a','.35 #ffae6a','.7 #f2604a','1 #b8322a')+SH(21)+
`<path d="M32 17c-13 0-22 9-22 21 0 12 10 20 22 20s22-8 22-20c0-12-9-21-22-21z" fill="url(#pc-b)"/>
<path d="M32 18q-5 14 2 38" stroke="#c43a2a" stroke-width="1.6" fill="none" opacity=".55"/>
<path d="M32 18q0-5 2-8" stroke="#6b4423" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M34 14c2-7 10-10 15-7-2 6-9 9-15 7z" fill="#4c9a32"/><path d="M34 14q7-4 13-6" stroke="#2f7a1e" stroke-width=".7"/>
<ellipse cx="22" cy="30" rx="5" ry="3" transform="rotate(-35 22 30)" fill="#fff" opacity=".35"/>`;
A.mango=rg('mg-b',.3,.7,1,'0 #ffd23a','.45 #ff9a2a','.75 #e8562a','1 #6aa23a')+SH(22)+
`<path d="M14 42c-6-14 4-30 20-30 12 0 20 8 20 18 0 14-10 26-24 26-8 0-14-5-16-14z" fill="url(#mg-b)"/>
<path d="M50 16q3-4 6-4" stroke="#6b4423" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M52 15c1-6 7-9 11-6-2 5-7 8-11 6z" fill="#3f8a2a"/>
<ellipse cx="24" cy="24" rx="7" ry="3.5" transform="rotate(-40 24 24)" fill="#fff" opacity=".35"/>`;
A.pine=rg('pn-b',.4,.4,.75,'0 #ffd65a','.6 #e8a21a','1 #a2640a')+SH(15)+
`<g fill="#3f8a2a"><path d="M32 24L20 4l9 8 3-11 3 11 9-8z"/><path d="M32 24L14 12l12 4z"/><path d="M32 24l18-12-12 4z"/></g><g fill="#5aa83c"><path d="M32 22l-6-16 6 7 6-7z"/></g>
<ellipse cx="32" cy="41" rx="15" ry="19" fill="url(#pn-b)"/>
<g fill="none" stroke="#9a5a0a" stroke-width="1" opacity=".75"><path d="M19 32l20 22M18 42l14 15M22 25l24 26M30 22l17 19M40 24l7 8"/><path d="M45 32L25 54M46 42L32 57M42 25L18 51M34 22L17 41M24 24l-7 8"/></g>
<g fill="#7a8a1a" opacity=".8"><circle cx="25" cy="35" r=".9"/><circle cx="32" cy="29" r=".9"/><circle cx="39" cy="35" r=".9"/><circle cx="32" cy="42" r=".9"/><circle cx="25" cy="49" r=".9"/><circle cx="39" cy="49" r=".9"/><circle cx="32" cy="55" r=".9"/></g>`;
A.kiwi=rg('kw-f',.5,.5,.5,'0 #fbffe0','.25 #e8f2a0','.6 #9ccf3a','1 #6aa22a')+rg('kw-s',.4,.35,.8,'0 #a88a5a','1 #5a4226')+SH(22)+
`<ellipse cx="22" cy="34" rx="14" ry="17" fill="url(#kw-s)"/><g stroke="#7a6040" stroke-width=".6" opacity=".6"><path d="M14 24l-2-1M18 20l-1-2M28 22l1-2M12 34h-2M16 44l-2 1M24 48v2M30 40l2 1"/></g>
<ellipse cx="40" cy="38" rx="16" ry="18" fill="#7a5a32"/><ellipse cx="40" cy="38" rx="14.6" ry="16.6" fill="url(#kw-f)"/>
<ellipse cx="40" cy="38" rx="4" ry="5" fill="#fbfde8"/>
<g fill="#2a1a10"><ellipse cx="40" cy="29" rx=".7" ry="1.2"/><ellipse cx="45" cy="31" rx=".7" ry="1.2" transform="rotate(45 45 31)"/><ellipse cx="47" cy="38" rx="1.2" ry=".7"/><ellipse cx="45" cy="45" rx=".7" ry="1.2" transform="rotate(-45 45 45)"/><ellipse cx="40" cy="47" rx=".7" ry="1.2"/><ellipse cx="35" cy="45" rx=".7" ry="1.2" transform="rotate(45 35 45)"/><ellipse cx="33" cy="38" rx="1.2" ry=".7"/><ellipse cx="35" cy="31" rx=".7" ry="1.2" transform="rotate(-45 35 31)"/><ellipse cx="42.5" cy="29.5" rx=".6" ry="1" transform="rotate(20 42.5 29.5)"/><ellipse cx="37.5" cy="46.5" rx=".6" ry="1" transform="rotate(20 37.5 46.5)"/></g>`;
A.coconut=rg('cc-s',.4,.35,.8,'0 #9a6a3a','1 #4a2c14')+SH(22)+
`<circle cx="24" cy="34" r="16" fill="url(#cc-s)"/><g stroke="#3a2210" stroke-width=".8" opacity=".6" fill="none"><path d="M12 28q4 2 6-2M14 40q4-1 6 2M28 20q2 3 6 2M30 46q2-3 6-1M20 34q3 1 4-1"/></g>
<g fill="#2a160a"><circle cx="20" cy="24" r="1.5"/><circle cx="25" cy="23" r="1.5"/><circle cx="22.5" cy="27" r="1.5"/></g>
<path d="M30 46a14 14 0 0 1 28 0z" fill="#5a3618"/><path d="M32 46a12 12 0 0 1 24 0z" fill="#fffcf2"/><path d="M34.5 46a9.5 9.5 0 0 1 19 0z" fill="#f4efe2"/>
<path d="M30 46h28q-2 6-14 6t-14-6z" fill="#6a4220"/>`;
A.pomegranate=rg('pg-b',.38,.35,.8,'0 #ff6a6a','.5 #c81f30','1 #6a0a14')+SH(21)+
`<path d="M25 18l-2-9 5 4 2-6 2 6 2-6 2 6 5-4-2 9z" fill="#9e1f2c"/><path d="M25 18l-2-9 5 4 2-6 2 6 2-6 2 6 5-4-2 9z" fill="url(#art-gl)" opacity=".5"/>
<path d="M32 17c-13 0-22 9-22 21s10 20 22 20 22-8 22-20-9-21-22-21z" fill="url(#pg-b)"/>
<path d="M26 18q6 3 12 0" stroke="#7d1622" stroke-width="1.6" fill="none"/>
<ellipse cx="22" cy="30" rx="6" ry="3.5" transform="rotate(-35 22 30)" fill="#fff" opacity=".35"/><g fill="#e8a2a0" opacity=".35"><circle cx="40" cy="44" r="1"/><circle cx="44" cy="36" r=".8"/><circle cx="30" cy="48" r=".8"/></g>`;
/* ---------- dairy, bread, meat ---------- */
const tub=(p,lid,band,label,fill)=>lg(p+'-c',0,0,1,0,'0 #ffffff','.6 #f1f1ef','1 #cfd2d6')+lg(p+'-l',0,0,0,1,'0 '+lid,'1 '+band)+SH(19)+
`<path d="M14 24h36l-4 32q-14 4-28 0z" fill="url(#${p}-c)"/>
<path d="M15.5 34h33l-1.6 13h-29.8z" fill="${label}"/>${fill||''}
<ellipse cx="32" cy="24" rx="19" ry="5" fill="url(#${p}-l)"/><ellipse cx="32" cy="22.5" rx="17" ry="3.6" fill="${lid}"/><ellipse cx="28" cy="21.6" rx="8" ry="1.2" fill="#fff" opacity=".35"/>
<path d="M18 28l2.6 24" stroke="#fff" stroke-width="2" opacity=".8" stroke-linecap="round"/>`;
A.milk=lg('mk-a',0,0,1,0,'0 #ffffff','.65 #eef2f6','1 #c8d0da')+lg('mk-b',0,0,1,0,'0 #dfe6ee','1 #aeb9c6')+SH(18)+
`<path d="M18 22l7-9h16l-7 9z" fill="#e6ecf2"/><path d="M34 22l7-9 5 9z" fill="url(#mk-b)"/><path d="M24 13h18v-3H24z" fill="#d6dde6"/>
<path d="M18 22h16v36H18z" fill="url(#mk-a)"/><path d="M34 22h12v34l-12 2z" fill="url(#mk-b)"/>
<path d="M18 34h16v14H18z" fill="#2f7ad1"/><path d="M34 34h12v13l-12 1z" fill="#2563ae"/>
<path d="M21 44q5-6 10-2" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M23 39q2.5-3 5 0" stroke="#fff" stroke-width="1.2" fill="none"/>
<path d="M38 15h3v3h-3z" fill="#2f7ad1"/><path d="M20 24v30" stroke="#fff" stroke-width="1.6" opacity=".9"/>`;
A.eggs=rg('eg2-b',.38,.3,.8,'0 #fff6ea','.6 #f0d6b0','1 #c99a66')+lg('eg2-t',0,0,0,1,'0 #d8d2c6','1 #a8a093')+SH(26)+
`<path d="M4 40h56l-4 16H8z" fill="url(#eg2-t)"/>
<g fill="url(#eg2-b)"><ellipse cx="13" cy="34" rx="7" ry="9"/><ellipse cx="26" cy="32" rx="7" ry="9"/><ellipse cx="39" cy="33" rx="7" ry="9"/><ellipse cx="51" cy="35" rx="7" ry="9"/></g>
<g fill="#fff" opacity=".5"><ellipse cx="10.5" cy="30" rx="2" ry="3"/><ellipse cx="23.5" cy="28" rx="2" ry="3"/><ellipse cx="36.5" cy="29" rx="2" ry="3"/><ellipse cx="48.5" cy="31" rx="2" ry="3"/></g>
<path d="M4 40h56l-1 4H5z" fill="#ebe6dc"/><g fill="#bdb5a7"><path d="M12 46h6l-1 8h-4zM29 46h6l-1 8h-4zM46 46h6l-1 8h-4z"/></g>`;
A.yellow=lg('yc-t',0,0,0,1,'0 #ffe58a','1 #f6c83a')+lg('yc-s',0,0,0,1,'0 #f2c43a','1 #d39d12')+SH(24)+
`<path d="M6 34l10-14h42l-10 14z" fill="url(#yc-t)"/><path d="M6 34h42v18H6z" fill="url(#yc-s)"/><path d="M48 34l10-14v18l-10 14z" fill="#c48e10"/>
<g fill="#e0a820"><ellipse cx="18" cy="42" rx="3" ry="2.4"/><ellipse cx="34" cy="46" rx="2.4" ry="2"/><ellipse cx="40" cy="39" rx="1.6" ry="1.4"/><ellipse cx="11" cy="48" rx="1.4" ry="1.2"/><ellipse cx="27" cy="39" rx="1.2" ry="1"/></g>
<g fill="#f0c02e"><ellipse cx="28" cy="26" rx="3" ry="1.4"/><ellipse cx="44" cy="25" rx="2" ry="1"/><ellipse cx="18" cy="30" rx="1.6" ry=".8"/></g>
<path d="M16 20h42l-1 1.4H15z" fill="#fff" opacity=".5"/>
<g transform="translate(0 -2)"><path d="M28 14l20-4 10 6-20 4z" fill="#ffe27a" opacity=".95"/><path d="M38 20l20-4v2l-20 4z" fill="#e8b42a"/></g>`;
A.white=tub('wc','#e8f1fb','#9ec2e8','#cfe2f6',`<path d="M24 38q4-3 8 0t8 0" stroke="#3a7ad1" stroke-width="1.6" fill="none"/><path d="M26 43h12" stroke="#3a7ad1" stroke-width="1.2" opacity=".6"/>`)+
`<path d="M40 22q0-12 14-14l2 3q-11 3-11 11z" fill="#c9cfd6"/><ellipse cx="32" cy="22" rx="14" ry="2.6" fill="#fffdf6"/><path d="M24 22q8-5 16 0" fill="#fffdf6"/>`;
A.cottage=tub('ct','#2f7ad1','#1f5aa8','#ffffff',`<path d="M20 38h24" stroke="#2f7ad1" stroke-width="2.2"/><g fill="#2f7ad1" opacity=".55"><circle cx="24" cy="43" r="1"/><circle cx="29" cy="42.5" r="1"/><circle cx="34" cy="43" r="1"/><circle cx="39" cy="42.5" r="1"/></g>`);
A.yogurt=lg('yg-c',0,0,1,0,'0 #ffffff','.6 #f3f0ec','1 #d2cdc6')+SH(15)+
`<path d="M18 22h28l-3 34q-11 3-22 0z" fill="url(#yg-c)"/><path d="M18.8 31h26.4l-1.3 15H20.1z" fill="#f6c0d2"/>
<g fill="#e23a6a"><circle cx="27" cy="38" r="3"/><circle cx="33" cy="40" r="2.6"/><circle cx="38" cy="37" r="2.2"/></g><path d="M27 35l1-2M33 37.4l1-2" stroke="#3f8a2a" stroke-width="1.2"/>
<rect x="16" y="19" width="32" height="4" rx="2" fill="#d8dde4"/><path d="M16 19.5h32" stroke="#fff" stroke-width="1"/><path d="M21 24l2 30" stroke="#fff" stroke-width="2" opacity=".85" stroke-linecap="round"/>`;
A.butter=lg('bu-t',0,0,0,1,'0 #fff3b0','1 #f8dc6a')+SH(24)+
`<path d="M6 38l10-10h40l-10 10z" fill="#e3e7ee"/><path d="M6 38h40v14H6z" fill="#cbd2dc"/><path d="M46 38l10-10v14l-10 10z" fill="#aeb8c6"/>
<path d="M6 38h40v14H6z" fill="url(#art-gl)" opacity=".5"/><path d="M14 44h24" stroke="#2f7ad1" stroke-width="2.4"/><path d="M18 48h16" stroke="#2f7ad1" stroke-width="1.2" opacity=".6"/>
<path d="M18 28l8-8h26l-8 8z" fill="url(#bu-t)"/><path d="M18 28h26v8H18z" fill="#f4d250"/><path d="M44 28l8-8v8l-8 8z" fill="#e0b830"/>
<path d="M22 24q10-2 22 0" stroke="#fff" stroke-width="1.2" opacity=".6" fill="none"/>`;
A.cream=lg('cr2-a',0,0,1,0,'0 #ffffff','.65 #f0f2f4','1 #c8ced6')+SH(16)+
`<path d="M20 26l6-8h12l6 8z" fill="#eef1f4"/><path d="M26 18h12v-3H26z" fill="#dfe4ea"/>
<path d="M20 26h24v30H20z" fill="url(#cr2-a)"/><path d="M20 34h24v14H20z" fill="#e2c26a"/>
<path d="M24 41q4-4 8 0t8 0" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M22 28v26" stroke="#fff" stroke-width="1.6"/>`;
A.bread=lg('bd-t',0,0,0,1,'0 #e8a45a','.6 #c47a2c','1 #9a5a1c')+SH(25)+
`<path d="M6 42c-2-12 8-22 26-22s28 10 26 22l-2 12q-24 4-48 0z" fill="url(#bd-t)"/>
<path d="M8 50q24 4 48 0l-1 5q-23 3-46 0z" fill="#8a4e18"/>
<g stroke="#f6d8a8" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M16 30q3 5 1 10M26 26q3 6 1 12M37 26q3 6 1 12M47 30q3 5 1 10"/></g>
<path d="M12 34q10-10 26-10" stroke="#fff" stroke-width="2" opacity=".25" fill="none" stroke-linecap="round"/>`;
A.pita=rg('pt-b',.45,.4,.7,'0 #fbe8c6','.7 #f0cf96','1 #d8a462')+SH(24)+
`<ellipse cx="34" cy="40" rx="24" ry="14" fill="#e2b878"/><ellipse cx="30" cy="34" rx="25" ry="15" fill="url(#pt-b)"/>
<g fill="#d49a52" opacity=".55"><ellipse cx="20" cy="30" rx="3" ry="1.6"/><ellipse cx="34" cy="38" rx="4" ry="2"/><ellipse cx="40" cy="28" rx="2.6" ry="1.4"/><ellipse cx="24" cy="41" rx="2" ry="1"/><ellipse cx="44" cy="36" rx="1.6" ry="1"/></g>
<path d="M14 28q14-8 32-4" stroke="#fff" stroke-width="1.6" opacity=".35" fill="none" stroke-linecap="round"/>`;
A.baguette=lg('bg-b',0,0,0,1,'0 #f0b064','.55 #cf8434','1 #9a5718')+SH(26)+
`<g transform="rotate(-35 32 32)"><rect x="0" y="25" width="64" height="15" rx="7.5" fill="url(#bg-b)"/>
<g stroke="#f8e0b0" stroke-width="2.4" stroke-linecap="round"><path d="M8 30l6 4M19 29l7 5M31 29l7 5M43 29l7 5M54 30l5 3"/></g>
<path d="M4 28h56" stroke="#fff" stroke-width="1.4" opacity=".3" stroke-linecap="round"/></g>`;
A.bagel=rg('bl2-b',.5,.5,.5,'0 #f6d6a0','.55 #d9944a','.8 #b8682a','1 #8a4a1a')+SH(22)+
`<path d="M32 16c-15 0-24 9-24 20s9 19 24 19 24-8 24-19-9-20-24-20zm0 14c4 0 7 2 7 5s-3 5-7 5-7-2-7-5 3-5 7-5z" fill="url(#bl2-b)" fill-rule="evenodd"/>
<g fill="#fffbe8"><ellipse cx="20" cy="27" rx="1.2" ry=".6" transform="rotate(30 20 27)"/><ellipse cx="28" cy="22" rx="1.2" ry=".6"/><ellipse cx="38" cy="22" rx="1.2" ry=".6" transform="rotate(-30 38 22)"/><ellipse cx="46" cy="28" rx="1.2" ry=".6"/><ellipse cx="16" cy="36" rx="1.2" ry=".6" transform="rotate(60 16 36)"/><ellipse cx="48" cy="38" rx="1.2" ry=".6" transform="rotate(-60 48 38)"/><ellipse cx="24" cy="46" rx="1.2" ry=".6"/><ellipse cx="40" cy="46" rx="1.2" ry=".6" transform="rotate(30 40 46)"/><ellipse cx="32" cy="49" rx="1.2" ry=".6"/><ellipse cx="22" cy="31" rx="1" ry=".5"/><ellipse cx="43" cy="33" rx="1" ry=".5" transform="rotate(50 43 33)"/></g>`;
A.croissant=lg('cs-b',0,0,0,1,'0 #f6c26a','.55 #d98a2c','1 #a45a14')+SH(25)+
`<path d="M4 44q2-10 10-13 2 10 6 12-8 4-16 1zM60 44q-2-10-10-13-2 10-6 12 8 4 16 1z" fill="url(#cs-b)"/>
<path d="M13 31q4-10 11-12 2 14 1 26-8-2-12-14zM51 31q-4-10-11-12-2 14-1 26 8-2 12-14z" fill="url(#cs-b)"/>
<path d="M23 20q9-6 18 0 2 14-1 26-8 3-16 0-3-12-1-26z" fill="url(#cs-b)"/>
<g stroke="#8a4a10" stroke-width="1" fill="none" opacity=".55"><path d="M13 31q3 8 12 14M51 31q-3 8-12 14M24 20q4 12 0 26M40 20q-4 12 0 26"/></g>
<path d="M27 24q5-2 10 0" stroke="#fff" stroke-width="1.6" opacity=".4" fill="none" stroke-linecap="round"/>`;
A.pretzel=lg('pz-b',0,0,0,1,'0 #b8642a','1 #6a3210')+SH(22)+
`<path d="M32 50c-10-6-14-12-10-18M32 50c10-6 14-12 10-18M14 34c-6-12 4-22 14-18 6 3 8 12 4 18-4 6-10 8-12 14M50 34c6-12-4-22-14-18-6 3-8 12-4 18 4 6 10 8 12 14" stroke="url(#pz-b)" stroke-width="7" fill="none" stroke-linecap="round"/>
<path d="M18 22q4-5 10-4M46 22q-4-5-10-4" stroke="#e8a060" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".6"/>
<g fill="#fff"><rect x="15" y="27" width="2" height="1.4" rx=".4"/><rect x="24" y="16" width="2" height="1.4" rx=".4"/><rect x="39" y="17" width="2" height="1.4" rx=".4"/><rect x="47" y="28" width="2" height="1.4" rx=".4"/><rect x="30" y="34" width="2" height="1.4" rx=".4"/><rect x="21" y="44" width="2" height="1.4" rx=".4"/><rect x="42" y="45" width="2" height="1.4" rx=".4"/></g>`;
A.cake=SH(24)+`<path d="M8 50l26-14 24 10-26 14z" fill="#e9d4b8"/>
<path d="M8 32l26-14 24 10v18L32 60 8 50z" fill="#f6e2c2"/><path d="M32 42v18L8 50V32z" fill="#f2d4a6"/><path d="M32 42v18l26-14V28z" fill="#e8c592"/>
<path d="M8 38l24 10 26-14M8 44l24 10 26-14" stroke="#7a3a1a" stroke-width="2.4" fill="none"/>
<path d="M8 32l26-14 24 10-26 14z" fill="#fff8ee"/><path d="M8 32l24 10 26-14v4L32 46 8 36z" fill="#f4e6d2"/>
<circle cx="34" cy="26" r="4" fill="#e3203a"/><path d="M34 22q1-3 3-4" stroke="#3f8a2a" stroke-width="1.2" fill="none"/><ellipse cx="32.6" cy="24.6" rx="1.2" ry=".8" fill="#fff" opacity=".6"/>`;
A.chicken=rg('ck-b',.4,.35,.8,'0 #fff0e2','.6 #f6d0b4','1 #d8a07e')+lg('ck-l',0,0,0,1,'0 #f8dcc4','1 #dca684')+SH(24)+
`<path d="M18 30q-6-10-3-18 2-4 5-2 2 2 0 4l3 16z" fill="url(#ck-l)"/><path d="M46 30q6-10 3-18-2-4-5-2-2 2 0 4l-3 16z" fill="url(#ck-l)"/>
<g fill="#fffaf2"><circle cx="15.5" cy="10.5" r="2.6"/><circle cx="19" cy="9.5" r="2.4"/><circle cx="48.5" cy="10.5" r="2.6"/><circle cx="45" cy="9.5" r="2.4"/></g>
<path d="M8 40c0-12 10-18 24-18s24 6 24 18-10 18-24 18S8 52 8 40z" fill="url(#ck-b)"/>
<path d="M14 30q-6 6-4 16 4-4 8-6zM50 30q6 6 4 16-4-4-8-6z" fill="#efbf9e"/>
<path d="M32 24v32" stroke="#e8b898" stroke-width="1.4"/><path d="M20 30q4-4 10-5" stroke="#fff" stroke-width="2.6" opacity=".6" fill="none" stroke-linecap="round"/>
<g fill="#e3b494" opacity=".6"><circle cx="24" cy="40" r=".7"/><circle cx="28" cy="46" r=".7"/><circle cx="38" cy="42" r=".7"/><circle cx="42" cy="36" r=".7"/><circle cx="36" cy="50" r=".7"/></g>`;
A.beef=rg('bf-b',.4,.4,.8,'0 #e86a6a','.6 #c43a3a','1 #8a1a1f')+SH(24)+
`<path d="M8 32c2-10 14-16 28-14 14 1 22 10 20 20-2 12-14 17-28 16S6 44 8 32z" fill="#f6e2cc"/>
<path d="M11 33c2-8 12-13 25-12 12 1 19 8 17 17-2 9-12 14-24 13S9 43 11 33z" fill="url(#bf-b)"/>
<g stroke="#f8d8d0" stroke-width="1" fill="none" opacity=".7"><path d="M16 30q6 4 4 10M28 24q2 6 8 8M40 34q-6 6-2 12M22 44q6-2 10 2M44 26q-2 4 2 8"/></g>
<path d="M14 28q8-7 20-7" stroke="#fff" stroke-width="2" opacity=".3" fill="none" stroke-linecap="round"/>`;
A.minced=lg('mn-t',0,0,0,1,'0 #f2f2f2','1 #c8ccd2')+SH(25)+
`<path d="M5 34h54l-4 18H9z" fill="url(#mn-t)"/>
<path d="M10 34c0-8 10-12 22-12s22 4 22 12z" fill="#c8484a"/>
<g fill="#a42a30"><circle cx="18" cy="30" r="1.4"/><circle cx="24" cy="27" r="1.4"/><circle cx="31" cy="25" r="1.4"/><circle cx="38" cy="27" r="1.4"/><circle cx="45" cy="30" r="1.4"/><circle cx="21" cy="32" r="1.2"/><circle cx="28" cy="30" r="1.2"/><circle cx="35" cy="30" r="1.2"/><circle cx="42" cy="33" r="1.2"/><circle cx="14" cy="33" r="1.2"/><circle cx="50" cy="33" r="1.2"/></g>
<g fill="#ec8a84"><circle cx="21" cy="28" r="1.1"/><circle cx="28" cy="26" r="1"/><circle cx="35" cy="26" r="1.1"/><circle cx="41" cy="29" r="1"/><circle cx="24" cy="31" r="1"/><circle cx="32" cy="30" r="1.1"/><circle cx="38" cy="31.5" r="1"/><circle cx="17" cy="32" r="1"/><circle cx="47" cy="32" r="1"/></g>
<path d="M4 34h56" stroke="#fff" stroke-width="2" stroke-linecap="round"/><path d="M8 34l2 2v14" stroke="#fff" stroke-width="1" opacity=".8"/>`;
A.fish=lg('fs-b',0,0,0,1,'0 #c8d8e4','.5 #8aa6ba','1 #4a6478')+SH(25)+
`<path d="M8 34c8-12 22-16 34-12l10-8q2 10-2 20 4 10 2 20l-10-8c-12 4-26 0-34-12z" fill="url(#fs-b)"/>
<path d="M12 36q16 6 30 2" stroke="#f4f8fa" stroke-width="2.4" fill="none" opacity=".75"/>
<path d="M24 22q4-6 10-6l2 6zM24 46q4 4 10 4l-2-5z" fill="#6a8498"/>
<path d="M20 26q-4 8 0 16" stroke="#4a6478" stroke-width="1.2" fill="none"/>
<g fill="none" stroke="#5a768a" stroke-width=".7" opacity=".7"><path d="M26 30l3 2-3 2M31 29l3 2-3 2M36 29l3 2-3 2M28 35l3 2-3 2M33 35l3 2-3 2"/></g>
<circle cx="14" cy="32" r="2.6" fill="#fff"/><circle cx="14.4" cy="32" r="1.4" fill="#1a2430"/><path d="M8 35q2 1 4 0" stroke="#3a4a58" stroke-width=".9" fill="none"/>`;
A.sausage=lg('ss-b',0,0,0,1,'0 #e8805a','.5 #c4502e','1 #8a2e18')+SH(24)+
`<g transform="rotate(-20 32 32)"><rect x="4" y="18" width="56" height="11" rx="5.5" fill="url(#ss-b)"/><rect x="4" y="30" width="56" height="11" rx="5.5" fill="url(#ss-b)"/><rect x="4" y="42" width="56" height="11" rx="5.5" fill="url(#ss-b)"/>
<g stroke="#fff" stroke-width="1.6" opacity=".4" stroke-linecap="round"><path d="M10 21h42M10 33h42M10 45h42"/></g></g>`;
A.shrimp=lg('sh-b',0,0,1,1,'0 #ffb08a','.5 #f2724a','1 #c44a2a')+SH(20)+
`<path d="M44 14c-14-4-30 6-30 22 0 10 8 18 18 18 6 0 10-4 10-8 0-3-2-5-5-5-6 0-10-3-10-8 0-6 6-11 14-11 3 0 6-4 3-8z" fill="url(#sh-b)"/>
<g stroke="#fff3ea" stroke-width="1.6" fill="none" opacity=".85"><path d="M38 14q-6 6-2 13M29 18q-4 6 0 12M21 26q-2 6 3 10M17 36q2 5 7 6M22 46q4 2 8 0"/></g>
<path d="M32 54l-8 6 4-8zM32 54l4 8-1-9z" fill="#e2603a"/><circle cx="44" cy="17" r="1.6" fill="#2a1410"/>
<path d="M46 16q8-6 14-4M46 18q8-2 12 2" stroke="#d2603a" stroke-width="1" fill="none"/>`;
/* ---------- pantry, drinks, snacks, frozen ---------- */
const bag=(p,c1,c2,inner)=>lg(p,0,0,1,0,'0 '+c1,'1 '+c2)+SH(18)+
`<path d="M16 16h32l2 40q-18 3-36 0z" fill="url(#${p})"/><path d="M16 16l3-4h26l3 4z" fill="${c2}"/><path d="M19 12h26" stroke="#fff" stroke-width="1" opacity=".5"/>${inner}
<path d="M19 18l-1 36" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/>`;
const jar=(p,lid,body,inner)=>lg(p,0,0,1,0,'0 '+body[0],'.6 '+body[1],'1 '+body[2])+SH(17)+
`<path d="M18 22q-3 2-3 8v22q0 6 6 6h22q6 0 6-6V30q0-6-3-8z" fill="url(#${p})"/>${inner}
<rect x="18" y="12" width="28" height="10" rx="2.5" fill="${lid}"/><path d="M18 15h28M18 19h28" stroke="#000" stroke-width=".7" opacity=".15"/><path d="M20 13h12" stroke="#fff" stroke-width="1.2" opacity=".5"/>
<path d="M19 28v22" stroke="#fff" stroke-width="2.4" opacity=".5" stroke-linecap="round"/>`;
const bottle=(p,glass,cap,label,liquid)=>lg(p,0,0,1,0,'0 '+glass[0],'.55 '+glass[1],'1 '+glass[2])+SH(13)+
`<path d="M28 6h8v10q0 3 4 6t4 10v24q0 4-4 4H24q-4 0-4-4V32q0-7 4-10t4-6z" fill="url(#${p})"/>${liquid||''}<rect x="27" y="3" width="10" height="6" rx="1.5" fill="${cap}"/>${label}
<path d="M24 30v24" stroke="#fff" stroke-width="2" opacity=".45" stroke-linecap="round"/>`;
A.rice=rg('ri-b',.5,.4,.7,'0 #ffffff','1 #e6e4dc')+lg('ri-w',0,0,0,1,'0 #4a8ad1','1 #2a5a9a')+SH(24)+
`<path d="M6 34h52q-2 20-26 20T6 34z" fill="url(#ri-w)"/><path d="M8 36q24 6 48 0" stroke="#fff" stroke-width="1" opacity=".35" fill="none"/>
<path d="M8 34c0-10 10-16 24-16s24 6 24 16z" fill="url(#ri-b)"/>
<g fill="#fff" stroke="#d8d4c8" stroke-width=".5"><ellipse cx="18" cy="30" rx="2" ry=".9" transform="rotate(20 18 30)"/><ellipse cx="25" cy="25" rx="2" ry=".9" transform="rotate(-30 25 25)"/><ellipse cx="32" cy="22" rx="2" ry=".9"/><ellipse cx="39" cy="25" rx="2" ry=".9" transform="rotate(30 39 25)"/><ellipse cx="46" cy="30" rx="2" ry=".9" transform="rotate(-20 46 30)"/><ellipse cx="30" cy="28" rx="2" ry=".9" transform="rotate(50 30 28)"/><ellipse cx="37" cy="30" rx="2" ry=".9" transform="rotate(-10 37 30)"/><ellipse cx="22" cy="31" rx="2" ry=".9" transform="rotate(-40 22 31)"/></g>`;
A.pasta=lg('ps-b',0,0,0,1,'0 #ffe07a','1 #e8aa2a')+SH(24)+`<g transform="translate(20 22) rotate(-30)"><path d="M-11-4.5h18l4 4.5-4 4.5h-18l-4-4.5z" fill="url(#ps-b)"/><g stroke="#d49a1a" stroke-width=".7"><path d="M-9-4.5l-3 9M-5-4.5l-3 9M-1-4.5l-3 9M3-4.5l-3 9M7-4.5l-3 9"/></g><ellipse cx="9" cy="0" rx="2" ry="4.4" fill="#c8861a" transform="rotate(-25 9 0)"/><ellipse cx="9" cy="0" rx="1.2" ry="3" fill="#8a5a10" transform="rotate(-25 9 0)"/></g><g transform="translate(42 24) rotate(20)"><path d="M-11-4.5h18l4 4.5-4 4.5h-18l-4-4.5z" fill="url(#ps-b)"/><g stroke="#d49a1a" stroke-width=".7"><path d="M-9-4.5l-3 9M-5-4.5l-3 9M-1-4.5l-3 9M3-4.5l-3 9M7-4.5l-3 9"/></g><ellipse cx="9" cy="0" rx="2" ry="4.4" fill="#c8861a" transform="rotate(-25 9 0)"/><ellipse cx="9" cy="0" rx="1.2" ry="3" fill="#8a5a10" transform="rotate(-25 9 0)"/></g><g transform="translate(30 34) rotate(-5)"><path d="M-11-4.5h18l4 4.5-4 4.5h-18l-4-4.5z" fill="url(#ps-b)"/><g stroke="#d49a1a" stroke-width=".7"><path d="M-9-4.5l-3 9M-5-4.5l-3 9M-1-4.5l-3 9M3-4.5l-3 9M7-4.5l-3 9"/></g><ellipse cx="9" cy="0" rx="2" ry="4.4" fill="#c8861a" transform="rotate(-25 9 0)"/><ellipse cx="9" cy="0" rx="1.2" ry="3" fill="#8a5a10" transform="rotate(-25 9 0)"/></g><g transform="translate(18 46) rotate(25)"><path d="M-11-4.5h18l4 4.5-4 4.5h-18l-4-4.5z" fill="url(#ps-b)"/><g stroke="#d49a1a" stroke-width=".7"><path d="M-9-4.5l-3 9M-5-4.5l-3 9M-1-4.5l-3 9M3-4.5l-3 9M7-4.5l-3 9"/></g><ellipse cx="9" cy="0" rx="2" ry="4.4" fill="#c8861a" transform="rotate(-25 9 0)"/><ellipse cx="9" cy="0" rx="1.2" ry="3" fill="#8a5a10" transform="rotate(-25 9 0)"/></g><g transform="translate(44 46) rotate(-35)"><path d="M-11-4.5h18l4 4.5-4 4.5h-18l-4-4.5z" fill="url(#ps-b)"/><g stroke="#d49a1a" stroke-width=".7"><path d="M-9-4.5l-3 9M-5-4.5l-3 9M-1-4.5l-3 9M3-4.5l-3 9M7-4.5l-3 9"/></g><ellipse cx="9" cy="0" rx="2" ry="4.4" fill="#c8861a" transform="rotate(-25 9 0)"/><ellipse cx="9" cy="0" rx="1.2" ry="3" fill="#8a5a10" transform="rotate(-25 9 0)"/></g><g transform="translate(31 52) rotate(10)"><path d="M-11-4.5h18l4 4.5-4 4.5h-18l-4-4.5z" fill="url(#ps-b)"/><g stroke="#d49a1a" stroke-width=".7"><path d="M-9-4.5l-3 9M-5-4.5l-3 9M-1-4.5l-3 9M3-4.5l-3 9M7-4.5l-3 9"/></g><ellipse cx="9" cy="0" rx="2" ry="4.4" fill="#c8861a" transform="rotate(-25 9 0)"/><ellipse cx="9" cy="0" rx="1.2" ry="3" fill="#8a5a10" transform="rotate(-25 9 0)"/></g>`;
A.beans=rg('bn2-a',.35,.3,.8,'0 #c86a4a','1 #6a1f14')+rg('bn2-b',.35,.3,.8,'0 #f6e6c8','1 #c8a878')+rg('bn2-c',.35,.3,.8,'0 #f2a24a','1 #b8621a')+SH(24)+
`<g fill="url(#bn2-a)"><path d="M12 40c-4-6 2-12 7-9 3 2 4 0 7 1 4 2 2 9-3 10-4 1-8 2-11-2z"/><path d="M34 46c-3-6 3-11 8-8 3 2 4 0 7 1 4 3 1 9-4 10-4 1-8 1-11-3z"/></g>
<g fill="url(#bn2-b)"><ellipse cx="30" cy="34" rx="6" ry="4" transform="rotate(-20 30 34)"/><ellipse cx="44" cy="30" rx="6" ry="4" transform="rotate(25 44 30)"/><ellipse cx="22" cy="48" rx="6" ry="4" transform="rotate(15 22 48)"/></g>
<g fill="url(#bn2-c)"><ellipse cx="20" cy="26" rx="4.4" ry="3.6"/><ellipse cx="50" cy="42" rx="4.4" ry="3.6"/><ellipse cx="36" cy="24" rx="4" ry="3.2"/><ellipse cx="33" cy="52" rx="4" ry="3.2"/></g>
<g fill="#fff" opacity=".4"><ellipse cx="16" cy="35" rx="2" ry="1"/><ellipse cx="38" cy="41" rx="2" ry="1"/><ellipse cx="28" cy="32" rx="2" ry="1"/><ellipse cx="19" cy="24.6" rx="1.4" ry=".8"/></g>`;
A.cans=lg('cn-b',0,0,1,0,'0 #e8ecf0','.45 #ffffff','.7 #c8ced6','1 #8e98a6')+SH(16)+
`<path d="M16 16h32v38q-16 5-32 0z" fill="url(#cn-b)"/><ellipse cx="32" cy="16" rx="16" ry="4" fill="#d8dde3"/><ellipse cx="32" cy="16" rx="13" ry="2.8" fill="#bfc6cf"/><path d="M22 16h20" stroke="#9aa4b0" stroke-width=".8"/>
<path d="M16 24q16 4 32 0v20q-16 4-32 0z" fill="#d8382a"/><path d="M16 24q16 4 32 0v3q-16 4-32 0z" fill="#f2c02a"/>
<circle cx="32" cy="36" r="5" fill="#f2d24a"/><circle cx="32" cy="36" r="3" fill="#e2602a"/>
<path d="M16 20q16 4 32 0M16 48q16 4 32 0" stroke="#9aa4b0" stroke-width=".8" fill="none"/>`;
A.oil=bottle('ol-b',['#c8d870','#a6b83a','#6a7a1a'],'#2f6a2a',`<path d="M21 36h22v14H21z" fill="#f6f0d8"/><g fill="#3f7a2a"><ellipse cx="29" cy="43" rx="2.4" ry="3"/><ellipse cx="34" cy="42" rx="2.4" ry="3"/></g><path d="M27 40q4-4 10-2" stroke="#3a6a1a" stroke-width="1" fill="none"/>`);
A.salt=lg('sl-b',0,0,1,0,'0 #f4f8fb','.6 #dfe7ee','1 #b6c2ce')+lg('sl-t',0,0,1,0,'0 #e8ecf0','.4 #ffffff','1 #8a96a4')+SH(15)+
`<path d="M20 26q0-4 4-4h16q4 0 4 4l2 28q-14 4-28 0z" fill="url(#sl-b)"/>
<path d="M19 38h26l1 15q-14 4-28 0z" fill="#fff" opacity=".9"/><g fill="#d8dde4"><rect x="22" y="44" width="2" height="2"/><rect x="27" y="47" width="2" height="2"/><rect x="34" y="45" width="2" height="2"/><rect x="40" y="48" width="2" height="2"/></g>
<path d="M22 22q0-12 10-12t10 12z" fill="url(#sl-t)"/><g fill="#4a5462"><circle cx="28" cy="15" r=".9"/><circle cx="32" cy="13.5" r=".9"/><circle cx="36" cy="15" r=".9"/><circle cx="30" cy="18" r=".9"/><circle cx="34" cy="18" r=".9"/></g>
<path d="M22 28v22" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/>`;
A.honey=jar('hn-b','#c8862a',['#ffd25a','#f2a414','#b8680a'],`<path d="M18 32h28v14H18z" fill="#fff6e0"/><path d="M28 36l4-2 4 2v4l-4 2-4-2z" fill="#f2a414" stroke="#b8680a" stroke-width=".7"/>`)+
`<path d="M44 6l-6 14" stroke="#a86a2a" stroke-width="2" stroke-linecap="round"/><path d="M36 22q-2-4 4-4" stroke="#f2a414" stroke-width="3" fill="none" stroke-linecap="round"/>`;
A.flour=bag('fl-b','#fbfaf6','#d8d2c4',`<path d="M16 28h34l.6 14h-35z" fill="#e8c46a"/><path d="M26 30l2 10M32 29v12M38 30l-2 10" stroke="#a8782a" stroke-width="1.4" stroke-linecap="round"/><g fill="#c8962a"><ellipse cx="27" cy="31" rx="1" ry="1.8" transform="rotate(-20 27 31)"/><ellipse cx="32" cy="30" rx="1" ry="1.8"/><ellipse cx="37" cy="31" rx="1" ry="1.8" transform="rotate(20 37 31)"/></g>`)+
``;
A.tahini=jar('th-b','#7a5a3a',['#f2dcb2','#d8b47a','#a8783a'],`<path d="M18 32h28v14H18z" fill="#fff"/><path d="M22 37q5-4 10 0t10 0" stroke="#a8783a" stroke-width="1.6" fill="none"/><g fill="#c8a06a"><circle cx="26" cy="42" r=".8"/><circle cx="30" cy="43" r=".8"/><circle cx="34" cy="42" r=".8"/><circle cx="38" cy="43" r=".8"/></g>`);
A.nuts=rg('nt-b',.38,.35,.8,'0 #e8c488','.6 #c8964a','1 #8a5a1c')+SH(24)+
`<g fill="url(#nt-b)"><circle cx="20" cy="40" r="12"/><circle cx="43" cy="42" r="11"/><circle cx="32" cy="24" r="11"/></g>
<g stroke="#7a4a14" stroke-width="1.1" fill="none" opacity=".75"><path d="M20 28q-3 12 0 24M14 33q4 4 1 9M26 33q-4 4-1 9M14 44q3-2 6 1M26 46q-3-2-5 1"/><path d="M43 31q-3 11 0 22M37 36q4 4 1 9M49 36q-4 4-1 9"/><path d="M32 13q-3 11 0 22M26 18q4 4 1 9M38 18q-4 4-1 9"/></g>
<g fill="#fff" opacity=".35"><ellipse cx="14" cy="34" rx="2" ry="3"/><ellipse cx="38" cy="36" rx="2" ry="3"/><ellipse cx="27" cy="18" rx="2" ry="3"/></g>`;
A.coffee=rg('cf2-b',.38,.3,.8,'0 #9a6a42','.6 #5a3418','1 #2a140a')+SH(22)+
`<g fill="url(#cf2-b)"><ellipse cx="20" cy="40" rx="9" ry="12" transform="rotate(-30 20 40)"/><ellipse cx="42" cy="42" rx="9" ry="12" transform="rotate(25 42 42)"/><ellipse cx="32" cy="22" rx="9" ry="12" transform="rotate(70 32 22)"/></g>
<g stroke="#1f0e06" stroke-width="1.6" fill="none" stroke-linecap="round"><path d="M14 32q8 6 12 16"/><path d="M47 33q-7 7-10 18"/><path d="M22 20q10 0 20 4"/></g>
<g fill="#fff" opacity=".3"><ellipse cx="15" cy="38" rx="1.6" ry="3" transform="rotate(-30 15 38)"/><ellipse cx="38" cy="38" rx="1.6" ry="3" transform="rotate(25 38 38)"/><ellipse cx="30" cy="17" rx="3" ry="1.4"/></g>`;
A.tea=SH(22)+`<path d="M38 6q-8 2-10 14" stroke="#e8e4da" stroke-width="1" fill="none"/><rect x="40" y="2" width="10" height="8" rx="1" fill="#e23a3a"/><path d="M42 5h6M42 7h4" stroke="#fff" stroke-width=".8"/>
<path d="M18 22h22l3 4v24q0 4-4 4H19q-4 0-4-4V26z" fill="#efe6d2"/><path d="M18 22h22l3 4H15z" fill="#e2d8c2"/>
<path d="M18 30h22v18H18z" fill="#c9a06a"/><path d="M18 30h22v18H18z" fill="#7a4a1c" opacity=".55"/><g fill="#3a2410" opacity=".5"><circle cx="22" cy="35" r=".8"/><circle cx="28" cy="40" r=".8"/><circle cx="34" cy="34" r=".8"/><circle cx="36" cy="44" r=".8"/><circle cx="24" cy="44" r=".8"/></g>
<path d="M28 22V18" stroke="#e8e4da" stroke-width="1"/><path d="M17 24v26" stroke="#fff" stroke-width="1.6" opacity=".6"/>`;
A.water=lg('wt-b',0,0,1,0,'0 #dff2ff','.5 #b4e0fa','1 #6ab0e0')+SH(13)+
`<path d="M28 6h8v6q0 2 3 4 5 3 5 9v4q-2 2 0 4v6q-2 2 0 4v10q0 4-4 4H24q-4 0-4-4V47q2-2 0-4v-6q2-2 0-4v-4q0-6 5-9 3-2 3-4z" fill="url(#wt-b)"/>
<path d="M20 37h24v10H20z" fill="#2f8ad1"/><path d="M24 42h16" stroke="#fff" stroke-width="1.4"/><rect x="27" y="2" width="10" height="6" rx="1.5" fill="#1f6ab8"/>
<path d="M24 24v32" stroke="#fff" stroke-width="2" opacity=".7" stroke-linecap="round"/><path d="M20 30h24" stroke="#fff" stroke-width=".8" opacity=".6"/>`;
A.soda=bottle('sd-b',['#ffb35a','#f2801a','#b8520a'],'#2f8a3a',`<path d="M20 34h24v12H20z" fill="#2f9a4a"/><g fill="#fff"><circle cx="26" cy="40" r="1.6"/><circle cx="31" cy="38" r="1.1"/><circle cx="35" cy="42" r="1.4"/><circle cx="39" cy="38.5" r="1"/></g>`)+`<g fill="#fff" opacity=".7"><circle cx="30" cy="52" r=".9"/><circle cx="35" cy="49" r=".7"/><circle cx="27" cy="27" r=".7"/><circle cx="37" cy="29" r=".8"/></g>`;
A.juice=lg('ju-c',0,0,1,0,'0 #ffffff','.65 #eef0f2','1 #c8cdd4')+SH(18)+
`<path d="M18 22l7-9h16l-7 9z" fill="#ffb02a"/><path d="M34 22l7-9 5 9z" fill="#e88a0a"/><path d="M24 13h18v-3H24z" fill="#f2a01a"/><rect x="36" y="6" width="4" height="7" rx="1" fill="#2f8a2a"/>
<path d="M18 22h16v36H18z" fill="url(#ju-c)"/><path d="M34 22h12v34l-12 2z" fill="#d8dde3"/>
<circle cx="26" cy="40" r="7" fill="#f6921a"/><circle cx="26" cy="40" r="5.4" fill="#ffc04a"/><g stroke="#f6921a" stroke-width=".8"><path d="M26 35v10M21 40h10M22.4 36.4l7.2 7.2M29.6 36.4l-7.2 7.2"/></g>
<path d="M34 30h12v18l-12 1z" fill="#f6921a"/><path d="M20 24v30" stroke="#fff" stroke-width="1.6"/>`;
A.wine=lg('wn-b',0,0,1,0,'0 #6a1a2a','.5 #3a0a14','1 #1a0408')+lg('wn-g',0,0,1,0,'0 #fff .5','1 #dfe6ee .3')+SH(22)+
`<path d="M18 6h6v10q0 3 3 6t3 10v24q0 3-3 3H15q-3 0-3-3V32q0-7 3-10t3-6z" fill="url(#wn-b)"/><rect x="17.5" y="3" width="7" height="6" rx="1" fill="#8a1a2a"/>
<path d="M12 34h18v14H12z" fill="#f6efdc"/><path d="M15 39h12M16 43h10" stroke="#8a1a2a" stroke-width="1.2"/><path d="M15 26v28" stroke="#fff" stroke-width="1.6" opacity=".3"/>
<path d="M38 22h18q1 14-9 16-10-2-9-16z" fill="url(#wn-g)" stroke="#c8d0da" stroke-width=".8"/><path d="M39 29h16q-1 8-8 9-7-1-8-9z" fill="#9a1a2e"/>
<path d="M47 38v16M41 57q6-3 12 0" stroke="#c8d0da" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
/* wine types: each bottle and glass looks like the real thing on the shelf */
const BORDO='M17 4h6v12q0 2 2 3l3 2q2 2 2 5v30q0 3-3 3H13q-3 0-3-3V26q0-3 2-5l3-2q2-1 2-3z';
const FLUTE='M17.5 3h5v14q0 4 3 8t3 10v20q0 3-3 3h-11q-3 0-3-3V35q0-6 3-10t3-8z';
const wglass=(id,c1,c2)=>lg(id+'-gl',0,0,1,0,'0 #fff .55','1 #dfe6ee .3')+lg(id+'-wl',0,0,0,1,'0 '+c1,'1 '+c2)+
`<path d="M38 22h18q1 14-9 16-10-2-9-16z" fill="url(#${id}-gl)" stroke="#c8d0da" stroke-width=".8"/><path d="M39 29h16q-1 8-8 9-7-1-8-9z" fill="url(#${id}-wl)"/><ellipse cx="47" cy="29" rx="8" ry="1.2" fill="#fff" opacity=".35"/>
<path d="M47 38v16M41 57q6-3 12 0" stroke="#c8d0da" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="M41 24q-1 6 1 10" stroke="#fff" stroke-width="1.2" fill="none" opacity=".8"/>`;
A.rwine=lg('rw-b',0,0,1,0,'0 #2f4a2a','.45 #14261a','1 #060d08')+SH(22)+
`<path d="${BORDO}" fill="url(#rw-b)"/><path d="M16.5 3h7v10h-7z" fill="#7a0f22"/><path d="M16.5 11h7" stroke="#c8a24a" stroke-width=".8"/>
<path d="M10 34h20v16H10z" fill="#f4ecd8"/><path d="M13 37h14" stroke="#7a0f22" stroke-width="1.4"/><path d="M15 41h10M16 44h8" stroke="#3a2a1a" stroke-width=".8"/><circle cx="20" cy="47.3" r="1.3" fill="#c8a24a"/>
<path d="M13 26v28" stroke="#fff" stroke-width="1.6" opacity=".25" stroke-linecap="round"/>`+wglass('rw','#a0182e','#5a0614');
A.wwine=lg('ww-b',0,0,1,0,'0 #eef2c2','.45 #d2d888','1 #96a24a')+SH(22)+
`<path d="${FLUTE}" fill="url(#ww-b)" opacity=".95"/><path d="M11 30h18v25q0 3-3 3H14q-3 0-3-3z" fill="#e8d25a" opacity=".55"/><path d="M17 2.5h6v9h-6z" fill="#d8c27a"/>
<path d="M11 38h18v12H11z" fill="#fffdf4"/><path d="M14 41h12" stroke="#4a7a2a" stroke-width="1.3"/><path d="M15 44.5h10M16.5 47h7" stroke="#6a6a5a" stroke-width=".8"/>
<path d="M14 27v28" stroke="#fff" stroke-width="1.8" opacity=".55" stroke-linecap="round"/>`+wglass('ww','#f6e89a','#e0c24a');
A.rose=lg('ro-b',0,0,1,0,'0 #ffd2da','.45 #f29aaa','1 #c2566e')+SH(22)+
`<path d="${FLUTE}" fill="url(#ro-b)"/><path d="M17 2.5h6v9h-6z" fill="#f4f0ee"/><path d="M17 9.5h6" stroke="#e8a0b0" stroke-width=".8"/>
<path d="M11 38h18v12H11z" fill="#fff"/><path d="M14 41h12" stroke="#c2566e" stroke-width="1.3"/><path d="M15 44.5h10M16.5 47h7" stroke="#8a6a70" stroke-width=".8"/>
<path d="M14 27v28" stroke="#fff" stroke-width="1.8" opacity=".6" stroke-linecap="round"/>`+wglass('ro','#f8a8b6','#e0708a');
A.moscato=lg('mo-b',0,0,1,0,'0 #7aa8ff','.45 #2f62d8','1 #12338a')+SH(22)+
`<path d="${FLUTE}" fill="url(#mo-b)"/><path d="M17 2.5h6v9h-6z" fill="#c0c8d8"/><path d="M17 9.5h6" stroke="#8a96aa" stroke-width=".8"/>
<path d="M11 37h18v13H11z" fill="#eaf0ff"/><path d="M14 40.5h12" stroke="#2f62d8" stroke-width="1.4"/><path d="M15 44h10M16.5 46.6h7" stroke="#5a6a8a" stroke-width=".8"/><path d="M20 30l.8 1.6 1.8.3-1.3 1.2.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.2 1.8-.3z" fill="#fff" opacity=".8"/>
<path d="M14 27v28" stroke="#fff" stroke-width="1.8" opacity=".4" stroke-linecap="round"/>`+wglass('mo','#fbefb0','#eed36a')+
`<g fill="#fff" opacity=".9"><circle cx="45" cy="34" r=".7"/><circle cx="48" cy="32" r=".6"/><circle cx="50" cy="35" r=".5"/></g>`;
A.kiddush=lg('kd-b',0,0,1,0,'0 #7a1a3a','.45 #4a0620','1 #22020e')+lg('kd-c',0,0,1,0,'0 #8a96a4','.35 #f4f6f8','.6 #c8d0da','1 #7a8694')+SH(24)+
`<path d="M16 6h8v10q0 3 4 5 5 3 5 9v25q0 3-3 3H10q-3 0-3-3V30q0-6 5-9 4-2 4-5z" fill="url(#kd-b)"/><path d="M15.5 3h9v9h-9z" fill="#c8a24a"/><path d="M15.5 7h9" stroke="#8a6a1a" stroke-width=".8"/>
<path d="M7 35h26v15H7z" fill="#e8c86a"/><path d="M7 35h26M7 50h26" stroke="#8a6a1a" stroke-width=".8"/><path d="M11 40h18" stroke="#6a0a24" stroke-width="1.6"/><path d="M13 44h14M15 47h10" stroke="#6a0a24" stroke-width=".8"/>
<path d="M10 28v26" stroke="#fff" stroke-width="1.6" opacity=".25" stroke-linecap="round"/>
<path d="M38 26h18l-1.5 9q-1.5 6-7.5 7-6-1-7.5-7z" fill="url(#kd-c)"/><ellipse cx="47" cy="26" rx="9" ry="1.8" fill="#6a0a24"/><path d="M38 29h18" stroke="#7a8694" stroke-width=".7"/>
<path d="M46 42h2v8h-2z" fill="url(#kd-c)"/><path d="M40 57q0-5 7-6 7 1 7 6z" fill="url(#kd-c)"/>`;
A.sparkle=lg('spk-b',0,0,1,0,'0 #4a6a2a','.45 #23381a','1 #0d1608')+lg('spk-f',0,0,1,0,'0 #a8822a','.4 #f2d67a','1 #a8822a')+lg('spk-l',0,0,0,1,'0 #fbeaa0','1 #e8c24a')+SH(22)+
`<path d="M17 4h6v12q0 3 3 5 4 3 4 8v27q0 3-3 3H13q-3 0-3-3V29q0-5 4-8 3-2 3-5z" fill="url(#spk-b)"/><path d="M16 2h8l1 20H15z" fill="url(#spk-f)"/><path d="M15.4 14h9.2" stroke="#8a6a1a" stroke-width=".8"/>
<path d="M10 36h20v14H10z" fill="#f8f2e2"/><path d="M13 40h14" stroke="#b8922a" stroke-width="1.4"/><path d="M15 43.5h10M16.5 46.2h7" stroke="#3a3a2a" stroke-width=".8"/>
<path d="M13 28v26" stroke="#fff" stroke-width="1.6" opacity=".25" stroke-linecap="round"/>
<path d="M43 14h10q1 17-5 20-6-3-5-20z" fill="#eef3f8" stroke="#c8d0da" stroke-width=".8" opacity=".9"/><path d="M43.4 19h9.2q0 12-4.6 14.6-4.6-2.6-4.6-14.6z" fill="url(#spk-l)"/>
<g fill="#fff"><circle cx="47" cy="30" r=".7"/><circle cx="49.5" cy="26" r=".6"/><circle cx="46.5" cy="23" r=".5"/><circle cx="50" cy="21" r=".6"/><circle cx="48" cy="17" r=".5"/></g>
<path d="M48 34v18M43 56q5-3 10 0" stroke="#c8d0da" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
A.beer=lg('br2-b',0,0,1,0,'0 #8a5a1a','.5 #5a3408','1 #2a1604')+lg('br2-g',0,0,1,0,'0 #ffd25a','1 #e8920a')+SH(22)+
`<path d="M17 6h6v10q0 3 3 6t3 10v24q0 3-3 3H14q-3 0-3-3V32q0-7 3-10t3-6z" fill="url(#br2-b)"/><rect x="16.5" y="3" width="7" height="5" rx="1" fill="#d8b42a"/><path d="M11 34h18v12H11z" fill="#f2e2b0"/><path d="M14 40h12" stroke="#8a1a1a" stroke-width="1.6"/>
<path d="M35 24h18l-2 32q-7 2-14 0z" fill="url(#br2-g)"/><path d="M33 22q2-6 8-4 3-4 7-1 5-2 7 3 1 4-2 6H35q-3-1-2-4z" fill="#fffaf0"/>
<path d="M53 30h4q3 0 3 3v10q0 3-3 3h-5" stroke="#e8c86a" stroke-width="2.4" fill="none"/><g fill="#fff" opacity=".6"><circle cx="40" cy="40" r=".8"/><circle cx="44" cy="46" r=".7"/><circle cx="42" cy="33" r=".7"/><circle cx="47" cy="38" r=".7"/></g>`;
A.choc=lg('chc-w',0,0,0,1,'0 #e23a4a','1 #9a1424')+SH(24)+
`<g transform="rotate(-20 32 34)"><path d="M8 18h40v36H8z" fill="#5a2c12"/><g fill="#6e3a1a" stroke="#3a1a08" stroke-width=".8"><rect x="10" y="20" width="11" height="10" rx="1"/><rect x="22.5" y="20" width="11" height="10" rx="1"/><rect x="35" y="20" width="11" height="10" rx="1"/><rect x="10" y="31.5" width="11" height="10" rx="1"/><rect x="22.5" y="31.5" width="11" height="10" rx="1"/><rect x="35" y="31.5" width="11" height="10" rx="1"/></g>
<path d="M6 40h44v18H6z" fill="url(#chc-w)"/><path d="M6 40l4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2 4-2 4 2v1H6z" fill="#f2c2c8"/><path d="M12 50h22" stroke="#fff" stroke-width="2"/><path d="M12 54h14" stroke="#fff" stroke-width="1" opacity=".7"/></g>`;
A.chips=lg('cp-b',0,0,1,0,'0 #ffd24a','.6 #f6a81a','1 #c8780a')+rg('cp-c',.4,.4,.7,'0 #ffe8a0','1 #e8b03a')+SH(20)+
`<path d="M14 10q18 3 36 0l-2 8 2 32-2 8q-16-3-32 0l-2-8 2-32z" fill="url(#cp-b)"/><path d="M14 10q18 3 36 0M14 58q18-3 36 0" stroke="#c8780a" stroke-width="1.6" fill="none" stroke-dasharray="2 1.4"/>
<ellipse cx="32" cy="38" rx="10" ry="8" fill="url(#cp-c)" transform="rotate(-15 32 38)"/><ellipse cx="36" cy="34" rx="7" ry="5" fill="#f6cc5a" transform="rotate(20 36 34)"/>
<path d="M20 22h24" stroke="#d8202a" stroke-width="4" stroke-linecap="round"/><path d="M18 14v38" stroke="#fff" stroke-width="2" opacity=".4" stroke-linecap="round"/>`;
A.popcorn=SH(17)+`<g fill="#fffaf0" stroke="#e8d8b0" stroke-width=".8"><circle cx="20" cy="22" r="6"/><circle cx="30" cy="16" r="6.5"/><circle cx="41" cy="19" r="6"/><circle cx="46" cy="27" r="5"/><circle cx="17" cy="29" r="5"/><circle cx="26" cy="25" r="5.5"/><circle cx="36" cy="25" r="5.5"/></g>
<g fill="#f6d46a" opacity=".8"><circle cx="22" cy="20" r="1.6"/><circle cx="32" cy="14" r="1.6"/><circle cx="40" cy="22" r="1.4"/><circle cx="27" cy="27" r="1.3"/></g>
<path d="M14 28h36l-5 30H19z" fill="#fff"/><path d="M14 28h6l3 30h-4zM26 28h6v30h-5zM38 28h6l-3 30h-4z" fill="#e2283a"/><path d="M14 28h36" stroke="#c81a2a" stroke-width="1.4"/>`;
A.cookies=rg('ck2-b',.4,.35,.8,'0 #f2c27a','.6 #d8964a','1 #a8641e')+SH(24)+
`<circle cx="24" cy="38" r="16" fill="url(#ck2-b)"/><circle cx="42" cy="30" r="15" fill="url(#ck2-b)"/>
<g fill="#4a2410"><circle cx="17" cy="34" r="2"/><circle cx="25" cy="42" r="2.2"/><circle cx="20" cy="45" r="1.6"/><circle cx="30" cy="36" r="1.6"/><circle cx="36" cy="26" r="2"/><circle cx="44" cy="24" r="1.6"/><circle cx="48" cy="33" r="2.2"/><circle cx="40" cy="36" r="1.6"/><circle cx="50" cy="26" r="1.4"/></g>
<ellipse cx="36" cy="20" rx="5" ry="2" transform="rotate(-25 36 20)" fill="#fff" opacity=".3"/>`;
A.candy=lg('cy-a',0,0,1,1,'0 #ff7aa8','1 #c81a5a')+lg('cy-b',0,0,1,1,'0 #7ad8ff','1 #1a7ac8')+SH(24)+
`<g transform="rotate(-25 22 30)"><path d="M10 30l-8-7v14zM34 30l8-7v14z" fill="#ff9ac0"/><ellipse cx="22" cy="30" rx="12" ry="9" fill="url(#cy-a)"/><path d="M14 26q8-4 16 0" stroke="#fff" stroke-width="2" opacity=".6" fill="none" stroke-linecap="round"/></g>
<g transform="rotate(20 42 44)"><path d="M30 44l-8-7v14zM54 44l8-7v14z" fill="#9ae2ff"/><ellipse cx="42" cy="44" rx="12" ry="9" fill="url(#cy-b)"/><path d="M34 40q8-4 16 0" stroke="#fff" stroke-width="2" opacity=".6" fill="none" stroke-linecap="round"/></g>`;
A.icecream=lg('ic-c',0,0,1,0,'0 #e8b46a','1 #b8782a')+SH(10,62)+
`<path d="M20 34h24L32 62z" fill="url(#ic-c)"/><g stroke="#8a5418" stroke-width=".9" opacity=".7"><path d="M22 38l16 16M28 36l12 12M22 42l10 10M42 38L26 54M36 36L24 48M42 42L32 52"/></g>
<circle cx="25" cy="30" r="9" fill="#f6e6c8"/><circle cx="39" cy="30" r="9" fill="#ff9ab8"/><circle cx="32" cy="19" r="9.5" fill="#7a4424"/>
<path d="M16 32q4 4 8 2 3 3 7 1 4 3 8 0 4 3 9-1" stroke="#fff" stroke-width="1" fill="none" opacity=".5"/><ellipse cx="28" cy="15" rx="3" ry="1.6" fill="#fff" opacity=".3"/><circle cx="34" cy="10" r="2.4" fill="#d8202a"/>`;
A.pizza=lg('pz2-b',0,0,1,1,'0 #4a8ad1','1 #1f4f9a')+SH(24)+
`<path d="M6 16h52v40H6z" fill="url(#pz2-b)"/><path d="M6 16h52v6H6z" fill="#e2283a"/><g fill="#9ad0ff" opacity=".7"><path d="M10 26l2-2 2 2-2 2zM50 50l2-2 2 2-2 2z"/></g>
<circle cx="32" cy="40" r="13" fill="#e8b45a"/><circle cx="32" cy="40" r="11" fill="#e2482a"/><g fill="#ffe8a0"><circle cx="28" cy="36" r="2.6"/><circle cx="36" cy="38" r="2.4"/><circle cx="30" cy="45" r="2.4"/></g><g fill="#a01a1a"><circle cx="35" cy="44" r="1.8"/><circle cx="27" cy="41" r="1.6"/><circle cx="37" cy="34" r="1.4"/></g><g fill="#3f8a2a"><ellipse cx="33" cy="41" rx="1.4" ry=".8"/><ellipse cx="29" cy="38.5" rx="1.4" ry=".8"/></g>
<path d="M14 19h20" stroke="#fff" stroke-width="1.6"/><g fill="#fff" opacity=".9"><path d="M48 26l1.2 2.6 2.8.4-2 2 .4 2.8-2.4-1.4-2.4 1.4.4-2.8-2-2 2.8-.4z"/></g>`;
A.fvegs=lg('fv-b',0,0,1,1,'0 #7ad0f2','1 #2a8ac8')+SH(20)+
`<path d="M12 8h40l2 6-2 38 2 6H10l2-6-2-38z" fill="url(#fv-b)"/><path d="M10 14h44M10 52h44" stroke="#1a6aa8" stroke-width="1.2"/>
<g><circle cx="24" cy="32" r="5" fill="#f47c14"/><circle cx="38" cy="30" r="5" fill="#5fae3c"/><circle cx="31" cy="40" r="5" fill="#f8c52a"/><circle cx="22" cy="42" r="3.6" fill="#6fbf34"/><circle cx="41" cy="41" r="3.6" fill="#f47c14"/><circle cx="31" cy="27" r="3.4" fill="#6fbf34"/></g>
<g fill="#fff" opacity=".9"><path d="M17 20l.9 2 2.1.3-1.5 1.5.3 2.1-1.8-1-1.8 1 .3-2.1-1.5-1.5 2.1-.3zM46 46l.9 2 2.1.3-1.5 1.5.3 2.1-1.8-1-1.8 1 .3-2.1-1.5-1.5 2.1-.3z"/></g><path d="M14 16v34" stroke="#fff" stroke-width="2" opacity=".4"/>`;
A.fries=lg('fr-b',0,0,1,0,'0 #ffd84a','1 #f2a81a')+lg('fr-p',0,0,1,1,'0 #7ad0f2','1 #2a8ac8')+SH(20)+
`<g fill="url(#fr-b)" stroke="#d8941a" stroke-width=".6"><rect x="18" y="10" width="5" height="26" rx="1" transform="rotate(-12 20 23)"/><rect x="25" y="6" width="5" height="28" rx="1" transform="rotate(-4 27 20)"/><rect x="32" y="7" width="5" height="28" rx="1" transform="rotate(5 34 20)"/><rect x="39" y="10" width="5" height="26" rx="1" transform="rotate(13 41 23)"/><rect x="29" y="12" width="5" height="24" rx="1"/></g>
<path d="M12 28h40l-4 30H16z" fill="url(#fr-p)"/><path d="M12 28h40" stroke="#1a6aa8" stroke-width="1.4"/>
<g fill="#fff" opacity=".9"><path d="M32 38l1.2 2.6 2.8.4-2 2 .4 2.8-2.4-1.4-2.4 1.4.4-2.8-2-2 2.8-.4z"/></g><path d="M16 31l2 24" stroke="#fff" stroke-width="1.8" opacity=".4"/>`;
/* ---------- baby, home ---------- */
const can=(p,c1,c2,lid)=>lg(p,0,0,1,0,'0 '+c1,'.5 #ffffff','1 '+c2)+SH(17)+
`<path d="M15 18h34v36q-17 5-34 0z" fill="url(#${p})"/><ellipse cx="32" cy="18" rx="17" ry="4.5" fill="${lid}"/><ellipse cx="32" cy="17" rx="14" ry="3" fill="#fff" opacity=".35"/>
<path d="M15 26q17 4 34 0v18q-17 4-34 0z" fill="#fff"/><path d="M15 54q17 5 34 0" stroke="${lid}" stroke-width="2" fill="none"/>
<path d="M27 38q0-6 5-6t5 6v4h-10z" fill="#f6f2ea" stroke="${c2}" stroke-width="1"/><rect x="29" y="28" width="6" height="4" rx="1" fill="${lid}"/>
<path d="M20 31q3 3 0 6" stroke="${c2}" stroke-width="1.2" fill="none"/><path d="M44 31q-3 3 0 6" stroke="${c2}" stroke-width="1.2" fill="none"/>`;
A.materna=can('mt-b','#bfe0f6','#3a8ad1','#2a6ab8');
A.similac=can('sm-b','#f6d6e6','#b84a8a','#8a2a6a');
A.formula=lg('fm-b',0,0,1,0,'0 #ffffff','.6 #f6f2ea','1 #d8d2c4')+SH(12)+
`<path d="M25 4q7-3 14 0v8H25z" fill="#f6c2a8"/><path d="M26 4q6-2 12 0" stroke="#fff" stroke-width="1" opacity=".6"/>
<rect x="21" y="12" width="22" height="6" rx="2" fill="#7ac0f2"/><path d="M21 14h22" stroke="#4a9ad8" stroke-width="1"/>
<path d="M22 18h20v36q0 5-5 5H27q-5 0-5-5z" fill="url(#fm-b)" stroke="#d8d2c4" stroke-width=".6"/><path d="M22.5 30h19v24q0 4.5-4.5 4.5H27q-4.5 0-4.5-4.5z" fill="#fbf4e4"/>
<g stroke="#9aa4b0" stroke-width="1"><path d="M36 24h6M38 30h4M36 36h6M38 42h4M36 48h6"/></g><path d="M25 21v32" stroke="#fff" stroke-width="2" opacity=".9" stroke-linecap="round"/>`;
A.diapers=lg('dp-b',0,0,1,0,'0 #ffffff','.6 #f4f7fa','1 #d2dae4')+lg('dp-w',0,0,0,1,'0 #e8f4fc','1 #c2def4')+SH(20,59)+
`<path d="M8 14h48v9q-1 13-10 22-5 7-14 9-9-2-14-9-9-9-10-22z" fill="url(#dp-b)" stroke="#c8d2de" stroke-width=".8"/>
<path d="M8 14h48v7H8z" fill="url(#dp-w)"/><path d="M8 16.5h48M8 19h48" stroke="#a8c8e8" stroke-width=".6" opacity=".8"/>
<path d="M4 15h7v10H4q-1.5 0-1.5-1.5v-7Q2.5 15 4 15zM60 15h-7v10h7q1.5 0 1.5-1.5v-7Q61.5 15 60 15z" fill="#5aa8e8"/><path d="M5 18h4M5 21h4M55 18h4M55 21h4" stroke="#fff" stroke-width=".8" opacity=".7"/>
<path d="M10 24q2 12 9 19M54 24q-2 12-9 19" stroke="#9ec8ec" stroke-width="2.2" fill="none" stroke-linecap="round" stroke-dasharray="1.6 1.4"/>
<path d="M22 26h20v12q-10 5-20 0z" fill="#fff6d0" opacity=".9"/><circle cx="29" cy="31" r="2.6" fill="#ffd24a"/><circle cx="35.5" cy="33" r="1.8" fill="#f6a0c8"/><path d="M27 29.6l.8-1.6M30.4 29.6l.6-1.6" stroke="#e8a80a" stroke-width=".8"/>
<path d="M14 26q3 12 10 18" stroke="#fff" stroke-width="2" opacity=".9" fill="none" stroke-linecap="round"/>`;
A.wipes=lg('wp-b',0,0,1,0,'0 #e6f7ee','1 #a6dcc0')+SH(25)+
`<path d="M6 30q0-8 8-8h36q8 0 8 8v18q0 6-6 6H12q-6 0-6-6z" fill="url(#wp-b)"/>
<rect x="18" y="20" width="28" height="12" rx="6" fill="#5ab88a"/><rect x="21" y="22.5" width="22" height="7" rx="3.5" fill="#3a9a6a"/>
<path d="M24 26q8-14 16-8-2 4-4 4" fill="#fff" stroke="#d8e8e0" stroke-width=".8"/>
<path d="M12 42q10-6 20 0t20 0" stroke="#fff" stroke-width="1.6" fill="none" opacity=".8"/><path d="M10 34h44" stroke="#fff" stroke-width="1.6" opacity=".5"/>`;
A.cereal=lg('ce-b',0,0,1,0,'0 #fff3d6','1 #e8c88a')+SH(18)+
`<path d="M16 12h32v44H16z" fill="url(#ce-b)"/><path d="M16 12l4-4h32l-4 4z" fill="#f6e2b2"/><path d="M48 12l4-4v44l-4 4z" fill="#c8a462"/>
<path d="M20 30h24q-1 12-12 12t-12-12z" fill="#7ac0f2"/><path d="M21 30c2-3 7-5 11-5s9 2 11 5z" fill="#f6e6c0"/><g fill="#e8c27a"><circle cx="27" cy="28" r="1"/><circle cx="32" cy="27" r="1"/><circle cx="37" cy="28" r="1"/></g>
<path d="M36 22l10-8" stroke="#c8cdd4" stroke-width="2" stroke-linecap="round"/><path d="M22 48h20" stroke="#d96c9a" stroke-width="2.4"/><path d="M19 14v40" stroke="#fff" stroke-width="2" opacity=".5"/>`;
A.puree=jar('pu-b','#7ac0f2',['#ffc07a','#f29a3a','#c8661a'],`<path d="M18 32h28v14H18z" fill="#fff"/><circle cx="28" cy="39" r="3.4" fill="#f47c14"/><circle cx="35" cy="39" r="3.2" fill="#e23a3a"/><path d="M28 35.6l1-2M35 35.8l1-2" stroke="#3f8a2a" stroke-width="1"/>`);
A.rash=lg('rs-b',0,0,0,1,'0 #ffffff','.6 #eef2f6','1 #c8d0da')+SH(24)+
`<g transform="rotate(-20 32 34)"><path d="M10 28h36l8-3v18l-8-3H10q-2 0-2-2V30q0-2 2-2z" fill="url(#rs-b)"/><path d="M8 30h-2v8h2z" fill="#c8d0da"/>
<rect x="54" y="27" width="6" height="14" rx="1.5" fill="#d96c9a"/><path d="M14 31h26v6H14z" fill="#f6c2d6"/><path d="M18 34h18" stroke="#d96c9a" stroke-width="1.4"/><path d="M12 30h34" stroke="#fff" stroke-width="1.2"/></g>`;
A.bshampoo=bottle('bs-b',['#fff2b0','#ffd84a','#e8aa1a'],'#f29ac0',`<path d="M21 34h22v14H21z" fill="#fff"/><path d="M28 41q0-3 4-3t4 3-4 4-4-4z" fill="#f6c2d6"/><circle cx="30.5" cy="40.5" r=".6" fill="#3a2a1a"/><circle cx="33.5" cy="40.5" r=".6" fill="#3a2a1a"/>`);
A.pacifier=lg('pf-s',0,0,1,1,'0 #bfe2ff','1 #5aa2e8')+rg('pf-n',.4,.35,.8,'0 #fff6e0','1 #e8c88a')+SH(18)+
`<circle cx="32" cy="18" r="9" fill="none" stroke="#7ac0f2" stroke-width="4"/>
<path d="M12 34q0-10 20-10t20 10-20 12-20-12z" fill="url(#pf-s)"/><path d="M16 32q6-6 16-6" stroke="#fff" stroke-width="2" opacity=".6" fill="none" stroke-linecap="round"/>
<circle cx="32" cy="34" r="5" fill="#fff" opacity=".85"/><path d="M26 44q6 2 12 0l-1 6q-5 6-10 0z" fill="url(#pf-n)"/><ellipse cx="32" cy="55" rx="6" ry="4" fill="url(#pf-n)"/>`;
A.tp=lg('tp-b',0,0,1,0,'0 #e8ecf0','.35 #ffffff','1 #c4ccd6')+SH(22)+
`<path d="M12 20h28v34H12z" fill="url(#tp-b)"/><ellipse cx="26" cy="54" rx="14" ry="4" fill="#dfe4ea"/><ellipse cx="26" cy="20" rx="14" ry="4" fill="#f4f6f8"/><ellipse cx="26" cy="20" rx="5" ry="1.6" fill="#c8a878"/><ellipse cx="26" cy="20" rx="3" ry="1" fill="#8a6a3a"/>
<path d="M40 30h10q2 0 2 2v26q-6 2-12-2z" fill="#f8f9fb" stroke="#d8dde3" stroke-width=".6"/><g stroke="#d8dde3" stroke-width=".8" stroke-dasharray="1.4 1.4"><path d="M40 40h12M40 50h12"/></g>
<g fill="#e8ecf0"><circle cx="17" cy="32" r=".8"/><circle cx="21" cy="38" r=".8"/><circle cx="17" cy="44" r=".8"/><circle cx="33" cy="32" r=".8"/><circle cx="29" cy="40" r=".8"/></g>`;
A.sponge=lg('sg-y',0,0,0,1,'0 #ffe87a','1 #f2c21a')+SH(24)+
`<path d="M6 30l8-8h44l-8 8z" fill="#3a9a4a"/><path d="M6 30h44v6H6z" fill="#2f7a3a"/><path d="M50 30l8-8v6l-8 8z" fill="#245e2c"/>
<path d="M6 36h44v14H6z" fill="url(#sg-y)"/><path d="M50 36l8-8v14l-8 8z" fill="#d8a412"/>
<g fill="#e2a80a" opacity=".7"><circle cx="12" cy="41" r="1.4"/><circle cx="20" cy="45" r="1.2"/><circle cx="27" cy="40" r="1.6"/><circle cx="35" cy="45" r="1.2"/><circle cx="43" cy="41" r="1.4"/><circle cx="16" cy="47" r=".9"/><circle cx="40" cy="47" r="1"/></g>
<g fill="#fff" stroke="#bfe2ff" stroke-width=".6" opacity=".9"><circle cx="46" cy="16" r="4"/><circle cx="53" cy="12" r="2.4"/><circle cx="40" cy="12" r="2"/></g>`;
A.dish=lg('ds-b',0,0,1,0,'0 #b6f2a0','.5 #6ad24a','1 #2f9a2a')+SH(14)+
`<rect x="26" y="4" width="10" height="5" rx="1" fill="#fff"/><path d="M28 9h6v4h-6z" fill="#e8ecf0"/>
<path d="M20 18q0-5 5-5h12q5 0 5 5v36q0 5-5 5H25q-5 0-5-5z" fill="url(#ds-b)"/>
<path d="M22 30h18v14H22z" fill="#fff"/><path d="M26 37q5-5 10 0" stroke="#e8c21a" stroke-width="2" fill="none"/><circle cx="31" cy="38" r="2" fill="#f6d24a"/>
<path d="M24 18v36" stroke="#fff" stroke-width="2.4" opacity=".45" stroke-linecap="round"/><g fill="#fff" opacity=".9"><circle cx="46" cy="16" r="3"/><circle cx="50" cy="22" r="2"/></g>`;
A.soap=lg('so-b',0,0,1,0,'0 #ffd2e6','.5 #f6a0c8','1 #c8508a')+SH(14)+
`<path d="M28 14h6v6h-6z" fill="#e8ecf0"/><path d="M26 10h16v4H26z" fill="#fff" stroke="#c8d0da" stroke-width=".6"/><path d="M42 10h6v3h-6z" fill="#fff" stroke="#c8d0da" stroke-width=".6"/>
<path d="M20 26q0-6 6-6h12q6 0 6 6v28q0 5-5 5H25q-5 0-5-5z" fill="url(#so-b)"/>
<path d="M22 34h20v14H22z" fill="#fff" opacity=".9"/><path d="M28 41q0-4 4-6 4 2 4 6a4 4 0 0 1-8 0z" fill="#f6a0c8"/>
<path d="M24 26v28" stroke="#fff" stroke-width="2.4" opacity=".45" stroke-linecap="round"/><g fill="#fff" stroke="#f6c2d6" stroke-width=".6"><circle cx="48" cy="22" r="3"/><circle cx="52" cy="28" r="2"/></g>`;
A.laundry=lg('la-b',0,0,1,0,'0 #8ac4f6','.5 #3a8ad1','1 #1f5aa8')+SH(22)+
`<path d="M12 18h40v38H12z" fill="url(#la-b)"/><path d="M12 18h40v4H12z" fill="#1f4f9a"/><rect x="26" y="10" width="12" height="10" rx="2" fill="none" stroke="#1f4f9a" stroke-width="2.6"/>
<circle cx="32" cy="38" r="10" fill="#fff"/><circle cx="32" cy="38" r="7" fill="#bfe2ff"/><path d="M26 38q3-3 6 0t6 0" stroke="#3a8ad1" stroke-width="1.6" fill="none"/>
<g fill="#ffd24a"><path d="M18 26l1 2 2 .3-1.5 1.5.3 2-1.8-1-1.8 1 .3-2-1.5-1.5 2-.3z"/></g><path d="M15 22v32" stroke="#fff" stroke-width="2" opacity=".35"/>`;
A.trash=lg('tr-b',0,0,1,0,'0 #5a6472','.5 #2a323e','1 #12161c')+SH(22)+
`<path d="M18 26c0-4 3-6 6-6h16c3 0 6 2 6 6v4H18z" fill="#3a4250"/>
<path d="M14 28q0-4 4-4h28q4 0 4 4v22q0 6-6 6H20q-6 0-6-6z" fill="url(#tr-b)"/>
<ellipse cx="32" cy="26" rx="15" ry="3" fill="#4a5462"/><ellipse cx="32" cy="26" rx="6" ry="1.4" fill="#12161c"/>
<path d="M24 12q-2 8 4 12M40 12q2 8-4 12" stroke="#7a8492" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M22 12h4M38 12h4" stroke="#7a8492" stroke-width="2.4" stroke-linecap="round"/>
<path d="M18 32v18" stroke="#fff" stroke-width="2" opacity=".25" stroke-linecap="round"/><path d="M14 40h36" stroke="#000" stroke-width=".8" opacity=".3"/>`;
A.tooth=lg('to2-b',0,0,0,1,'0 #ffffff','.5 #eef2f6','1 #c8d0da')+SH(24)+
`<g transform="rotate(-25 32 34)"><path d="M12 26h34l8-3v20l-8-3H12q-4 0-4-4v-6q0-4 4-4z" fill="url(#to2-b)"/>
<rect x="54" y="25" width="6" height="16" rx="1.5" fill="#2f7ad1"/><path d="M14 29h28v8H14z" fill="#2f7ad1"/><path d="M14 33h28" stroke="#e2283a" stroke-width="2"/><path d="M10 28h36" stroke="#fff" stroke-width="1.4"/>
<path d="M4 30l4-1v8l-4-1z" fill="#c8d0da"/><path d="M-2 32q2-4 6-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M-2 32q2-4 6-2" stroke="#7ac0f2" stroke-width="1" stroke-linecap="round" fill="none"/></g>`;
/* ---------- more products (round 2) ---------- */
const leafy=(p,c1,c2,leaf)=>lg(p,0,0,0,1,'0 '+c1,'1 '+c2)+SH(16,61)+`<path d="M28 62l3-16M32 62v-16M36 62l-3-16" stroke="#6a9a3a" stroke-width="1.5" stroke-linecap="round"/><path d="M27 50q5 2 10 0" stroke="#c9a06a" stroke-width="3" stroke-linecap="round"/>`+leaf;
const lf=(x,y,r,s,f)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0c-5-4-6-11 0-16 6 5 5 12 0 16z" fill="${f}"/><path d="M0 0v-15" stroke="#fff" stroke-width=".6" opacity=".55"/></g>`;
A.mint=leafy('mt2','#7ccf5a','#3a8a2a',`<g stroke="#5a8a3a" stroke-width="1.3" fill="none"><path d="M31 46Q26 28 18 14M32 46V8M33 46q5-18 13-32"/></g>`+
[[18,14,-30,1],[22,22,-70,.9],[16,26,-110,.8],[26,30,-60,.8],[32,8,0,1],[28,16,-55,.9],[36,16,55,.9],[29,26,-60,.8],[35,26,60,.8],[46,14,30,1],[42,22,70,.9],[48,26,110,.8],[38,32,60,.8]].map(([x,y,r,k],i)=>lf(x,y,r,k,i%2?'#4fae3a':'#3f9a2e')).join('')+
`<g stroke="#2f7a1e" stroke-width=".5" opacity=".5" fill="none"><path d="M16 10l3 2M30 3l2 2M44 9l2 2"/></g>`);
A.basil=leafy('ba2','#6fc44a','#2f7a22',`<g stroke="#4a7a2a" stroke-width="1.4" fill="none"><path d="M31 46Q27 30 20 18M32 46V12M33 46q4-16 11-28"/></g>`+
`<g fill="#3f9a2e"><ellipse cx="20" cy="16" rx="7" ry="5" transform="rotate(-30 20 16)"/><ellipse cx="32" cy="9" rx="5.5" ry="7.5"/><ellipse cx="44" cy="16" rx="7" ry="5" transform="rotate(30 44 16)"/></g>
<g fill="#5ab842"><ellipse cx="24" cy="27" rx="7" ry="5" transform="rotate(-20 24 27)"/><ellipse cx="40" cy="27" rx="7" ry="5" transform="rotate(20 40 27)"/><ellipse cx="32" cy="20" rx="5" ry="6"/><ellipse cx="18" cy="36" rx="6" ry="4.4" transform="rotate(-10 18 36)"/><ellipse cx="46" cy="36" rx="6" ry="4.4" transform="rotate(10 46 36)"/></g>
<g stroke="#9ade7a" stroke-width=".7" fill="none"><path d="M15 19l10-6M32 4v11M49 19l-10-6M19 29l11-4M45 29l-11-4M13 37h11M51 37H40"/></g>`);
A.spinach=lg('sn-b',.2,0,.8,1,'0 #4fa83a','1 #1f5a1c')+SH(22)+
`<path d="M30 58Q24 42 12 34M32 58q0-18 0-30M34 58q6-16 18-24" stroke="#9ac46a" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M12 34c-10-6-8-20 2-22 8 2 10 14 0 22z" fill="url(#sn-b)"/><path d="M52 34c10-6 8-20-2-22-8 2-10 14 2 22z" fill="url(#sn-b)"/><path d="M32 28c-9-6-9-22 0-26 9 4 9 20 0 26z" fill="url(#sn-b)"/>
<path d="M20 42c-9-2-12-12-6-16 7 0 11 8 6 16z" fill="#3f9a2e"/><path d="M44 42c9-2 12-12 6-16-7 0-11 8-6 16z" fill="#3f9a2e"/>
<g stroke="#8ad06a" stroke-width=".8" fill="none" opacity=".8"><path d="M12 34Q10 22 14 13M52 34q2-12-2-21M32 28V4M20 42q-4-8-5-15M44 42q4-8 5-15"/></g>`;
A.arugula=leafy('ar2','#6ab84a','#2f7a22',`<g fill="#3f9a2e"><path d="M31 46C22 40 12 30 14 18l4 3 1-6 4 4 2-6 3 6 2-5 2 8z"/><path d="M33 46c9-6 19-16 17-28l-4 3-1-6-4 4-2-6-3 6-2-5-2 8z"/></g><g fill="#5ab842"><path d="M32 44c-5-8-8-20-4-32l3 4 1-6 1 6 3-4c3 12 1 24-4 32z"/></g><g stroke="#a6e08a" stroke-width=".7" fill="none"><path d="M31 46Q20 32 16 20M33 46q11-14 15-26M32 42V12"/></g>`);
A.cherrytom=rg('ct2-b',.35,.3,.75,'0 #ff8a6a','.5 #e8302a','1 #9a120c')+SH(22)+
`<path d="M20 22q6-8 12-14 6 6 12 14M32 8v6" stroke="#3f8a2a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<g fill="url(#ct2-b)"><circle cx="20" cy="30" r="8"/><circle cx="44" cy="30" r="8"/><circle cx="32" cy="40" r="9"/><circle cx="18" cy="48" r="7.5"/><circle cx="46" cy="48" r="7.5"/><circle cx="32" cy="24" r="7"/></g>
<g fill="#3f8a2a"><path d="M20 22l-3-2 3 .5 0-3 1 3 3-1-2 2.4z"/><path d="M44 22l-3-2 3 .5 0-3 1 3 3-1-2 2.4z"/><path d="M32 17l-3-2 3 .5 0-3 1 3 3-1-2 2.4z"/></g>
<g fill="#fff" opacity=".5"><ellipse cx="17" cy="27" rx="2.4" ry="1.4" transform="rotate(-30 17 27)"/><ellipse cx="41" cy="27" rx="2.4" ry="1.4" transform="rotate(-30 41 27)"/><ellipse cx="28" cy="36" rx="2.6" ry="1.5" transform="rotate(-30 28 36)"/><ellipse cx="29" cy="21" rx="2" ry="1.2" transform="rotate(-30 29 21)"/></g>`;
A.pumpkin=rg('pk-b',.4,.35,.8,'0 #ffb45a','.55 #f2801a','1 #b8500a')+SH(24)+
`<path d="M32 20c-4-3-10-3-14 0-8 0-14 8-14 17s6 18 14 18c4 2 10 2 14 0 4 2 10 2 14 0 8 0 14-9 14-18s-6-17-14-17c-4-3-10-3-14 0z" fill="url(#pk-b)"/>
<path d="M18 20q-6 16 0 35M32 20q-3 18 0 35M46 20q6 16 0 35" stroke="#c45a0a" stroke-width="1.4" fill="none" opacity=".7"/>
<path d="M30 21q-1-8 4-12l3 2q-4 4-3 10z" fill="#5a7a2a"/><path d="M36 12q8-4 12 2-6 2-12-2z" fill="#4c9a32"/>
<ellipse cx="14" cy="32" rx="3" ry="6" fill="#fff" opacity=".25"/>`;
A.kohlrabi=rg('kr-b',.4,.4,.75,'0 #eef8c8','.6 #b8dc78','1 #7aa83a')+SH(18)+
`<path d="M24 30Q18 16 10 10M32 28V6M40 30q6-14 14-20M28 32q-8-6-16-6M36 32q8-6 16-6" stroke="#9ac46a" stroke-width="2" fill="none" stroke-linecap="round"/>
<g fill="#4f9a3a"><ellipse cx="10" cy="9" rx="5" ry="7" transform="rotate(-40 10 9)"/><ellipse cx="32" cy="5" rx="4.4" ry="6"/><ellipse cx="54" cy="9" rx="5" ry="7" transform="rotate(40 54 9)"/><ellipse cx="10" cy="25" rx="5" ry="4" transform="rotate(-20 10 25)"/><ellipse cx="54" cy="25" rx="5" ry="4" transform="rotate(20 54 25)"/></g>
<circle cx="32" cy="42" r="16" fill="url(#kr-b)"/><g fill="#e8f4c8"><circle cx="24" cy="36" r="1.6"/><circle cx="40" cy="38" r="1.6"/><circle cx="30" cy="50" r="1.4"/></g><path d="M32 58v3" stroke="#a8b86a" stroke-width="1.6"/>`;
A.gbeans=lg('gb-b',0,0,0,1,'0 #8ad05a','1 #3f8a2a')+SH(22)+
`<g stroke-linecap="round" fill="none"><path d="M8 50Q24 30 52 14" stroke="url(#gb-b)" stroke-width="5"/><path d="M12 56Q30 36 56 22" stroke="url(#gb-b)" stroke-width="5"/><path d="M6 40Q22 24 46 10" stroke="url(#gb-b)" stroke-width="5"/><path d="M16 58Q36 44 58 34" stroke="url(#gb-b)" stroke-width="5"/></g>
<g stroke="#c8f0a0" stroke-width="1" fill="none" opacity=".7"><path d="M10 48Q24 31 50 15M14 54Q30 37 54 23M8 38Q22 25 44 11M18 56Q36 43 56 35"/></g><g fill="#6a9a2a"><circle cx="52" cy="14" r="1.6"/><circle cx="56" cy="22" r="1.6"/><circle cx="46" cy="10" r="1.6"/><circle cx="58" cy="34" r="1.6"/></g>`;
A.fennel=lg('fn-b',0,0,1,0,'0 #fbfdf0','.6 #e6f0c8','1 #b8d08a')+SH(18)+
`<g stroke="#7ab84a" stroke-width="2.2" stroke-linecap="round" fill="none"><path d="M26 30L18 6M32 28V4M38 30l8-24"/></g>
<g stroke="#5aa83c" stroke-width=".9" fill="none"><path d="M18 6l-4-2M18 6l-1-4M20 12l-5 0M20 12l-2-4M46 6l4-2M46 6l1-4M44 12l5 0M44 12l2-4M32 4l-3-2M32 4l3-2M32 10h-4M32 10h4"/></g>
<path d="M32 26c-12 0-20 10-20 20 0 8 8 12 20 12s20-4 20-12c0-10-8-20-20-20z" fill="url(#fn-b)"/>
<path d="M32 28q-8 12-6 30M32 28q8 12 6 30M24 32q-8 10-8 20M40 32q8 10 8 20" stroke="#c8d8a0" stroke-width="1.2" fill="none"/><path d="M28 58h8" stroke="#a89a6a" stroke-width="1.6"/>`;
A.artichoke=lg('at-b',0,0,0,1,'0 #9ac47a','1 #4a7a3a')+SH(17)+
`<path d="M32 56v6" stroke="#6a8a4a" stroke-width="3" stroke-linecap="round"/>
<path d="M14 40q2 14 18 16 16-2 18-16-8 6-18 6t-18-6z" fill="#4a7a3a"/>
<g fill="url(#at-b)" stroke="#3a6a2a" stroke-width=".7"><path d="M14 40q-2-10 6-14 4 8 4 18z"/><path d="M50 40q2-10-6-14-4 8-4 18z"/><path d="M22 44q-2-14 10-18 12 4 10 18-10 4-20 0z"/><path d="M20 28q0-10 8-12 4 6 4 14-6 2-12-2z"/><path d="M44 28q0-10-8-12-4 6-4 14 6 2 12-2z"/><path d="M26 18q2-10 6-12 4 2 6 12-6 4-12 0z"/></g>
<g fill="#b86aa8" opacity=".35"><path d="M30 8l2-2 2 2zM22 18l2-3 1 3zM42 18l-2-3-1 3z"/></g>`;
A.okra=lg('ok-b',0,0,1,0,'0 #8ad05a','.6 #4f9a32','1 #2f6a1c')+SH(22)+
`<g transform="translate(4 0) rotate(-35 22 34)"><path d="M18 16h8l-1 4 3 24q-3 12-7 16-4-4-7-16l3-24z" fill="url(#ok-b)"/><path d="M22 20v38M19 22l1 30M25 22l-1 30" stroke="#2f6a1c" stroke-width=".8" opacity=".7"/><path d="M19 12h6v5h-6z" fill="#6a8a3a"/></g>
<g transform="translate(-8 4) rotate(-25 42 34)"><path d="M38 16h8l-1 4 3 24q-3 12-7 16-4-4-7-16l3-24z" fill="url(#ok-b)"/><path d="M42 20v38M39 22l1 30M45 22l-1 30" stroke="#2f6a1c" stroke-width=".8" opacity=".7"/><path d="M39 12h6v5h-6z" fill="#6a8a3a"/></g>`;
/* fruit */
const round=(p,c,r,extra)=>rg(p,.38,.35,.8,...c)+SH(r)+extra;
A.plum=round('pl-b',['0 #b87ad8','.5 #6a2a8a','1 #2a0a3e'],20,`<path d="M32 18c-12 0-20 8-20 20s9 20 20 20 20-8 20-20-8-20-20-20z" fill="url(#pl-b)"/><path d="M32 19q-4 18 1 38" stroke="#3a0a4e" stroke-width="1.4" fill="none" opacity=".6"/><path d="M32 19q0-6 3-10" stroke="#6b4423" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M34 14c3-6 10-8 14-5-3 5-9 7-14 5z" fill="#4c9a32"/><ellipse cx="23" cy="31" rx="5" ry="3" transform="rotate(-35 23 31)" fill="#e8d8f4" opacity=".5"/>`);
A.apricot=round('apc-b',['0 #ffd27a','.5 #f8a030','1 #d8641a'],18,`<circle cx="24" cy="40" r="13" fill="url(#apc-b)"/><circle cx="42" cy="36" r="13" fill="url(#apc-b)"/><path d="M42 24q-3 12 1 24M24 28q-3 12 1 24" stroke="#d86a1a" stroke-width="1.2" fill="none" opacity=".6"/><g fill="#e8582a" opacity=".35"><ellipse cx="30" cy="46" rx="5" ry="4"/><ellipse cx="48" cy="42" rx="5" ry="4"/></g><path d="M42 23q2-4 5-6" stroke="#6b4423" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M46 18c3-5 9-6 12-3-3 4-8 5-12 3z" fill="#4c9a32"/><ellipse cx="36" cy="30" rx="3.4" ry="2" transform="rotate(-35 36 30)" fill="#fff" opacity=".4"/>`);
A.nectarine=round('nc-b',['0 #ffd04a','.35 #ff8a3a','.7 #d8202a','1 #8a0a14'],21,`<path d="M32 17c-13 0-22 9-22 21s10 20 22 20 22-8 22-20-9-21-22-21z" fill="url(#nc-b)"/><path d="M32 18q-5 14 2 38" stroke="#9a1a1a" stroke-width="1.4" fill="none" opacity=".5"/><path d="M32 18q0-5 2-8" stroke="#6b4423" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M34 14c2-7 10-10 15-7-2 6-9 9-15 7z" fill="#4c9a32"/><ellipse cx="22" cy="29" rx="5" ry="3" transform="rotate(-35 22 29)" fill="#fff" opacity=".45"/>`);
A.fig=rg('fg-b',.38,.35,.8,'0 #a86aa8','.55 #5a2a5a','1 #2a0a2a')+rg('fg-i',.5,.55,.6,'0 #ffd8c8','.4 #e8586a','1 #a8203a')+SH(22)+
`<path d="M20 14q4 0 4 6 8 6 8 18 0 14-12 14S8 46 8 36q0-12 8-16 0-6 4-6z" fill="url(#fg-b)"/><path d="M20 14v-4" stroke="#5a7a2a" stroke-width="2" stroke-linecap="round"/><ellipse cx="14" cy="30" rx="2.4" ry="5" fill="#fff" opacity=".2"/>
<path d="M44 18q4 0 4 5 10 6 10 18 0 14-14 14S30 47 30 41q0-12 10-18 0-5 4-5z" fill="#6a2a5a"/><path d="M44 21q3 0 3 4 8 5 8 16 0 11-11 11S33 47 33 41q0-11 8-16 0-4 3-4z" fill="url(#fg-i)"/>
<g fill="#fff6d8"><circle cx="40" cy="38" r=".8"/><circle cx="44" cy="34" r=".8"/><circle cx="48" cy="40" r=".8"/><circle cx="42" cy="44" r=".8"/><circle cx="47" cy="46" r=".8"/><circle cx="38" cy="45" r=".8"/><circle cx="45" cy="29" r=".7"/></g>`;
A.persimmon=round('ps2-b',['0 #ffc06a','.5 #f8801a','1 #c44a0a'],22,`<path d="M32 20c-14 0-23 7-23 18s10 18 23 18 23-7 23-18-9-18-23-18z" fill="url(#ps2-b)"/><path d="M32 20l-10-4 6 6-10 2 10 2 4 2 4-2 10-2-10-2 6-6z" fill="#5a7a2a" stroke="#3a5a1a" stroke-width=".6" stroke-linejoin="round"/><path d="M32 18v-6" stroke="#5a4a2a" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="20" cy="32" rx="6" ry="3.4" transform="rotate(-25 20 32)" fill="#fff" opacity=".35"/>`);
A.clementine=round('cm-b',['0 #ffc46a','.55 #f6801a','1 #c4500a'],23,`<ellipse cx="22" cy="40" rx="15" ry="13" fill="url(#cm-b)"/><ellipse cx="42" cy="36" rx="15" ry="13" fill="url(#cm-b)"/><g fill="#d06a0a" opacity=".35"><circle cx="18" cy="44" r=".7"/><circle cx="26" cy="46" r=".7"/><circle cx="38" cy="42" r=".7"/><circle cx="46" cy="40" r=".7"/><circle cx="50" cy="32" r=".7"/></g><circle cx="42" cy="23.5" r="1.6" fill="#6a7a2a"/><path d="M43 23c2-6 9-8 13-5-3 5-9 7-13 5z" fill="#3f8a2a"/><g fill="#fff" opacity=".4"><ellipse cx="15" cy="34" rx="4" ry="2.4" transform="rotate(-30 15 34)"/><ellipse cx="35" cy="29" rx="4" ry="2.4" transform="rotate(-30 35 29)"/></g>`);
A.grapefruit=rg('gf-b',.38,.35,.8,'0 #ffe08a','.55 #f8b84a','1 #d8782a')+rg('gf-i',.5,.5,.5,'0 #ffd0c8','.6 #f6786a','1 #e8504a')+SH(23)+
`<circle cx="24" cy="36" r="18" fill="url(#gf-b)"/><ellipse cx="17" cy="28" rx="5" ry="3" transform="rotate(-35 17 28)" fill="#fff" opacity=".4"/>
<circle cx="44" cy="42" r="15" fill="#f6c86a"/><circle cx="44" cy="42" r="13.4" fill="#fff6e8"/><circle cx="44" cy="42" r="12" fill="url(#gf-i)"/>
<g stroke="#fff6e8" stroke-width="1.1"><path d="M44 30v24M32 42h24M35.5 33.5l17 17M52.5 33.5l-17 17"/></g><circle cx="44" cy="42" r="1.6" fill="#fff6e8"/>`;
A.dates=rg('dt-b',.35,.3,.8,'0 #c8784a','.55 #7a3414','1 #3a1404')+SH(23)+
`<path d="M30 12q2 10-2 20M30 12q8 6 10 18M30 12q-8 8-12 18" stroke="#c89a4a" stroke-width="1.4" fill="none"/>
<g fill="url(#dt-b)"><ellipse cx="18" cy="38" rx="6" ry="9" transform="rotate(-15 18 38)"/><ellipse cx="30" cy="40" rx="6" ry="9"/><ellipse cx="42" cy="38" rx="6" ry="9" transform="rotate(15 42 38)"/><ellipse cx="24" cy="50" rx="6" ry="8.4" transform="rotate(-5 24 50)"/><ellipse cx="37" cy="50" rx="6" ry="8.4" transform="rotate(8 37 50)"/></g>
<g stroke="#2a0a00" stroke-width=".7" fill="none" opacity=".5"><path d="M15 34q2 4 1 8M28 36q2 4 1 8M40 34q2 4 1 8M22 47q2 3 1 6M35 47q2 3 1 6"/></g><g fill="#fff" opacity=".35"><ellipse cx="16" cy="34" rx="1.4" ry="3"/><ellipse cx="28" cy="35" rx="1.4" ry="3"/><ellipse cx="40" cy="34" rx="1.4" ry="3"/></g>`;
A.lychee=rg('lc-b',.4,.35,.8,'0 #ff8a8a','.55 #d8303a','1 #8a0a1a')+rg('lc-i',.4,.35,.7,'0 #ffffff','1 #e8e2d6')+SH(22)+
`<path d="M20 22q6-10 14-14" stroke="#6b4423" stroke-width="1.6" fill="none"/><circle cx="20" cy="36" r="13" fill="url(#lc-b)"/>
<g fill="#7a0a14" opacity=".45"><path d="M14 30l2-1 1 2-2 1zM22 28l2-1 1 2-2 1zM26 36l2-1 1 2-2 1zM16 40l2-1 1 2-2 1zM22 44l2-1 1 2-2 1zM10 36l2-1 1 2-2 1z"/></g>
<path d="M36 34q-2-6 4-6l6 2q8 0 10 6 2 10-6 16-8 4-14-2-4-6 0-16z" fill="#c8303a"/><ellipse cx="44" cy="42" rx="10" ry="11" fill="url(#lc-i)"/><ellipse cx="41" cy="37" rx="3" ry="2" fill="#fff"/>`;
A.guava=round('gv-b',['0 #e8f2a0','.55 #b8d45a','1 #6a8a2a'],21,`<path d="M32 18c-12 0-20 8-20 20 0 12 9 19 20 19s20-7 20-19c0-12-8-20-20-20z" fill="url(#gv-b)"/><path d="M29 16h6l-1 4h-4z" fill="#5a4a2a"/><g fill="#8a9a3a" opacity=".5"><circle cx="22" cy="40" r=".8"/><circle cx="30" cy="46" r=".8"/><circle cx="42" cy="42" r=".8"/><circle cx="40" cy="30" r=".8"/></g><ellipse cx="22" cy="29" rx="5" ry="3" transform="rotate(-35 22 29)" fill="#fff" opacity=".4"/>
<path d="M44 46a10 10 0 0 1 12-10" stroke="#f6c2c8" stroke-width="0" fill="none"/>`);
/* dairy & bread & meat */
A.labane=tub('lb','#f2f2ee','#c8ccd0','#e8f4e0',`<path d="M24 38q4-3 8 0t8 0" stroke="#4a9a3a" stroke-width="1.6" fill="none"/><g fill="#4a9a3a"><circle cx="27" cy="43" r=".9"/><circle cx="32" cy="43.6" r=".9"/><circle cx="37" cy="43" r=".9"/></g>`)+
`<ellipse cx="32" cy="22" rx="14" ry="2.6" fill="#fffef8"/><path d="M26 21q3-3 6-1 3-2 6 1" fill="#fffef8"/><path d="M28 21q4 2 8 0" stroke="#c8a83a" stroke-width="1.6" stroke-linecap="round"/>`;
A.bulgar=lg('bg2-b',0,0,1,0,'0 #ffffff','.6 #f4f2ea','1 #d8d4c4')+SH(24)+
`<path d="M8 32l10-8h36l-8 8z" fill="#fffef8"/><path d="M8 32h38v20H8z" fill="url(#bg2-b)"/><path d="M46 32l8-8v20l-8 8z" fill="#dcd8c8"/>
<g fill="#ece8da"><circle cx="14" cy="38" r="1.4"/><circle cx="22" cy="44" r="1"/><circle cx="32" cy="38" r="1.2"/><circle cx="38" cy="46" r="1.4"/><circle cx="18" cy="48" r=".9"/><circle cx="28" cy="30" r="1"/><circle cx="40" cy="28" r=".9"/></g>
<path d="M4 54q8-6 14 0t14 0 14 0 14 0" stroke="#7ac0f2" stroke-width="2.4" fill="none" opacity=".6"/><path d="M10 34h36" stroke="#fff" stroke-width="1"/>`;
A.chocmilk=lg('cm2-a',0,0,1,0,'0 #ffffff','.65 #eef0f2','1 #c8cdd4')+SH(15)+
`<path d="M22 14h20l-1 6H23z" fill="#7a4424"/><path d="M23 20h18l2 36q-11 3-22 0z" fill="url(#cm2-a)"/><path d="M22.4 30h19.2l1 18q-10.6 3-21.2 0z" fill="#8a4a24"/>
<path d="M26 36q3-4 6-1 3 3 6-1" stroke="#fff" stroke-width="1.6" fill="none"/><path d="M28 42h8" stroke="#ffd8a8" stroke-width="1.4"/><rect x="36" y="4" width="3" height="12" rx="1" fill="#e23a4a" transform="rotate(12 37 10)"/>
<path d="M25 22l1 32" stroke="#fff" stroke-width="1.8" opacity=".8"/>`;
A.scream=lg('sc2-a',0,0,1,0,'0 #ffffff','.65 #eef1f4','1 #c8ced6')+SH(16)+
`<path d="M20 26l6-8h12l6 8z" fill="#eef1f4"/><path d="M26 18h12v-3H26z" fill="#e8b4c8"/>
<path d="M20 26h24v30H20z" fill="url(#sc2-a)"/><path d="M20 34h24v14H20z" fill="#f2a6c2"/>
<path d="M27 44c0-4 2-7 5-7s5 3 5 7z" fill="#fff"/><path d="M28 39q4-5 8 0" fill="#fff"/><path d="M22 28v26" stroke="#fff" stroke-width="1.6"/>`;
A.pudding=lg('pd-c',0,0,1,0,'0 #ffffff','.6 #f3f0ec','1 #d2cdc6')+SH(16)+
`<path d="M18 26h28l-3 30q-11 3-22 0z" fill="url(#pd-c)"/><path d="M18.6 33h26.8l-1.6 14H20.2z" fill="#7a4424"/>
<path d="M23 40q4-3 9 0t9 0" stroke="#fff" stroke-width="1.6" fill="none"/>
<path d="M16 26c0-6 7-10 16-10s16 4 16 10z" fill="#8a4a24"/><path d="M20 24c2-4 6-6 12-6" stroke="#c8784a" stroke-width="1.6" fill="none" stroke-linecap="round"/>
<path d="M24 19c0-4 4-6 8-6s8 2 8 6c-4 2-12 2-16 0z" fill="#fffaf0"/><path d="M21 28l2 26" stroke="#fff" stroke-width="2" opacity=".85" stroke-linecap="round"/>`;
A.challah=lg('chl-b',0,0,0,1,'0 #f2b45a','.55 #c47a24','1 #8a4a10')+SH(26)+
`<g fill="url(#chl-b)" stroke="#8a4a10" stroke-width=".6"><path d="M6 40q0-8 8-9 6-1 8 5-6 9-12 8-4-1-4-4z"/><path d="M14 31q6-7 13-3 4 3 2 9-8 3-15-1z"/><path d="M20 44q0-7 8-8 8 0 9 7-6 7-12 6-5-1-5-5z"/><path d="M28 30q6-6 13-2 4 3 1 9-8 2-14-2z"/><path d="M34 44q0-7 8-8 8 0 9 7-6 7-12 6-5-1-5-5z"/><path d="M42 31q6-5 12-1 4 3 2 9-7 2-13-2z"/><path d="M50 40q3-6 8-4 3 2 1 7-3 3-7 2z"/></g>
<g fill="#fff6d8"><ellipse cx="17" cy="32" rx="1" ry=".5"/><ellipse cx="22" cy="31" rx="1" ry=".5" transform="rotate(30 22 31)"/><ellipse cx="33" cy="30" rx="1" ry=".5"/><ellipse cx="45" cy="32" rx="1" ry=".5"/><ellipse cx="27" cy="40" rx="1" ry=".5"/><ellipse cx="41" cy="40" rx="1" ry=".5"/><ellipse cx="12" cy="38" rx="1" ry=".5"/><ellipse cx="53" cy="37" rx="1" ry=".5"/></g>`;
A.rolls=rg('rl-b',.4,.3,.8,'0 #f8c87a','.6 #d8903a','1 #a45a14')+SH(24)+
`<g fill="url(#rl-b)"><ellipse cx="20" cy="40" rx="13" ry="11"/><ellipse cx="44" cy="40" rx="13" ry="11"/><ellipse cx="32" cy="28" rx="13" ry="11"/></g>
<g stroke="#f8e2b8" stroke-width="2" stroke-linecap="round" fill="none"><path d="M14 36q6 4 12 0M38 36q6 4 12 0M26 24q6 4 12 0"/></g><g fill="#fff" opacity=".3"><ellipse cx="26" cy="22" rx="4" ry="2"/></g>`;
A.tortilla=rg('tt-b',.45,.4,.7,'0 #fbf0d6','.7 #f2dcaa','1 #dcb478')+SH(24)+
`<ellipse cx="32" cy="44" rx="26" ry="10" fill="#e8c890"/><ellipse cx="32" cy="40" rx="26" ry="10" fill="#f0d8a4"/><ellipse cx="32" cy="36" rx="26" ry="10" fill="url(#tt-b)"/>
<g fill="#c8944a" opacity=".55"><circle cx="22" cy="34" r="1.6"/><circle cx="34" cy="38" r="1.2"/><circle cx="40" cy="32" r="1.8"/><circle cx="28" cy="40" r="1"/><circle cx="46" cy="37" r="1.2"/><circle cx="16" cy="38" r="1"/></g>`;
A.schnitzel=lg('sz-b',0,0,1,1,'0 #f8c86a','.5 #e0962a','1 #a85a10')+SH(25)+
`<path d="M8 36c-2-10 8-16 20-16 10 0 14 4 22 4 8 0 10 6 8 12-2 10-14 16-28 16C16 52 9 46 8 36z" fill="url(#sz-b)"/>
<g fill="#c8781a" opacity=".55"><circle cx="16" cy="32" r="1.2"/><circle cx="24" cy="28" r="1"/><circle cx="32" cy="34" r="1.4"/><circle cx="42" cy="30" r="1"/><circle cx="48" cy="38" r="1.2"/><circle cx="20" cy="42" r="1"/><circle cx="36" cy="44" r="1.2"/><circle cx="28" cy="38" r=".8"/></g>
<g fill="#ffe8a8" opacity=".7"><circle cx="20" cy="30" r=".8"/><circle cx="36" cy="28" r=".8"/><circle cx="44" cy="34" r=".8"/><circle cx="26" cy="46" r=".8"/></g>
<path d="M44 20q8 2 10 10l-6 4q-4-4-6-10z" fill="#fff36a"/><path d="M47 22l4 7M50 22l-1 8" stroke="#e8c21a" stroke-width=".8"/>`;
A.salmon=lg('sm2-b',0,0,1,1,'0 #ffb08a','.5 #f2804a','1 #c8502a')+SH(25)+
`<path d="M6 30q14-10 52-6l-4 22q-30 8-46-2z" fill="url(#sm2-b)"/><path d="M6 30q14-10 52-6l-1 4Q20 24 7 34z" fill="#e8e2dc"/>
<g stroke="#fff3ea" stroke-width="1.6" fill="none" opacity=".85"><path d="M14 32q6 6 2 14M22 30q6 6 2 16M30 28q6 7 2 17M38 28q6 7 2 17M46 26q6 7 2 18"/></g>
<path d="M8 44q22 6 46 2" stroke="#a8402a" stroke-width="1.2" fill="none" opacity=".5"/>`;
A.deli=rg('dl-b',.5,.5,.5,'0 #ff9aa8','.7 #e2627a','1 #b8384a')+SH(24)+
`<g><circle cx="22" cy="40" r="14" fill="url(#dl-b)"/><circle cx="32" cy="34" r="14" fill="url(#dl-b)"/><circle cx="42" cy="28" r="14" fill="url(#dl-b)"/></g>
<g fill="#ffd8dc"><circle cx="38" cy="24" r="1.4"/><circle cx="46" cy="30" r="1.2"/><circle cx="42" cy="34" r="1"/><circle cx="44" cy="22" r=".9"/><circle cx="36" cy="30" r=".9"/></g><circle cx="42" cy="28" r="14" fill="none" stroke="#c8384a" stroke-width="1"/>`;
/* pantry */
A.sugar=bag('sg2-b','#ffffff','#d8dde4',`<path d="M16 28h34l.6 16h-35z" fill="#2f7ad1"/><g fill="#fff" stroke="#c8d0da" stroke-width=".5"><rect x="26" y="32" width="5" height="5"/><rect x="32" y="33" width="5" height="5" transform="rotate(10 34 35)"/><rect x="29" y="37" width="5" height="5" transform="rotate(-8 31 39)"/></g>`);
A.tuna=lg('tn-b',0,0,1,0,'0 #e8ecf0','.45 #ffffff','.7 #c8ced6','1 #8e98a6')+SH(22)+
`<path d="M10 34h44v12q-22 6-44 0z" fill="url(#tn-b)"/><path d="M10 36q22 5 44 0v8q-22 5-44 0z" fill="#2f7ad1"/>
<g transform="translate(32 40)"><path d="M-8 0q4-4 10-3l4-3v8l-4-3q-6 1-10-2z" fill="#fff"/><circle cx="-5" cy="-.6" r=".7" fill="#2f7ad1"/></g>
<ellipse cx="32" cy="34" rx="22" ry="6" fill="#d8dde3"/><ellipse cx="32" cy="34" rx="19" ry="4.6" fill="#bfc6cf"/><path d="M40 30q6 0 7 3" stroke="#8e98a6" stroke-width="2" fill="none" stroke-linecap="round"/><ellipse cx="44" cy="31" rx="3" ry="1.4" fill="#9aa4b0"/>`;
A.cornflakes=lg('cf3-b',0,0,1,0,'0 #ffd24a','1 #e8901a')+SH(18)+
`<path d="M16 10h30v46H16z" fill="url(#cf3-b)"/><path d="M16 10l4-4h30l-4 4z" fill="#ffe27a"/><path d="M46 10l4-4v46l-4 4z" fill="#c8701a"/>
<path d="M20 34h22q-1 12-11 12t-11-12z" fill="#fff"/><g fill="#f2a01a"><path d="M22 34l3-4 3 3zM27 33l3-5 3 4zM32 34l4-4 2 4zM24 30l3-3 2 3zM31 29l3-3 2 3z"/></g>
<path d="M20 16h22v8H20z" fill="#d8202a"/><path d="M23 20h16" stroke="#fff" stroke-width="1.6"/><path d="M19 12v42" stroke="#fff" stroke-width="2" opacity=".35"/>`;
A.ketchup=lg('kc-b',0,0,1,0,'0 #ff5a4a','.5 #d8201a','1 #8a0a0a')+SH(14)+
`<path d="M26 4h12v6H26z" fill="#fff"/><path d="M24 10h16v4H24z" fill="#e8ecf0"/>
<path d="M24 14h16q4 4 4 12v26q0 6-6 6H26q-6 0-6-6V26q0-8 4-12z" fill="url(#kc-b)"/>
<path d="M21 32h22v14H21z" fill="#fff"/><path d="M28 39q2-5 4 0-2 3-4 0z" fill="#d8201a"/><circle cx="35" cy="39" r="2.6" fill="#e8302a"/><path d="M35 36.4l1-2" stroke="#3f8a2a" stroke-width="1"/>
<path d="M25 18v34" stroke="#fff" stroke-width="2" opacity=".4" stroke-linecap="round"/>`;
A.hummus=lg('hm-c',0,0,1,0,'0 #ffffff','.6 #f1f1ef','1 #cfd2d6')+SH(23)+
`<path d="M8 32h48l-4 20q-20 5-40 0z" fill="url(#hm-c)"/><path d="M10 40h44l-1.4 7q-20 4-41.2 0z" fill="#e8c88a"/>
<ellipse cx="32" cy="32" rx="24" ry="6" fill="#e2c890"/><ellipse cx="32" cy="31" rx="20" ry="4.4" fill="#f2dcaa"/><path d="M18 31q14-6 28 0" stroke="#c8a462" stroke-width="1.2" fill="none"/>
<ellipse cx="32" cy="31" rx="5" ry="1.6" fill="#c8a83a" opacity=".8"/><g fill="#c84a1a"><circle cx="24" cy="30" r=".7"/><circle cx="40" cy="31" r=".7"/><circle cx="34" cy="29" r=".6"/></g><g fill="#e8c86a"><circle cx="28" cy="32" r="1.2"/><circle cx="36" cy="32.5" r="1.2"/></g>`;
A.ptitim=bag('pt2-b','#ffffff','#d8dde4',`<path d="M16 28h34l.6 16h-35z" fill="#f6d27a"/><g fill="#e8b44a" stroke="#c8902a" stroke-width=".4"><circle cx="24" cy="34" r="1.6"/><circle cx="28" cy="38" r="1.6"/><circle cx="32" cy="33" r="1.6"/><circle cx="36" cy="37" r="1.6"/><circle cx="40" cy="34" r="1.6"/><circle cx="26" cy="41" r="1.4"/><circle cx="34" cy="41" r="1.4"/><circle cx="42" cy="40" r="1.4"/><circle cx="21" cy="39" r="1.4"/></g>`);
A.jam=jar('jm-b','#d8202a',['#e8506a','#b8143a','#6a0a1a'],`<path d="M18 32h28v14H18z" fill="#fff6e0"/><g fill="#e3203a"><path d="M27 36q-3 0-3 3t5 5q5-2 5-5t-3-3q-2 0-2 1-1-1-2-1z"/></g><path d="M29 36q1-2 3-2" stroke="#3f8a2a" stroke-width="1.2" fill="none"/>`)+
`<path d="M15 13q17-6 34 0l-1 3q-16-5-32 0z" fill="#fff" opacity=".9"/><path d="M15 13q17-6 34 0" stroke="#e8c2c8" stroke-width=".6" fill="none" stroke-dasharray="2 1"/>`;
A.spices=SH(24)+`<g><path d="M8 28h14v26H8z" fill="#d8402a"/><rect x="7" y="22" width="16" height="7" rx="1.5" fill="#4a4a4a"/><path d="M10 34h10v10H10z" fill="#fff" opacity=".85"/><circle cx="15" cy="39" r="3" fill="#d8402a"/></g>
<g><path d="M25 24h14v30H25z" fill="#f2b41a"/><rect x="24" y="18" width="16" height="7" rx="1.5" fill="#4a4a4a"/><path d="M27 32h10v10H27z" fill="#fff" opacity=".85"/><circle cx="32" cy="37" r="3" fill="#f2b41a"/></g>
<g><path d="M42 28h14v26H42z" fill="#4a8a2a"/><rect x="41" y="22" width="16" height="7" rx="1.5" fill="#4a4a4a"/><path d="M44 34h10v10H44z" fill="#fff" opacity=".85"/><ellipse cx="49" cy="39" rx="2" ry="3.2" fill="#4a8a2a"/></g>
<g stroke="#fff" stroke-width="1.4" opacity=".35"><path d="M10 30v22M27 26v26M44 30v22"/></g>`;
A.canola=bottle('cn2-b',['#fff6b0','#f6d84a','#d8a81a'],'#e2b41a',`<path d="M21 36h22v12H21z" fill="#fff"/><g fill="#f2c21a"><circle cx="30" cy="40" r="1.6"/><circle cx="33" cy="40" r="1.6"/><circle cx="31.5" cy="42.6" r="1.6"/><circle cx="31.5" cy="38" r="1.6"/></g><path d="M31.5 44v3" stroke="#3f8a2a" stroke-width="1"/>`);
A.sodaw=bottle('sw-b',['#dff4ff','#b4e0fa','#6ab0e0'],'#2a8ad1',`<path d="M20 36h24v10H20z" fill="#fff"/><path d="M24 41h16" stroke="#2a8ad1" stroke-width="1.6"/>`)+`<g fill="#fff" stroke="#9ad2f2" stroke-width=".5"><circle cx="27" cy="52" r="1.2"/><circle cx="33" cy="50" r="1"/><circle cx="37" cy="54" r="1.3"/><circle cx="30" cy="28" r="1"/><circle cx="35" cy="31" r="1.2"/><circle cx="28" cy="33" r=".8"/></g>`;
A.bamba=lg('bm-b',0,0,1,0,'0 #ffe27a','.6 #f6c21a','1 #d8961a')+SH(20)+
`<path d="M14 10q18 3 36 0l-2 8 2 32-2 8q-16-3-32 0l-2-8 2-32z" fill="url(#bm-b)"/><path d="M14 10q18 3 36 0M14 58q18-3 36 0" stroke="#c8861a" stroke-width="1.6" fill="none" stroke-dasharray="2 1.4"/>
<g fill="#f2c86a" stroke="#c8902a" stroke-width=".6"><rect x="22" y="34" width="14" height="6" rx="3" transform="rotate(-20 29 37)"/><rect x="30" y="40" width="14" height="6" rx="3" transform="rotate(15 37 43)"/><rect x="20" y="44" width="12" height="6" rx="3" transform="rotate(5 26 47)"/></g>
<path d="M20 20h24v8H20z" fill="#2f7ad1"/><path d="M23 24h18" stroke="#fff" stroke-width="1.6"/><path d="M18 14v38" stroke="#fff" stroke-width="2" opacity=".35" stroke-linecap="round"/>`;
A.wafers=lg('wf-b',0,0,0,1,'0 #f6d08a','1 #d8a04a')+SH(24)+
`<g transform="rotate(-15 32 34)"><rect x="8" y="22" width="44" height="10" rx="1.5" fill="url(#wf-b)"/><rect x="8" y="30" width="44" height="3" fill="#7a4424"/><rect x="8" y="33" width="44" height="10" rx="1.5" fill="url(#wf-b)"/><rect x="8" y="41" width="44" height="3" fill="#f6e6c8"/><rect x="8" y="44" width="44" height="10" rx="1.5" fill="url(#wf-b)"/>
<g stroke="#b8782a" stroke-width=".7"><path d="M12 22v10M18 22v10M24 22v10M30 22v10M36 22v10M42 22v10M48 22v10M12 33v10M18 33v10M24 33v10M30 33v10M36 33v10M42 33v10M48 33v10M12 44v10M18 44v10M24 44v10M30 44v10M36 44v10M42 44v10M48 44v10M8 27h44M8 38h44M8 49h44"/></g></g>`;
A.crackers=lg('ck3-b',0,0,1,1,'0 #f6d48a','1 #d8a04a')+SH(24)+
`<g transform="rotate(-10 30 30)"><rect x="8" y="12" width="30" height="30" rx="2" fill="url(#ck3-b)" stroke="#c8902a" stroke-width=".8"/><g fill="#b8782a"><circle cx="15" cy="19" r="1"/><circle cx="23" cy="19" r="1"/><circle cx="31" cy="19" r="1"/><circle cx="15" cy="27" r="1"/><circle cx="23" cy="27" r="1"/><circle cx="31" cy="27" r="1"/><circle cx="15" cy="35" r="1"/><circle cx="23" cy="35" r="1"/><circle cx="31" cy="35" r="1"/></g></g>
<g transform="rotate(12 40 40)"><rect x="26" y="26" width="30" height="30" rx="2" fill="url(#ck3-b)" stroke="#c8902a" stroke-width=".8"/><g fill="#b8782a"><circle cx="33" cy="33" r="1"/><circle cx="41" cy="33" r="1"/><circle cx="49" cy="33" r="1"/><circle cx="33" cy="41" r="1"/><circle cx="41" cy="41" r="1"/><circle cx="49" cy="41" r="1"/><circle cx="33" cy="49" r="1"/><circle cx="41" cy="49" r="1"/><circle cx="49" cy="49" r="1"/></g><g fill="#fff"><rect x="36" y="36" width="1.4" height="1" /><rect x="45" y="44" width="1.4" height="1"/></g></g>`;
A.bourekas=lg('bk-b',0,0,0,1,'0 #f8c86a','.55 #e0962a','1 #a85a10')+SH(24)+
`<path d="M6 48L22 22l16 26z" fill="url(#bk-b)" stroke="#a85a10" stroke-width=".8" stroke-linejoin="round"/><path d="M26 50L42 24l16 26z" fill="url(#bk-b)" stroke="#a85a10" stroke-width=".8" stroke-linejoin="round"/>
<path d="M8 47h28M28 49h28" stroke="#8a4a10" stroke-width="1" opacity=".6"/><g fill="#fffbe8"><ellipse cx="20" cy="34" rx="1" ry=".5"/><ellipse cx="24" cy="38" rx="1" ry=".5"/><ellipse cx="18" cy="42" rx="1" ry=".5"/><ellipse cx="40" cy="36" rx="1" ry=".5"/><ellipse cx="44" cy="40" rx="1" ry=".5"/><ellipse cx="38" cy="44" rx="1" ry=".5"/><ellipse cx="46" cy="45" rx="1" ry=".5"/></g>
<path d="M14 40q6-12 8-16M34 42q6-12 8-16" stroke="#fff" stroke-width="1.6" opacity=".35" stroke-linecap="round"/>`;
/* home */
A.ptowel=lg('pw-b',0,0,1,0,'0 #e8ecf0','.35 #ffffff','1 #c4ccd6')+SH(24)+
`<path d="M14 16h22v40H14z" fill="url(#pw-b)"/><ellipse cx="25" cy="56" rx="11" ry="3.4" fill="#dfe4ea"/><ellipse cx="25" cy="16" rx="11" ry="3.4" fill="#f4f6f8"/><ellipse cx="25" cy="16" rx="4" ry="1.3" fill="#c8a878"/>
<path d="M36 26l14 4v26l-14-2z" fill="#f8f9fb" stroke="#d8dde3" stroke-width=".6"/><path d="M36 38l14 3" stroke="#d8dde3" stroke-width=".8" stroke-dasharray="1.4 1.4"/>
<g stroke="#a8d0f2" stroke-width="1" fill="none"><path d="M18 26q3-3 6 0t6 0M18 36q3-3 6 0t6 0M18 46q3-3 6 0t6 0M39 32q3-2 6 0M39 46q3-2 6 0"/></g>`;
A.foil=lg('fo-b',0,0,1,0,'0 #8a96a4','.3 #f4f6f8','.5 #c8d0da','.7 #ffffff','1 #8a96a4')+SH(24)+
`<g transform="rotate(-15 32 34)"><path d="M6 24h44v16H6z" fill="#2f7ad1"/><path d="M6 24l6-6h44l-6 6z" fill="#5a9ae2"/><path d="M50 24l6-6v16l-6 6z" fill="#1f5aa8"/>
<path d="M10 28h36v8H10z" fill="url(#fo-b)"/><path d="M6 40h44l2 14H8z" fill="url(#fo-b)"/><path d="M8 54l4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3 4-3 4 3" stroke="#8a96a4" stroke-width=".8" fill="none"/></g>`;
A.bleach=lg('bl3-b',0,0,1,0,'0 #ffffff','.6 #eef2f6','1 #c0cad6')+SH(17)+
`<rect x="24" y="4" width="10" height="7" rx="1.5" fill="#2f7ad1"/><path d="M22 11h14l2 5H20z" fill="#e8ecf0"/>
<path d="M18 16h26q4 0 4 4v4h-6v-2H38v-2" fill="none" stroke="#dfe4ea" stroke-width="0"/>
<path d="M18 18q0-2 2-2h22q6 0 6 6v32q0 4-4 4H20q-4 0-4-4V22q0-4 2-4z" fill="url(#bl3-b)"/><path d="M40 20h6q2 0 2 2v8h-4v-6h-4z" fill="#fff" stroke="#c8d0da" stroke-width=".6"/>
<path d="M18 32h28v14H18z" fill="#2f7ad1"/><path d="M24 39h16" stroke="#fff" stroke-width="2"/><g fill="#ffd24a"><path d="M22 36l1 2 2 .3-1.5 1.4.4 2-1.9-1-1.9 1 .4-2-1.5-1.4 2-.3z"/></g><path d="M20 22v30" stroke="#fff" stroke-width="2" opacity=".8"/>`;
A.softener=lg('sf-b',0,0,1,0,'0 #e8d0ff','.5 #b88ae8','1 #7a4ab8')+SH(18)+
`<rect x="18" y="6" width="14" height="8" rx="2" fill="#fff"/><path d="M14 18q0-4 6-4h10q8 0 14 4l4 4v30q0 6-6 6H18q-4 0-4-4z" fill="url(#sf-b)"/>
<path d="M38 22h6q2 0 2 2v14q0 2-2 2h-6z" fill="none" stroke="#9a6ad8" stroke-width="2.4"/>
<path d="M18 30h18v18H18z" fill="#fff" opacity=".9"/><path d="M21 42q0-6 6-8 6 2 6 8z" fill="#f6c2d6"/><circle cx="27" cy="38" r="2.4" fill="#e888b8"/><path d="M17 20v32" stroke="#fff" stroke-width="2" opacity=".4"/>`;
A.shampoo=lg('sh2-b',0,0,1,0,'0 #a8e2f2','.5 #4ab8d8','1 #1a7a9a')+SH(14)+
`<rect x="22" y="4" width="20" height="9" rx="3" fill="#fff"/><path d="M22 10h20" stroke="#d8dde3" stroke-width=".8"/>
<path d="M20 13h24q2 6 2 14v26q0 5-5 5H23q-5 0-5-5V27q0-8 2-14z" fill="url(#sh2-b)"/>
<path d="M21 30h22v14H21z" fill="#fff" opacity=".9"/><path d="M26 39q2-6 6-6t6 6" stroke="#4ab8d8" stroke-width="1.6" fill="none"/><g fill="#fff" stroke="#9ad2f2" stroke-width=".5"><circle cx="46" cy="10" r="2.4"/><circle cx="50" cy="16" r="1.6"/></g>
<path d="M23 16v36" stroke="#fff" stroke-width="2.2" opacity=".4" stroke-linecap="round"/>`;
const defs=lg('art-gl',0,0,0,1,'0 #fff .55','.45 #fff .08','1 #fff 0');
const html=`<svg width="0" height="0" style="position:absolute;width:0;height:0" aria-hidden="true"><defs>${defs}${Object.entries(A).map(([k,v])=>`<symbol id="a-${k}" viewBox="0 0 64 64">${v}</symbol>`).join('')}</defs></svg>`;
const put=()=>document.body.insertAdjacentHTML('afterbegin',html);
if(document.body)put();else document.addEventListener('DOMContentLoaded',put);
window.ART=new Set(Object.keys(A));
})();
