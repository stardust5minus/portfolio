import React from "react"
import {createPortal} from 'react-dom'
import './phone.css'
import appIcon from './whereabouts-icon.svg'
import {WhereApp,seedItems,ItemVisual} from './Where.jsx'

const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches
function useNow(step=1000){const [now,setNow]=React.useState(()=>new Date());React.useEffect(()=>{const t=setInterval(()=>setNow(new Date()),step);return()=>clearInterval(t)},[step]);return now}
const fmtTime=d=>d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}).replace(/\s?[AP]M/i,'')
const fmtDate=d=>d.toLocaleDateString([],{weekday:'long',month:'long',day:'numeric'})

const APPS=[
 ['where','Whereabouts','#1d2b4d','⌕'],['photos','Photos','#20242e','✿'],['clock','Clock','#101014','◷'],['weather','Weather','#1c3a5e','☀'],
 ['calendar','Calendar','#f5f5f7','27'],['notes','Notes','#2a2a1e','≡'],['music','Music','#3d1626','♪'],['maps','Maps','#16301f','⌖'],
 ['messages','Messages','#123d22','◍'],['mail','Mail','#173a63','✉'],['settings','Settings','#2c2c30','⚙'],['luma','Luma','#0b0d13','✳'],
 ['camera','Camera','#2c2c30','◎'],['compass','Compass','#f5f5f7','✦'],['health','Health','#f5f5f7','♥'],['wallet','Wallet','#101014','▭'],
]
const DOCK=['where','photos','messages','music']
const WALLS=[['orbit','Orbit','#171233','#07070d'],['dusk','Dusk','#3a1d3d','#0d0714'],['deep','Deep sea','#0d2b3d','#050b10']]

function Stars({wall,lock}){
 const stars=React.useMemo(()=>Array.from({length:110},(_,i)=>({x:(i*37.7+13)%100,y:(i*53.3+7)%100,r:(i%3)*.45+.5,o:.18+(i%5)*.13})),[])
 return <div className="phWall" style={{background:`radial-gradient(ellipse 130% 62% at 50% -8%,${wall[2]},transparent 62%),radial-gradient(ellipse 100% 50% at 85% 108%,#3a2b6e99,transparent 65%),radial-gradient(ellipse 80% 40% at 8% 72%,#1d2b5e66,transparent 60%),linear-gradient(180deg,${wall[3]},#05050a)`}} aria-hidden="true">
  <svg viewBox="0 0 100 200" preserveAspectRatio="none">{stars.map((s,i)=><circle key={i} cx={s.x} cy={s.y*2} r={s.r/2.6} fill="#e6ecff" opacity={s.o}/>)}</svg>
  <i className="phOrbitRing"/><i className="phOrbitRing r2"/>
  {lock&&<i className="phMoon"/>}
 </div>
}

function ClockApp(){const now=useNow(200);const s=now.getSeconds()+now.getMilliseconds()/1000,m=now.getMinutes()+s/60,h=(now.getHours()%12)+m/60
 return <div className="phAppPage"><p className="phKicker">CLOCK</p><h3>{fmtTime(now)}</h3>
 <svg className="phClockFace" viewBox="0 0 200 200" role="img" aria-label={'Analog clock showing '+fmtTime(now)}>
  <circle cx="100" cy="100" r="92" fill="none" stroke="#ffffff2e"/>
  {Array.from({length:12},(_,i)=><line key={i} x1="100" y1="16" x2="100" y2={i%3?24:30} stroke="#a7a7ad" transform={`rotate(${i*30} 100 100)`}/>)}
  <line x1="100" y1="100" x2="100" y2="52" stroke="#f5f5f7" strokeWidth="5" strokeLinecap="round" transform={`rotate(${h*30} 100 100)`}/>
  <line x1="100" y1="100" x2="100" y2="34" stroke="#f5f5f7" strokeWidth="3" strokeLinecap="round" transform={`rotate(${m*6} 100 100)`}/>
  <line x1="100" y1="112" x2="100" y2="28" stroke="#91eeff" strokeWidth="1.6" transform={`rotate(${s*6} 100 100)`}/>
  <circle cx="100" cy="100" r="4" fill="#91eeff"/></svg>
 <p className="phNote">{fmtDate(now)} · your real time</p></div>}

function WeatherApp(){return <div className="phAppPage"><p className="phKicker">WEATHER · SIMULATED</p><h3>Davis</h3>
 <p className="phBigTemp">54°</p><p className="phNote">Clear night · H 61° L 43°</p>
 <div className="phRows">{[['Now','54°'],['10 PM','52°'],['11 PM','50°'],['12 AM','48°'],['1 AM','46°']].map(([t,v])=><div key={t}><span>{t}</span><i/><b>{v}</b></div>)}</div>
 <p className="phNote">Sample forecast.</p></div>}

function CalendarApp(){const now=useNow(60000);const y=now.getFullYear(),mo=now.getMonth(),first=new Date(y,mo,1).getDay(),days=new Date(y,mo+1,0).getDate()
 return <div className="phAppPage"><p className="phKicker">CALENDAR</p><h3>{now.toLocaleDateString([],{month:'long'})}</h3>
 <div className="phCal">{['S','M','T','W','T','F','S'].map((d,i)=><span key={i} className="phCalHead">{d}</span>)}
 {Array.from({length:first},(_,i)=><span key={'e'+i}/>)}
 {Array.from({length:days},(_,i)=><span key={i} className={i+1===now.getDate()?'today':''}>{i+1}</span>)}</div></div>}

function NotesApp(){const [note,setNote]=React.useState(()=>{try{return localStorage.getItem('phone.note')||'Portfolio ideas\n— publish when ready\n— ask about the lens expression'}catch{return''}})
 return <div className="phAppPage"><p className="phKicker">NOTES</p><h3>Scratchpad</h3>
 <textarea className="phNoteArea" value={note} aria-label="Note text" onChange={e=>{setNote(e.target.value);try{localStorage.setItem('phone.note',e.target.value)}catch{}}}/>
 <p className="phNote">Saved in this browser.</p></div>}

function MusicApp(){const [playing,setPlaying]=React.useState(false),[pos,setPos]=React.useState(38)
 React.useEffect(()=>{if(!playing)return;const t=setInterval(()=>setPos(p=>(p+1)%214),1000);return()=>clearInterval(t)},[playing])
 return <div className="phAppPage phMusic"><p className="phKicker">MUSIC · SIMULATED</p>
 <div className={'phAlbum'+(playing?' spinning':'')} aria-hidden="true"><i/></div>
 <h3>Starlight, Held</h3><p className="phNote">The Orbit Sessions</p>
 <div className="phProgress"><i style={{width:(pos/214*100)+'%'}}/></div>
 <p className="phNote">{Math.floor(pos/60)}:{String(pos%60).padStart(2,'0')} / 3:34</p>
 <button className="phPlayBtn" onClick={()=>setPlaying(p=>!p)} aria-label={playing?'Pause':'Play'}>{playing?'❚❚':'▶'}</button></div>}

function MapsApp(){return <div className="phAppPage"><p className="phKicker">MAPS · ILLUSTRATED</p><h3>Davis</h3>
 <svg className="phMap" viewBox="0 0 300 340" role="img" aria-label="Illustrated street map of Davis">
  <rect width="300" height="340" fill="#0e1a14"/>
  {[40,110,180,250].map(x=><path key={x} d={`M${x} 0 V340`} stroke="#ffffff22" strokeWidth="10"/>)}
  {[60,140,220,300].map(y=><path key={y} d={`M0 ${y} H300`} stroke="#ffffff22" strokeWidth="10"/>)}
  <path d="M0 320 C90 280 200 300 300 250" stroke="#2b5a7a" strokeWidth="16" fill="none" opacity=".7"/>
  <circle cx="150" cy="140" r="26" fill="#91eeff" opacity=".14"/><circle cx="150" cy="140" r="6" fill="#91eeff"/>
  <text x="162" y="136" fill="#d6d6da" fontSize="12">You are here</text>
  <text x="52" y="52" fill="#86868b" fontSize="11">Downtown</text><text x="196" y="232" fill="#86868b" fontSize="11">Arboretum</text></svg>
 <p className="phNote">Illustrated map · Demo only</p></div>}

function MessagesApp(){return <div className="phAppPage"><p className="phKicker">MESSAGES · SIMULATED</p><h3>Jane</h3>
 <div className="phThread"><p className="them">Found your passport?</p><p className="me">Second drawer. Whereabouts remembered.</p><p className="them">of course it did</p></div></div>}

function MailApp(){return <div className="phAppPage"><p className="phKicker">MAIL · SIMULATED</p><h3>Inbox</h3>
 <div className="phRows">{[['Whereabouts','Your passport expires in 6 months'],['Luma','Your concept order is on its way'],['Ferreira Lab','Session schedule for next week']].map(([f,s])=><div key={f}><span><b>{f}</b><br/><small>{s}</small></span></div>)}</div></div>}

function PhotosApp({items}){const [openId,setOpenId]=React.useState(null);const open=items.find(x=>x.id===openId)
 if(open)return <div className="phAppPage"><button className="phBack" onClick={()=>setOpenId(null)}>← All photos</button>
  <ItemVisual item={open} label={open.name+' in '+open.place}/><h3 className="phPhotoTitle">{open.name}</h3>
  <p className="phNote">{open.place} · {open.when}</p><p className="phNote">Saved by Whereabouts — same photo, same memory.</p></div>
 return <div className="phAppPage"><p className="phKicker">PHOTOS</p><h3>Library</h3>
 <div className="phPhotoGrid">{items.map(x=><button key={x.id} onClick={()=>setOpenId(x.id)} aria-label={'Open photo of '+x.name}><ItemVisual item={x} label=""/></button>)}</div>
 <p className="phNote">Everything you snap in Whereabouts lands here too.</p></div>}

function SettingsApp({wall,setWall,brightness,setBrightness}){return <div className="phAppPage"><p className="phKicker">SETTINGS</p><h3>Display</h3>
 <p className="phFieldLabel">Wallpaper</p>
 <div className="phChips">{WALLS.map(w=><button key={w[0]} aria-pressed={wall[0]===w[0]} onClick={()=>setWall(w)}>{w[1]}</button>)}</div>
 <p className="phFieldLabel">Brightness</p>
 <input className="phSlider" type="range" min="25" max="100" value={brightness} aria-label="Screen brightness" onChange={e=>setBrightness(+e.target.value)}/>
 <p className="phNote">This really dims the phone. Try the control center too — pull down from the top right.</p></div>}

function AppIcon({id,now}){
 if(id==='where')return <img src={appIcon} alt=""/>
 const h=(now.getHours()%12)+now.getMinutes()/60,m=now.getMinutes()
 const petals=['#f6c945','#f08a24','#e5484d','#d6409f','#8e4ec6','#3e63dd','#12a594','#46a758']
 const G={
 photos:<><rect width="60" height="60" fill="#fff"/>{petals.map((c,i)=><ellipse key={i} cx="30" cy="19" rx="6.5" ry="11" fill={c} opacity=".82" transform={`rotate(${i*45} 30 30)`}/>)}</>,
 clock:<><rect width="60" height="60" fill="#000"/><circle cx="30" cy="30" r="21" fill="#fff"/>{Array.from({length:12},(_,i)=><line key={i} x1="30" y1="12.5" x2="30" y2="15.5" stroke="#000" strokeWidth="1.6" transform={`rotate(${i*30} 30 30)`}/>)}<line x1="30" y1="30" x2="30" y2="19" stroke="#000" strokeWidth="3.4" strokeLinecap="round" transform={`rotate(${h*30} 30 30)`}/><line x1="30" y1="30" x2="30" y2="15" stroke="#000" strokeWidth="2.4" strokeLinecap="round" transform={`rotate(${m*6} 30 30)`}/><line x1="30" y1="34" x2="30" y2="14" stroke="#f08a24" strokeWidth="1.4" transform={`rotate(${now.getSeconds()*6} 30 30)`}/><circle cx="30" cy="30" r="2" fill="#000"/></>,
 weather:<><defs><linearGradient id="wg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#3a7bd5"/><stop offset="1" stopColor="#1c4e9e"/></linearGradient></defs><rect width="60" height="60" fill="url(#wg)"/><circle cx="23" cy="23" r="9" fill="#ffd60a"/><path d="M20 44a8 8 0 0 1 1-15.9A11 11 0 0 1 42 25a8.5 8.5 0 0 1-1 19Z" fill="#fff"/></>,
 calendar:<><rect width="60" height="60" fill="#fff"/><text x="30" y="19" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#e5484d" fontFamily="system-ui">{now.toLocaleDateString([],{weekday:'short'}).toUpperCase()}</text><text x="30" y="47" textAnchor="middle" fontSize="27" fontWeight="300" fill="#111" fontFamily="system-ui">{now.getDate()}</text></>,
 notes:<><rect width="60" height="60" fill="#fff"/><rect width="60" height="17" fill="#f6c945"/>{[26,34,42].map(y=><rect key={y} x="12" y={y} width="36" height="3" rx="1.5" fill="#c9c9ce"/>)}</>,
 music:<><rect width="60" height="60" fill="#fff"/><path d="M39 14v24.5a7.5 7.5 0 1 1-3-6V20l-13 3v17.5a7.5 7.5 0 1 1-3-6V18Z" fill="#fa2d48"/></>,
 maps:<><rect width="60" height="60" fill="#e8f3e4"/><path d="M0 42 C18 34 34 40 60 26 V60 H0Z" fill="#bfe3b4"/><path d="M0 12 C20 20 40 14 60 22 L60 0 H0Z" fill="#a8d8f0"/><path d="M8 60 L26 18 L40 60 M0 34 H60" stroke="#fff" strokeWidth="6" fill="none"/><path d="M8 60 L26 18 L40 60" stroke="#f6c945" strokeWidth="2.4" fill="none"/><path d="M42 12a8 8 0 1 1-16 0c0 6 8 13 8 13s8-7 8-13Z" fill="#e5484d"/><circle cx="34" cy="12" r="3" fill="#fff"/></>,
 messages:<><defs><linearGradient id="mg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#65d95e"/><stop offset="1" stopColor="#12b76a"/></linearGradient></defs><rect width="60" height="60" fill="url(#mg)"/><path d="M30 12a17 13.5 0 1 0 10 24.5L44 44l-1.5-6.5A17 13.5 0 0 0 30 12Z" fill="#fff"/></>,
 mail:<><defs><linearGradient id="eg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#4aa8ff"/><stop offset="1" stopColor="#1c5fd6"/></linearGradient></defs><rect width="60" height="60" fill="url(#eg)"/><rect x="10" y="18" width="40" height="25" rx="4" fill="#fff"/><path d="M11 20l19 13 19-13" stroke="#1c5fd6" strokeWidth="2.6" fill="none"/></>,
 settings:<><defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e8e8ec"/><stop offset="1" stopColor="#b9b9c2"/></linearGradient></defs><rect width="60" height="60" fill="url(#sg)"/>{[0,60,120].map(a=><rect key={a} x="26.5" y="11" width="7" height="38" rx="3" fill="#55565e" transform={`rotate(${a} 30 30)`}/>)}<circle cx="30" cy="30" r="11" fill="#6e6f78"/><circle cx="30" cy="30" r="5" fill="#d8d8de"/></>,
 luma:<><rect width="60" height="60" fill="#0d1220"/><circle cx="30" cy="30" r="19" fill="none" stroke="#ffffff44" strokeWidth="1.6"/><path d="M13 34 Q21.5 27 30 34 T47 34 V47 H13Z" fill="#91eeff" opacity=".75"/><path d="M13 39 Q21.5 32 30 39 T47 39 V47 H13Z" fill="#5a7bd6" opacity=".8"/></>,
 camera:<><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f2f2f5"/><stop offset="1" stopColor="#c6c6ce"/></linearGradient></defs><rect width="60" height="60" fill="url(#cg)"/><rect x="9" y="20" width="42" height="26" rx="6" fill="#3a3a40"/><rect x="22" y="15" width="16" height="7" rx="3" fill="#3a3a40"/><circle cx="30" cy="33" r="9" fill="#111"/><circle cx="30" cy="33" r="5.5" fill="#2b4a6e"/><circle cx="27.5" cy="30.5" r="1.8" fill="#bfe0ff"/></>,
 compass:<><rect width="60" height="60" fill="#fff"/><circle cx="30" cy="30" r="21" fill="#111"/><path d="M30 14 L35 30 L30 46 L25 30Z" fill="#e5484d"/><path d="M30 46 L25 30 L30 14 L35 30Z" fill="#fff" opacity=".92"/><circle cx="30" cy="30" r="2.4" fill="#111"/></>,
 health:<><rect width="60" height="60" fill="#fff"/><path d="M30 47C14 35 12 26 17 19c4-5.5 11-5 13 .5C32 14 39 13.5 43 19c5 7 3 16-13 28Z" fill="#fa2d48"/></>,
 wallet:<><rect width="60" height="60" fill="#101014"/><rect x="13" y="14" width="34" height="9" rx="3" fill="#f6c945"/><rect x="13" y="21" width="34" height="9" rx="3" fill="#46a758"/><rect x="13" y="28" width="34" height="9" rx="3" fill="#3e63dd"/><rect x="13" y="35" width="34" height="12" rx="3" fill="#e5484d"/></>,
 }
 return <svg viewBox="0 0 60 60" aria-hidden="true">{G[id]}</svg>
}


function CameraApp({openWhere}){return <div className="phAppPage phCamera"><p className="phKicker">CAMERA</p>
 <div className="phViewfinder" aria-hidden="true"><i className="c tl"/><i className="c tr"/><i className="c bl"/><i className="c br"/><span className="phFocusBox"/></div>
 <p className="phNote">For remembering where things are, Whereabouts uses this camera better.</p>
 <button className="phPlayBtn phCamBtn" onClick={openWhere} aria-label="Snap in Whereabouts">◎</button></div>}
function CompassApp(){return <div className="phAppPage"><p className="phKicker">COMPASS</p><h3>Northwest</h3>
 <svg className="phClockFace" viewBox="0 0 200 200" role="img" aria-label="Compass pointing northwest"><circle cx="100" cy="100" r="92" fill="none" stroke="#ffffff2e"/>
 {Array.from({length:36},(_,i)=><line key={i} x1="100" y1="14" x2="100" y2={i%9?20:26} stroke="#a7a7ad" transform={`rotate(${i*10} 100 100)`}/>)}
 <g transform="rotate(-38 100 100)"><path d="M100 26 L112 100 L100 174 L88 100Z" fill="#e5484d"/><path d="M100 174 L88 100 L100 26 L112 100Z" fill="#f5f5f7" opacity=".9"/></g>
 <text x="100" y="48" textAnchor="middle" fill="#f5f5f7" fontSize="17" fontWeight="600">N</text></svg>
 <p className="phNote">Davis, California · simulated heading.</p></div>}
function HealthApp(){return <div className="phAppPage"><p className="phKicker">HEALTH · SIMULATED</p><h3>Today</h3>
 <div className="phRows">{[['Steps','8,412'],['Walking distance','5.9 km'],['Sleep','7 h 12 min'],['Resting heart rate','62 bpm']].map(([k,v])=><div key={k}><span>{k}</span><i/><b>{v}</b></div>)}</div>
 <p className="phNote">Illustrative numbers for the concept phone.</p></div>}
function WalletApp(){return <div className="phAppPage"><p className="phKicker">WALLET · SIMULATED</p><h3>Cards</h3>
 <div className="phCards">{[['Luma Card','#1d2b4d'],['Transit','#123d22'],['Library','#3d1626']].map(([n,c])=><div key={n} style={{background:`linear-gradient(135deg,${c},#0b0d13)`}}><b>{n}</b><small>•••• 2027</small></div>)}</div>
 <p className="phNote">Concept cards only — nothing real lives here.</p></div>}

export default function Phone(){
 const [direct,setDirect]=React.useState(()=>location.hash==='#app'&&matchMedia('(max-width: 760px)').matches)
 React.useEffect(()=>{
  const mobile=matchMedia('(max-width: 760px)')
  const sync=()=>setDirect(mobile.matches&&location.hash==='#app')
  mobile.addEventListener('change',sync)
  window.addEventListener('hashchange',sync)
  return ()=>{mobile.removeEventListener('change',sync);window.removeEventListener('hashchange',sync)}
 },[])
 const now=useNow(1000)
 const [screen,setScreen]=React.useState(()=>{try{return localStorage.getItem('phone.screen.v1')==='lock'?'lock':'home'}catch{return 'home'}})
 const [app,setApp]=React.useState(()=>{try{return localStorage.getItem('phone.app.v1')||'where'}catch{return 'where'}})
 const [opening,setOpening]=React.useState(null)
 const [items,setItems]=React.useState(()=>{try{const p=JSON.parse(localStorage.getItem('whereabouts.items.v1'));return Array.isArray(p)&&p.every(x=>x&&x.id&&x.name&&x.place&&x.kind)?p:seedItems}catch{return seedItems}})
 const [order,setOrder]=React.useState(()=>{try{const x=JSON.parse(localStorage.getItem('phone.order.v1'));return Array.isArray(x)&&x.length===APPS.length&&x.every(id=>APPS.some(a=>a[0]===id))?x:APPS.map(a=>a[0])}catch{return APPS.map(a=>a[0])}})
 const [edit,setEdit]=React.useState(false)
 const [overlay,setOverlay]=React.useState(null)
 const [brightness,setBrightness]=React.useState(()=>{try{return Number(localStorage.getItem('phone.brightness.v1'))||100}catch{return 100}})
 const [volume,setVolume]=React.useState(()=>{try{return Number(localStorage.getItem('phone.volume.v1'))||60}catch{return 60}})
 const [volHud,setVolHud]=React.useState(false)
 const [island,setIsland]=React.useState('')
 const [wall,setWall]=React.useState(()=>{try{return WALLS.find(w=>w[0]===localStorage.getItem('phone.wall.v1'))||WALLS[0]}catch{return WALLS[0]}})
 const backRef=React.useRef(null)
 const pressTimer=React.useRef(null)
 const drag=React.useRef(null)
 React.useEffect(()=>{try{localStorage.setItem('whereabouts.items.v1',JSON.stringify(items))}catch{}},[items])
 React.useEffect(()=>{try{localStorage.setItem('phone.screen.v1',screen);if(app)localStorage.setItem('phone.app.v1',app);localStorage.setItem('phone.order.v1',JSON.stringify(order));localStorage.setItem('phone.brightness.v1',String(brightness));localStorage.setItem('phone.volume.v1',String(volume));localStorage.setItem('phone.wall.v1',wall[0])}catch{}},[screen,app,order,brightness,volume,wall])
 React.useEffect(()=>{if(screen!=='boot')return;const t=setTimeout(()=>setScreen('lock'),1900);return()=>clearTimeout(t)},[screen])
 React.useEffect(()=>{if(!island)return;const t=setTimeout(()=>setIsland(''),2600);return()=>clearTimeout(t)},[island])
 React.useEffect(()=>{if(!volHud)return;const t=setTimeout(()=>setVolHud(false),1400);return()=>clearTimeout(t)},[volHud,volume])

 const appMeta=id=>APPS.find(a=>a[0]===id)
 function openApp(id){if(edit)return;if(id==='luma'){location.href='?project=luma&store=1';return}
  setOpening(id);setApp(id);setScreen('app');setTimeout(()=>setOpening(null),reduced()?0:420)}
 function goHome(){setScreen('home');setApp(null);setOverlay(null);setEdit(false)}
 function lock(){setScreen('lock');setOverlay(null);setEdit(false)}
 function wake(){if(screen==='lock')return;setScreen('lock')}
 function power(){screen==='lock'?setScreen(app?'app':'home'):lock()}
 function bumpVolume(d){setVolume(v=>Math.max(0,Math.min(100,v+d)));setVolHud(true)}

 function onPointerDown(e){drag.current={x:e.clientX,y:e.clientY,zone:e.currentTarget.dataset.zone}}
 function onPointerUp(e){const d=drag.current;drag.current=null;if(!d)return
  const dx=e.clientX-d.x,dy=e.clientY-d.y
  if(d.zone==='homebar'&&dy<-36){if(screen==='lock')setScreen('home');else goHome()}
  else if(d.zone==='lock'&&dy<-46)setScreen('home')
  else if(d.zone==='status'&&dy>36)setOverlay(d.x>e.currentTarget.getBoundingClientRect().left+e.currentTarget.offsetWidth*.62?'control':'notif')
  else if(d.zone==='edge'&&dx>52&&app==='where'){if(backRef.current&&backRef.current())return;goHome()}
  else if(overlay&&dy<-36)setOverlay(null)}

 function iconButton(id){
  const [,name,color,glyph]=appMeta(id)
  return <button key={id} className={'phIcon'+(edit?' jiggle':'')} data-app={id} aria-label={'Open '+name}
   draggable={edit}
   onDragStart={e=>e.dataTransfer.setData('text/plain',id)}
   onDragOver={e=>{if(edit)e.preventDefault()}}
   onDrop={e=>{e.preventDefault();const from=e.dataTransfer.getData('text/plain');if(!from||from===id)return
    setOrder(o=>{const n=o.filter(x=>x!==from);n.splice(n.indexOf(id),0,from);return n})}}
   onPointerDown={()=>{pressTimer.current=setTimeout(()=>{if(screen==='home')setEdit(true)},560)}}
   onPointerUp={()=>clearTimeout(pressTimer.current)} onPointerLeave={()=>clearTimeout(pressTimer.current)}
   onClick={()=>openApp(id)}>
   <span className="phIconTile"><AppIcon id={id} now={now}/></span>
   <span className="phIconName">{name}</span></button>}

 const topItem=[...items].sort((a,b)=>b.looked-a.looked)[0]
 const notifs=[
  ['Whereabouts','Passport expires in 6 months — it is in the desk drawer, second layer.','now'],
  ['Whereabouts','Keys have been looked for 14 times this month. A hook by the door?','2h'],
 ]

 if(direct)return createPortal(<div className="phWrap whDirect">
  <div className="whDirectBar"><a href="#where-story">‹ Case study</a><strong>Whereabouts</strong></div>
  <div className="phAppHost"><WhereApp items={items} setItems={setItems} initialTab="find"/></div>
 </div>,document.body)
 return <div className="phWrap">
  <div className="phPhone" role="region" aria-label="Simulated Luma phone running Whereabouts">
   <i className="phSeams" aria-hidden="true"/>
  <button className="phSideBtn volUp" aria-label="Volume up" onClick={()=>bumpVolume(10)}/>
  <button className="phSideBtn volDown" aria-label="Volume down" onClick={()=>bumpVolume(-10)}/>
  <button className="phSideBtn power" aria-label={screen==='lock'?'Wake phone':'Lock phone'} onClick={power}/>
   <div className="phScreen" style={{filter:`brightness(${brightness/100})`}}>
    {screen==='boot'&&<button className="phBoot" onClick={()=>setScreen('lock')} aria-label="Skip boot animation">
      <svg viewBox="0 0 100 100" className="phBootMark" aria-hidden="true">
       <circle cx="50" cy="50" r="34" fill="none" stroke="#ffffff38"/>
       <path className="phWave w1" d="M18 54 Q34 44 50 54 T82 54 V82 H18 Z" fill="#91eeff" opacity=".55"/>
       <path className="phWave w2" d="M18 60 Q34 50 50 60 T82 60 V82 H18 Z" fill="#5a7bd6" opacity=".6"/>
      </svg><span>Luma</span></button>}

    {screen!=='boot'&&<>
     <div className="phStatus" data-zone="status" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      <span className="phStatusTime">{fmtTime(now)}</span>
      <span className={'phIsland'+(island?' expanded':'')} role="status">{island||''}</span>
      <span className="phStatusIcons" aria-hidden="true"><svg viewBox="0 0 64 14"><g fill="#f5f5f7"><rect x="0" y="9" width="3" height="4" rx="1"/><rect x="5" y="6.5" width="3" height="6.5" rx="1"/><rect x="10" y="4" width="3" height="9" rx="1"/><rect x="15" y="1.5" width="3" height="11.5" rx="1" opacity=".35"/></g><path d="M24 8.5a8 8 0 0 1 11 0M26.5 11a4.5 4.5 0 0 1 6 0" stroke="#f5f5f7" strokeWidth="1.8" fill="none" strokeLinecap="round"/><circle cx="29.5" cy="13" r="1.1" fill="#f5f5f7"/><rect x="42" y="2.5" width="18" height="9" rx="3" fill="none" stroke="#ffffff66"/><rect x="43.5" y="4" width="12" height="6" rx="1.6" fill="#f5f5f7"/><path d="M62 5.5v3a1.8 1.8 0 0 0 0-3Z" fill="#ffffff66"/></svg></span>
     </div>

     {screen==='lock'&&<div className="phLock" data-zone="lock" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      <Stars wall={wall} lock/>
      <div className="phLockClock"><p>{fmtDate(now)}</p><h3>{fmtTime(now)}</h3></div>
      <div className="phNotifs">{notifs.map(([from,text,when],i)=>
       <button key={i} className="phNotif" onClick={()=>{setScreen('home');openApp('where')}}>
        <img className="phNotifIcon" src={appIcon} alt=""/><span className="phNotifBody"><span className="phNotifHead"><b>{from}</b><small>{when}</small></span><span>{text}</span></span></button>)}</div>
      <button className="phUnlock" onClick={()=>setScreen('home')}>Swipe up to open</button>
     </div>}

     {screen==='home'&&<div className="phHome">
      <Stars wall={wall}/>
      {edit&&<button className="phDone" onClick={()=>setEdit(false)}>Done</button>}
      <div className="phWidgets">
       <button className="phWidget phWidgetWhere" onClick={()=>openApp('where')} aria-label="Open Whereabouts">
        <span className="phWidgetHead"><img src={appIcon} alt=""/><b>Whereabouts</b></span>
        <strong>{topItem?topItem.name+' · '+topItem.place:'Nothing saved yet'}</strong>
        <small>{topItem?'Looked for '+topItem.looked+' times — tap to find it':'Snap your first item'}</small>
       </button>
       <button className="phWidget phWidgetWeather" onClick={()=>openApp('weather')} aria-label="Open Weather">
        <span className="phWidgetHead"><b>Davis</b></span>
        <strong>54°</strong><small>Clear night<br/>H 61° L 43°</small>
       </button>
      </div>
      <div className="phGrid">{order.filter(id=>!DOCK.includes(id)).map(iconButton)}</div>
      <button className="phWidget phWidgetMemories" onClick={()=>openApp('photos')} aria-label="Open Photos memories">
       <span className="phWidgetHead"><b>Memories</b><small>Photos</small></span>
       <span className="phMemoryStrip">{items.slice(0,4).map(x=><ItemVisual key={x.id} item={x} label=""/>)}</span>
      </button>
      <div className="phPageDots" aria-hidden="true"><i className="on"/><i/></div>
      <div className="phDock">{DOCK.map(iconButton)}</div>
     </div>}

     {screen==='app'&&<div className={'phAppHost'+(opening?' opening':'')} data-zone="edge" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      {app==='where'&&<WhereApp items={items} setItems={setItems} backRef={backRef} initialTab="find"
        onSaved={(name,place)=>setIsland('✓ Saved · '+name+' · '+place)}/>}
      {app==='photos'&&<PhotosApp items={items}/>}
      {app==='clock'&&<ClockApp/>}
      {app==='weather'&&<WeatherApp/>}
      {app==='calendar'&&<CalendarApp/>}
      {app==='notes'&&<NotesApp/>}
      {app==='music'&&<MusicApp/>}
      {app==='maps'&&<MapsApp/>}
      {app==='messages'&&<MessagesApp/>}
      {app==='mail'&&<MailApp/>}
      {app==='camera'&&<CameraApp openWhere={()=>openApp('where')}/>}
      {app==='compass'&&<CompassApp/>}
      {app==='health'&&<HealthApp/>}
      {app==='wallet'&&<WalletApp/>}
      {app==='settings'&&<SettingsApp wall={wall} setWall={setWall} brightness={brightness} setBrightness={setBrightness}/>}
     </div>}

     {overlay&&<div className="phOverlay" data-zone="overlay" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      {overlay==='notif'?<><p className="phKicker">NOTIFICATIONS</p>
        {notifs.map(([from,text,when],i)=><div key={i} className="phNotif static"><span className="phNotifHead"><b>{from}</b><small>{when}</small></span><span>{text}</span></div>)}
        <button className="phOverlayClose" onClick={()=>setOverlay(null)}>Close</button></>
      :<><p className="phKicker">CONTROL CENTER</p>
        <p className="phFieldLabel">Brightness</p>
        <input className="phSlider" type="range" min="25" max="100" value={brightness} aria-label="Screen brightness" onChange={e=>setBrightness(+e.target.value)}/>
        <p className="phFieldLabel">Volume</p>
        <input className="phSlider" type="range" min="0" max="100" value={volume} aria-label="Volume" onChange={e=>setVolume(+e.target.value)}/>
        <div className="phChips"><button onClick={lock}>Lock phone</button><button onClick={()=>setOverlay(null)}>Close</button></div></>}
     </div>}

     {volHud&&<div className="phVolHud" role="status" aria-label={'Volume '+volume+' percent'}><span>♪</span><i><em style={{height:volume+'%'}}/></i></div>}

     <button className="phHomeBar" data-zone="homebar" aria-label={screen==='lock'?'Unlock':'Go to home screen'}
      onPointerDown={onPointerDown} onPointerUp={onPointerUp}
      onClick={()=>{if(screen==='lock')setScreen('home');else if(screen==='app')goHome()}}/>
    </>}
   </div>
  </div>
  <p className="phCaption">Tap the home bar to explore the phone.</p>
 </div>
}
