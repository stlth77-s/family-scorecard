/* Live sharing. Each scorekeeper has one "room" with a long random id, carried in the link as
   ?room=…. Anyone with the link can watch; the device that created the room can write, and so can
   everyone else if the owner turns on shared scoring. Nobody signs in: Firebase gives each browser
   an anonymous id. index.html talks to this file through window.SYNC. */
{
const get=k=>{try{return localStorage.getItem(k)}catch{return null}},put=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const make=()=>Array.from(crypto.getRandomValues(new Uint8Array(24)),b=>"abcdefghjkmnpqrstuvwxyz23456789"[b%31]).join("");
const good=r=>/^[a-z0-9]{20,64}$/.test(r||"");
const asked=new URLSearchParams(location.search).get("room");
let mine=get("gn-myroom");if(!good(mine)){mine=make();put("gn-myroom",mine)}
const room=good(asked)?asked:asked==="new"?mine:good(get("gn-room"))?get("gn-room"):mine;
put("gn-room",room);
const base=location.origin==="null"?location.href.split(/[?#]/)[0]:location.origin+location.pathname;
history.replaceState(null,"",location.pathname+"?room="+room+location.hash);

const state={online:false,owner:null,open:false,uid:null};
const tell=()=>dispatchEvent(new Event("sync-state"));
const c=window.FIREBASE_CONFIG||{},set=!!(c.apiKey&&c.databaseURL);
/* Data from the room is untrusted: keep only the shapes the page expects. */
const num=x=>Number.isFinite(+x)?+x:0,id=x=>/^[\w-]{1,40}$/.test(x)?x:null,str=(x,n)=>String(x??"").slice(0,n);
function clean(g){if(!g||typeof g!=="object")return null;const rows=(o,f)=>Object.fromEntries(Object.entries(o||{}).filter(([k,v])=>/^r\d{1,3}$/.test(k)&&v&&typeof v==="object").map(([k,v])=>[k,Object.fromEntries(Object.entries(v).filter(([p])=>id(p)).map(([p,x])=>[p,f(x)]))]));
 const players=Object.values(g.players||{}).slice(0,12).filter(p=>id(p?.id)).map(p=>({id:p.id,name:str(p.name,18),c:Math.abs(num(p.c)|0),...(id(p.pid)?{pid:p.pid}:{})}));if(!players.length)return null;
 return{name:str(g.name,40),type:/^[a-z0-9]{1,12}$/.test(g.type)?g.type:"other",low:!!g.low,dealer:!!g.dealer,done:!!g.done,target:num(g.target),max:Math.min(999,Math.max(0,num(g.max)|0)),rounds:Math.min(999,Math.max(0,num(g.rounds)|0)),createdAt:num(g.createdAt),updatedAt:num(g.updatedAt),players,scores:rows(g.scores,num),phases:rows(g.phases,x=>x?1:0)}}
const err=e=>({code:/permission/i.test((e?.code||"")+(e?.message||""))?"invalid_argument":"unavailable",message:String(e?.message||e)});
/* Writes show at once and are sent when the connection returns, so don't hold the page up offline. */
const settle=p=>Promise.race([p.catch(e=>{throw err(e)}),new Promise(r=>setTimeout(r,5000))]);

let ready=null;
async function connect(){
 if(!set||!window.firebase)return null;
 try{
  const app=firebase.initializeApp(c),auth=app.auth(),db=app.database();
  if(window.FIREBASE_EMULATOR)window.FIREBASE_EMULATOR(auth,db);
  const root=db.ref("rooms/"+room);
  db.ref(".info/connected").on("value",s=>{state.online=!!s.val();tell()});
  auth.onAuthStateChanged(u=>{state.uid=u?.uid||null;tell()});
  /* Watching needs no id, so a failed sign-in only blocks scoring. */
  const signed=auth.setPersistence("local").catch(()=>{}).then(()=>new Promise(r=>{const off=auth.onAuthStateChanged(u=>{off();r(u)})})).then(u=>u||auth.signInAnonymously()).catch(e=>console.error("Anonymous sign-in failed. Is it enabled in Firebase?",e));
  root.child("owner").on("value",s=>{state.owner=s.val();tell()},()=>{});
  root.child("open").on("value",s=>{state.open=s.val()===true;tell()},()=>{});
  /* The first score written to a new room claims it. */
  const late=()=>new Promise((_,no)=>setTimeout(()=>no({code:"unavailable"}),6000));
  const claim=()=>Promise.race([claiming(),late()]),claiming=async()=>{if(state.uid&&state.owner)return;await signed;if(!state.uid)throw{code:"unavailable"};if(!state.owner){const s=await root.child("owner").get();if(!s.exists())await root.child("owner").set(state.uid)}};
  SYNC.setOpen=async v=>{try{await claim();await settle(root.child("open").set(!!v));return true}catch{return false}};
  const game=i=>root.child("games/"+i);
  const flat=(o,p="",out={})=>{for(const k in o){const v=o[k];if(v&&typeof v==="object"&&!Array.isArray(v))flat(v,p+k+"/",out);else out[p+k]=v}return out};
  return{
   doc:p=>{const i=p.split("/")[1];return{
    set:async d=>{await claim().catch(e=>{throw err(e)});return settle(game(i).set(d))},
    update:async d=>{await claim().catch(e=>{throw err(e)});return settle(game(i).update(flat(d)))},
    delete:async()=>{await claim().catch(e=>{throw err(e)});return settle(game(i).remove())}}},
   collection:()=>({onSnapshot:(next,bad)=>{root.child("games").on("value",s=>{const docs=[];s.forEach(x=>{const g=clean(x.val());if(g&&id(x.key))docs.push({id:x.key,data:()=>g})});next({docs,metadata:{fromCache:false}})},e=>bad?.(err(e)))}})}
 }catch(e){console.error(e);return null}}
window.SYNC={set,state,room,link:base+"?room="+room,own:base+"?room=new",isMine:()=>state.owner?state.owner===state.uid:room===mine,
 canWrite:()=>!state.owner||state.open||state.owner===state.uid,db:()=>ready??=connect(),setOpen:async()=>false};
}
