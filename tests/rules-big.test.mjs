import {initializeTestEnvironment, assertSucceeds as ok, assertFails as no} from '@firebase/rules-unit-testing';
import {doc, getDoc, setDoc, updateDoc, writeBatch, arrayUnion, increment, deleteField, FieldPath} from 'firebase/firestore';
import fs from 'fs';
const env = await initializeTestEnvironment({projectId:'demo-y', firestore:{rules:fs.readFileSync('firestore.rules','utf8'), host:'127.0.0.1', port:8085}});
const day = String(Math.floor(Date.now()/864e5));
const W = () => [new FieldPath('wc',day), increment(1)];
const db = u => env.authenticatedContext(u).firestore();
let pass=0, fail=0;
async function t(name, p){try{await p;pass++;console.log('✓',name)}catch(e){fail++;console.log('✗',name,String(e.message||e).slice(0,300))}}
const F='famBIGBIGBIGBIG1';const items={},codes={},buys={},mine={};
for(let i=0;i<480;i++)items['p'+i]={n:'מוצר '+i,q:1,c:'veg',e:'🍎',t:Date.now(),by:'a'};
for(let i=0;i<2900;i++){codes['7290'+i]={n:'x'+i,c:'pantry'};buys['p'+i]=[Date.now()]}
for(let i=0;i<500;i++)mine['c-'+i]={n:'m'+i,k:1};
const carts={};for(let c=0;c<25;c++){carts['c'+c]={n:'cart',e:'🛒',t:1,items:{}};for(let i=0;i<50;i++)carts['c'+c].items['p'+i]={n:'a'}}
await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'families',F),{members:['a','b'],names:{a:'A',b:'B'},items,codes,buys,mine,carts,areas:{a:{city:'חיפה',r:10}},dealAlerts:{x:{n:1}},inv:{c:'abcdefghijklmnop1234',x:Date.now()+864e5},wc:{[day]:10}})});
const r=doc(db('b'),'families',F);
await t('big doc: edit item', ok(updateDoc(r,new FieldPath('items','p3'),{n:'x',q:2},...W())));
await t('big doc: delete item', ok(updateDoc(r,new FieldPath('items','p4'),deleteField(),...W())));
await t('big doc: cart item', ok(updateDoc(r,new FieldPath('carts','c3','items','p9'),{n:'y'},...W())));
await t('big doc: add code', ok(updateDoc(r,new FieldPath('codes','999'),{n:'z'},...W())));
await t('big doc: push token', ok(updateDoc(r,new FieldPath('push','b'),{tok:'t',t:1,deals:true},...W())));
await t('big doc: area', ok(updateDoc(r,new FieldPath('areas','b'),{city:'עכו',r:5,t:1},...W())));
await t('big doc: buys replace', ok(updateDoc(r,'buys',buys,...W())));
await t('big doc: name', ok(updateDoc(r,new FieldPath('names','b'),'Bee',...W())));
const d=db('c');const b=writeBatch(d);b.set(doc(d,'users','c'),{fam:F,inv:'abcdefghijklmnop1234'},{merge:true});b.update(doc(d,'families',F),'members',arrayUnion('c'),new FieldPath('names','c'),'C',...W());
await t('big doc: join', ok(b.commit()));
console.log(`\n${pass} passed, ${fail} failed`);await env.cleanup();process.exit(fail?1:0);
