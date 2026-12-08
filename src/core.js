(function(root){
"use strict";
const STORAGE_KEY="cyberlearn.attempts.v1";
function normaliseAttempts(value){if(!Array.isArray(value))return [];return value.filter(x=>x&&typeof x==="object"&&typeof x.questionId==="string"&&typeof x.answer==="string").map(x=>({id:String(x.id||""),questionId:x.questionId,answer:x.answer.slice(0,20000),score:Number.isInteger(x.score)&&x.score>=1&&x.score<=5?x.score:null,review:!!x.review,date:typeof x.date==="string"?x.date:""}));}
function readAttempts(store){try{return normaliseAttempts(JSON.parse(store.getItem(STORAGE_KEY)||"[]"));}catch{return [];}}
function writeAttempts(store,attempts){store.setItem(STORAGE_KEY,JSON.stringify(normaliseAttempts(attempts)));}
function getStats(attempts){const rated=attempts.filter(a=>a.score!==null);return{attempts:attempts.length,average:rated.length?Math.round(rated.reduce((n,a)=>n+a.score,0)/rated.length*10)/10:null,review:new Set(attempts.filter(a=>a.review).map(a=>a.questionId)).size};}
function elapsed(seconds){const n=Math.max(0,Math.floor(seconds));return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0");}
function categories(questions){return [...new Set(questions.map(q=>q.category))];}
root.CyberLearnCore={STORAGE_KEY,normaliseAttempts,readAttempts,writeAttempts,getStats,elapsed,categories};
})(typeof window!=="undefined"?window:globalThis);