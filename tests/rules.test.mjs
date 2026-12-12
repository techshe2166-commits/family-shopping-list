import {initializeTestEnvironment, assertSucceeds as ok, assertFails as no} from '@firebase/rules-unit-testing';
import {doc, getDoc, setDoc, updateDoc, writeBatch, serverTimestamp, arrayUnion, arrayRemove, increment, deleteField, FieldPath} from 'firebase/firestore';
import fs from 'fs';
const env = await initializeTestEnvironment({projectId:'demo-x', firestore:{rules:fs.readFileSync('firestore.rules','utf8'), host:'127.0.0.1', port:8085}});
const day = String(Math.floor(Date.now()/864e5));
const W = () => [new FieldPath('wc',day), increment(1)];
const db = u => env.authenticatedContext(u).firestore();
let pass=0, fail=0;
async function t(name, p){try{await p;pass++;console.log('✓',name)}catch(e){fail++;console.log('✗',name,String(e.message||e).slice(0,300))}}
const FID='famAAAAAAAAAAAA1';
async function create(u, fid){const d=db(u);const b=writeBatch(d);b.set(doc(d,'users',u),{fam:fid,mk:serverTimestamp()},{merge:true});
  b.set(doc(d,'families',fid),{wc:{[day]:1},members:[u],names:{[u]:'Tal'},items:{},areas:{},lists:{},order:[],hist:{},codes:{},buys:{},diet:[],budget:0,t:Date.now()});return b.commit()}
await t('create family with batch', create('alice',FID));
await t('second family within an hour fails', no(create('alice','famBBBBBBBBBBBB2')));
await t('create without users doc fails', no(setDoc(doc(db('bob'),'families','famCCCCCCCCCCCC3'),{members:['bob']})));
await t('create with junk field fails', no((()=>{const d=db('carl');const b=writeBatch(d);b.set(doc(d,'users','carl'),{fam:'famDDDDDDDDDDDD4',mk:serverTimestamp()});b.set(doc(d,'families','famDDDDDDDDDDDD4'),{members:['carl'],junk:'x'});return b.commit()})()));
const A=db('alice'), fr=doc(A,'families',FID);
await t('member adds item with counter', ok(updateDoc(fr,new FieldPath('items','p1'),{n:'חלב',q:1},...W())));
await t('member write without counter fails', no(updateDoc(fr,new FieldPath('items','p2'),{n:'x'})));
await t('counter reset fails', no(updateDoc(fr,new FieldPath('items','p2'),{n:'x'},new FieldPath('wc',day),1)));
await t('member writes dealAlerts fails', no(updateDoc(fr,'dealAlerts',{},...W())));
await t('member writes title too long fails', no(updateDoc(fr,'title','x'.repeat(200),...W())));
await t('member writes title ok', ok(updateDoc(fr,'title','הבית',...W())));
const big={};for(let i=0;i<501;i++)big['i'+i]={n:'a'};
await t('items over 500 fails', no(updateDoc(fr,'items',big,...W())));
await t('outsider cannot read', no(getDoc(doc(db('eve'),'families',FID))));
await t('outsider cannot join without invite', no((()=>{const d=db('eve');const b=writeBatch(d);b.set(doc(d,'users','eve'),{fam:FID,inv:'xxxxxxxxxxxxxxxxxxxx'},{merge:true});b.update(doc(d,'families',FID),'members',arrayUnion('eve'),new FieldPath('names','eve'),'Eve',...W());return b.commit()})()));
const CODE='abcdefghijklmnop1234';
await t('invite > 7 days fails', no(updateDoc(fr,'inv',{c:CODE,x:Date.now()+8*864e5},...W())));
await t('member creates invite', ok(updateDoc(fr,'inv',{c:CODE,x:Date.now()+7*864e5-36e5},...W())));
const join=(u,code)=>{const d=db(u);const b=writeBatch(d);b.set(doc(d,'users',u),{fam:FID,inv:code},{merge:true});b.update(doc(d,'families',FID),'members',arrayUnion(u),new FieldPath('names',u),u.toUpperCase(),...W());return b.commit()};
await t('wrong code fails', no(join('eve','zzzzzzzzzzzzzzzzzzzz')));
await t('bob joins with code', ok(join('bob',CODE)));
await t('dan joins with code', ok(join('dan',CODE)));
await t('bob reads', ok(getDoc(doc(db('bob'),'families',FID))));
const joinExtra=(u)=>{const d=db(u);const b=writeBatch(d);b.set(doc(d,'users',u),{fam:FID,inv:CODE},{merge:true});b.update(doc(d,'families',FID),'members',arrayUnion(u),new FieldPath('names',u),'F','title','hack',...W());return b.commit()};
await t('joiner touching other fields fails', no(joinExtra('fay')));
const B=doc(db('bob'),'families',FID);
await t('non-owner removing someone fails', no(updateDoc(B,'members',arrayRemove('dan'),...W())));
await t('non-owner adding random member fails', no(updateDoc(B,'members',arrayUnion('zed'),...W())));
await t('owner removes dan', ok(updateDoc(fr,'members',arrayRemove('dan'),new FieldPath('push','dan'),deleteField(),...W())));
await t('dan cannot read now', no(getDoc(doc(db('dan'),'families',FID))));
await t('bob leaves himself', ok(updateDoc(B,'members',arrayRemove('bob'),...W())));
await t('bob cannot read now', no(getDoc(doc(db('bob'),'families',FID))));
// expired invite
await env.withSecurityRulesDisabled(async c=>{await updateDoc(doc(c.firestore(),'families',FID),'inv',{c:CODE,x:Date.now()-1000})});
await t('expired invite fails', no(join('gil',CODE)));
// daily cap
await env.withSecurityRulesDisabled(async c=>{await updateDoc(doc(c.firestore(),'families',FID),new FieldPath('wc',day),3000)});
await t('write over daily cap fails', no(updateDoc(fr,'title','a',...W())));
await env.withSecurityRulesDisabled(async c=>{await updateDoc(doc(c.firestore(),'families',FID),'wc',{[day]:5,'100':3})});
await t('old day key pruned with write', ok(updateDoc(fr,'title','b',...W(),new FieldPath('wc','100'),deleteField())));
await t('yesterday counter allowed (offline)', ok(updateDoc(fr,'title','c',new FieldPath('wc',String(+day-1)),increment(1))));
await t('legacy family (no wc) write works', ok((async()=>{await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'families','famLLLLLLLLLLLL9'),{members:['lia'],names:{lia:'L'},items:{},dealAlerts:{a:1},oldKey:1})});return updateDoc(doc(db('lia'),'families','famLLLLLLLLLLLL9'),new FieldPath('items','x'),{n:'y'},...W())})()));
// users doc
await t('users junk field fails', no(setDoc(doc(A,'users','alice'),{fam:FID,x:1},{merge:true})));
await t('users read other fails', no(getDoc(doc(A,'users','bob'))));
await t('users set fam keeps mk ok', ok(setDoc(doc(A,'users','alice'),{fam:FID},{merge:true})));
await t('users fake mk fails', no(setDoc(doc(A,'users','alice'),{mk:serverTimestamp()},{merge:true})));
// prices
await env.withSecurityRulesDisabled(async c=>{await setDoc(doc(c.firestore(),'prices','haifa'),{a:1})});
await t('prices get ok', ok(getDoc(doc(A,'prices','haifa'))));
await t('prices write fails', no(setDoc(doc(A,'prices','haifa'),{a:2})));
await t('prices get signed-out fails', no(getDoc(doc(env.unauthenticatedContext().firestore(),'prices','haifa'))));
await t('hist read fails', no(getDoc(doc(A,'hist','haifa'))));
console.log(`\n${pass} passed, ${fail} failed`);await env.cleanup();process.exit(fail?1:0);
