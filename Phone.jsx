import React from "react"
import './phone.css'
import {WhereApp,seedItems,ItemVisual} from './Where.jsx'

const reduced=()=>typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion: reduce)').matches
function useNow(step=1000){const [now,setNow]=React.useState(()=>new Date());React.useEffect(()=>{const t=setInterval(()=>setNow(new Date()),step);return()=>clearInterval(t)},[step]);return now}
const fmtTime=d=>d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}).replace(/\s?[AP]M/i,'')
const fmtDate=d=>d.toLocaleDateString([],{weekday:'long',month:'long',day:'numeric'})

const APPS=[
 ['where','Whereabouts','#1d2b4d','⌕'],['photos','Photos','#20242e','✿'],['clock','Clock','#101014','◷'],['weather','Weather','#1c3a5e','☀'],
 ['calendar','Calendar','#f5f5f7','27'],['notes','Notes','#2a2a1e','≡'],['music','Music','#3d1626','♪'],['maps','Maps','#16301f','⌖'],
 ['messages','Messages','#123d22','◍'],['mail','Mail','#173a63','✉'],['settings','Settings','#2c2c30','⚙'],['luma','Luma','#0b0d13','✳'],
]
const DOCK=['where','photos','messages','music']
const WALLS=[['orbit','Orbit','#171233','#07070d'],['dusk','Dusk','#3a1d3d','#0d0714'],['deep','Deep sea','#0d2b3d','#050b10']]

function Stars({wall}){
 const stars=React.useMemo(()=>Array.from({length:70},(_,i)=>({x:(i*37.7)%100,y:(i*53.3)%100,r:(i%3)*.6+.7,o:.25+(i%5)*.14})),[])
 return <div className="phWall" style={{background:`radial-gradient(ellipse 90% 55% at 50% 18%,${wall[2]},${wall[3]} 72%)`}} aria-hidden="true">
  <svg viewBox="0 0 100 200" preserveAspectRatio="none">{stars.map((s,i)=><circle key={i} cx={s.x} cy={s.y*2} r={s.r/2.4} fill="#dfe8ff" opacity={s.o}/>)}</svg>
  <i className="phOrbitRing"/><i className="phOrbitRing r2"/><i className="phMoon"/>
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
 <p className="phNote">Illustrative forecast for the concept — not live weather.</p></div>}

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
 <p className="phNote">A drawing, not a map service.</p></div>}

function MessagesApp(){return <div className="phAppPage"><p className="phKicker">MESSAGES · SIMULATED</p><h3>Jane</h3>
 <div className="phThread"><p className="them">did you find your passport??</p><p className="me">desk drawer, second layer. Whereabouts knew.</p><p className="them">of course it did</p></div></div>}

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

export default function Phone(){
 const now=useNow(1000)
 const [screen,setScreen]=React.useState(()=>reduced()?'lock':'boot')
 const [app,setApp]=React.useState(null)
 const [opening,setOpening]=React.useState(null)
 const [items,setItems]=React.useState(()=>{try{const p=JSON.parse(localStorage.getItem('whereabouts.items.v1'));return Array.isArray(p)&&p.every(x=>x&&x.id&&x.name&&x.place&&x.kind)?p:seedItems}catch{return seedItems}})
 const [order,setOrder]=React.useState(APPS.map(a=>a[0]))
 const [edit,setEdit]=React.useState(false)
 const [overlay,setOverlay]=React.useState(null)
 const [brightness,setBrightness]=React.useState(100)
 const [volume,setVolume]=React.useState(60)
 const [volHud,setVolHud]=React.useState(false)
 const [island,setIsland]=React.useState('')
 const [wall,setWall]=React.useState(WALLS[0])
 const backRef=React.useRef(null)
 const pressTimer=React.useRef(null)
 const drag=React.useRef(null)
 React.useEffect(()=>{try{localStorage.setItem('whereabouts.items.v1',JSON.stringify(items))}catch{}},[items])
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
   <span className="phIconTile" style={{background:`linear-gradient(150deg,${color},#0b0d13 130%)`,color:id==='calendar'?'#0b0d13':'#e8ecf5'}}>{id==='calendar'?now.getDate():glyph}</span>
   <span className="phIconName">{name}</span></button>}

 const notifs=[
  ['Whereabouts','Passport expires in 6 months — it is in the desk drawer, second layer.','now'],
  ['Whereabouts','Keys have been looked for 14 times this month. A hook by the door?','2h'],
 ]

 return <div className="phWrap">
  <button className="phSideBtn volUp" aria-label="Volume up" onClick={()=>bumpVolume(10)}/>
  <button className="phSideBtn volDown" aria-label="Volume down" onClick={()=>bumpVolume(-10)}/>
  <button className="phSideBtn power" aria-label={screen==='lock'?'Wake phone':'Lock phone'} onClick={power}/>
  <div className="phPhone" role="region" aria-label="Simulated phone running Whereabouts">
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
      <span className="phStatusIcons" aria-hidden="true">▂▄▆ ▰</span>
     </div>

     {screen==='lock'&&<div className="phLock" data-zone="lock" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      <Stars wall={wall}/>
      <div className="phLockClock"><p>{fmtDate(now)}</p><h3>{fmtTime(now)}</h3></div>
      <div className="phNotifs">{notifs.map(([from,text,when],i)=>
       <button key={i} className="phNotif" onClick={()=>{setScreen('home');openApp('where')}}>
        <span className="phNotifHead"><b>{from}</b><small>{when}</small></span><span>{text}</span></button>)}</div>
      <button className="phUnlock" onClick={()=>setScreen('home')}>Swipe up to open</button>
     </div>}

     {screen==='home'&&<div className="phHome">
      <Stars wall={wall}/>
      {edit&&<button className="phDone" onClick={()=>setEdit(false)}>Done</button>}
      <div className="phGrid">{order.filter(id=>!DOCK.includes(id)).map(iconButton)}</div>
      <p className="phHomeHint">{edit?'Drag icons to rearrange.':'Long-press an icon to rearrange · pull down for notifications'}</p>
      <div className="phDock">{DOCK.map(iconButton)}</div>
     </div>}

     {screen==='app'&&<div className={'phAppHost'+(opening?' opening':'')} data-zone="edge" onPointerDown={onPointerDown} onPointerUp={onPointerUp}>
      {app==='where'&&<WhereApp items={items} setItems={setItems} backRef={backRef}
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
  <p className="phCaption">A working phone, simulated. Unlock it, open Whereabouts, snap something — then check Photos. Side buttons work too.</p>
 </div>
}
