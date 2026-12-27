import React from "react"

function Orbit(){
 const canvas=React.useRef()
 const [paused,pause]=React.useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 React.useEffect(()=>{
  const el=canvas.current,c=el.getContext('2d')
  let x=0,y=0,u=0,v=0,time=0,last=0,pulse=-10,frame,w,h
  const stage=el.closest('.stage'), root=stage.parentElement
  const work=root.querySelector('section')
  let close=0
  function smooth(t){
   t=Math.max(0,Math.min(1,t))
   return t*t*(3-2*t)
  }
  function scroll(){
   const vh=window.innerHeight
   const progress=paused?0:Math.max(0,-stage.getBoundingClientRect().top/vh)
   close=smooth(progress/.89)
   stage.toggleAttribute('data-hidden',progress>=.49)
   const reveal=paused?1:smooth((1-work.getBoundingClientRect().top/vh)/.79)
   stage.style.setProperty('--fade',1-smooth(progress/.49))
   stage.style.setProperty('--rise',(-90*smooth(progress/.55))+'px')
   stage.style.setProperty('--glow',1-smooth((progress-.63)/.26))
   work.style.setProperty('--zoom',.46+.54*reveal)
  }
  window.addEventListener('scroll',scroll,{passive:true})
  window.addEventListener('resize',scroll)
  scroll()
  function resize(){
   w=el.clientWidth;h=el.clientHeight
   const d=Math.min(devicePixelRatio,1.6)
   el.width=w*d;el.height=h*d;c.scale(d,d)
   if(paused)draw(0)
  }
  function move(e){
   const b=el.getBoundingClientRect()
   u=(e.clientX-b.left)/w-.5;v=(e.clientY-b.top)/h-.5
  }
  function reset(){u=v=0}
  function tap(e){move(e);pulse=time}
  function draw(now){
   if(!paused)frame=requestAnimationFrame(draw)
   if(now && now-last<30)return
   time+=Math.min(.06,(now-last)/1000);last=now
   x+=(u-x)*.13;y+=(v-y)*.13
   const mobile=w<730, cx=w*(mobile?.5:.703),cy=h*(mobile?.633:.49)
   const r=Math.min(w*(mobile?.185:.114),h*(mobile?.106:.154))
   c.clearRect(0,0,w,h)
   if(close>=1)return
   c.save()
   c.translate(cx+(w*.5-cx)*close,cy+(h*.33-cy)*close)
   c.rotate(close*5.4)
   c.scale(1-close,1-close)
   c.translate(-cx,-cy)
   c.globalCompositeOperation='lighter'
   const age=time-pulse
   const turn=.45*Math.sin(time*.44)+x*1.9, tilt=.36+y*1.8+.21*Math.cos(time*.5)
   const a=Math.cos(turn),b=Math.sin(turn),d=Math.cos(tilt),f=Math.sin(tilt)
   for(let j=0;j<64;j++){
    const k=j/64,q=k*6.283
    c.beginPath()
    for(let i=0;i<=240;i++){
     const t=i*Math.PI/120, m=t*3+time*.26
     const wave=Math.exp(-age*2)*.44*Math.sin(t*9-age*11)
     const radius=1.37+.55*Math.cos(m)+(.32+wave)*Math.cos(q+2*t)
     const X=radius*Math.cos(2*t),Y=radius*Math.sin(2*t),Z=.83*Math.sin(m)+.42*Math.sin(q+2*t)
     const A=X*a-Z*b,B=Z*a+X*b,S=r*4.9/(5+B*d-Y*f)
     const dx=A*S,dy=(Y*d+B*f)*S
     const twist=close*(1-close)*2.4*(dx*dx+dy*dy)/(r*r)
     const cs=Math.cos(twist),sn=Math.sin(twist)
     const px=cx+dx*cs-dy*sn,py=cy+dx*sn+dy*cs
     if(i)c.lineTo(px,py);else c.moveTo(px,py)
    }
    c.strokeStyle='hsla('+(175+119*k+15*Math.sin(time*.6)+waveHue(age))+',100%,66%,.58)'
    c.lineWidth=.85;c.stroke()
   }
   if(age<1.3){
    c.beginPath();c.arc(cx+x*w,cy+y*h,r*age*2,0,7)
    c.strokeStyle='rgba(140,225,255,'+(.65-age*.5)+')';c.stroke()
   }
   c.restore()
  }
  function waveHue(age){return 85*Math.exp(-age*2)}
  const obs=new ResizeObserver(resize);obs.observe(el);resize()
  el.onpointermove=move;el.onpointerleave=reset;el.onpointerdown=tap
  if(!paused)frame=requestAnimationFrame(draw)
  return ()=>{cancelAnimationFrame(frame);obs.disconnect();window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll)}
 },[paused])
 return <div className="hero" data-paused={paused}>
  <canvas ref={canvas} aria-hidden="true"/>
  <div className="intro"><div className="label">PORTFOLIO　/　01</div>
  <h1 aria-label="UI/UX Designer.">
   {["UI/UX","Designer."].map((line,row)=>
    <em aria-hidden="true" key={line}>
     {[...line].map((letter,n)=>
      <b key={n} style={{animationDelay:((row ? 1120 : 240)+n*145)+"ms"}}>{letter==="." ? <i>.</i> : letter}</b>
     )}
    </em>
   )}
  </h1>
  <p className="intro-line">Jane Lou — Cognitive Science at UC Davis. I design research tools and interfaces grounded in how people think, speak, and remember.</p>
  <a href="#work">Explore work　↘</a></div>
  <div className="controls"><button onClick={()=>pause(!paused)}>{paused?'▷　Play':'Ⅱ　Pause'}</button>
  <div>{paused?'Motion paused':'Drag to rotate　/　Tap to pulse'}</div></div>
 </div>
}

import {createRoot} from "react-dom/client"
import "./style.css"

const finishes=[
 ["Glacier","#cee2f5","#586f94"],
 ["Apricot","#ffcdad","#ad563c"],
 ["Graphite","#696974","#191922"]
]
function Device({id,interactive=false}){
 const [,light,dark]=finishes[id]
 const back=<div className="rear"><div className="camera"><div/><div/></div><div className="logo">◒</div></div>
 const front=<div className="screen"><div className="island"/></div>
 return <div aria-hidden="true" className="device" style={{'--light':light,'--dark':dark}}>
  {interactive ? ['left','right'].map(side=>
   <div className={'handset '+side} key={side}>
    <div className="rotor">{back}{front}<div className="rim"/></div>
   </div>
  ) : <>{back}{front}</>}
 </div>
}
const hotspots=[
 {id:'camera',x:39,y:22,label:'Camera',title:'Dual camera. Sees in the dark.',rows:[['48 MP','Main · ƒ/1.6 · 1/1.28″ sensor'],['12 MP','Ultrawide · 120° field of view'],['OIS','Sensor-shift · 5,000 micro-adjustments/s'],['0.3 lux','Night Sight still finds the scene']]},
 {id:'display',x:50,y:36,label:'Display',title:'A screen that outshines noon.',rows:[['6.3″ OLED','2622 × 1206 · 460 ppi'],['120 Hz','Adaptive 1–120 Hz refresh'],['2,600 nits','Peak outdoor brightness'],['1.5 mm','Bezel, all the way around']]},
 {id:'body',x:50,y:60,label:'Body & chip',title:'Light in hand. Heavy on power.',rows:[['Luma A1','3 nm · 8-core · on-device AI'],['5,400 mAh','Two-day battery, 65 W wired'],['168 g','Aerospace aluminum unibody'],['IP68','6 m for 30 minutes']]}
]
function ExplodedCamera(){
 const parts=[
  {x:38,rx:7,ry:30,fill:'#bcd8ff'},
  {x:82,rx:10,ry:36,fill:'#8fb6e8'},
  {x:128,rx:8,ry:32,fill:'#6f97cc'},
  {x:172,rx:11,ry:38,fill:'#4c74ad'},
  {x:216,rx:6,ry:30,fill:'#7fd0c9'}
 ]
 return <svg className="exploded-side" viewBox="0 0 330 128" aria-hidden="true">
  <defs>
   <linearGradient id="phoneSide" x1="0" x2="1"><stop offset="0" stopColor="#dbe9f8"/><stop offset="1" stopColor="#7d99bd"/></linearGradient>
   <linearGradient id="lensSide" x1="0" x2="1"><stop offset="0" stopColor="#eaf4ff" stopOpacity=".95"/><stop offset=".55" stopColor="#7fa8d8" stopOpacity=".75"/><stop offset="1" stopColor="#22385c" stopOpacity=".95"/></linearGradient>
  </defs>
  <line className="axis" x1="14" y1="64" x2="306" y2="64"/>
  {parts.map((part,n)=><g className="ex-part" key={n} style={{animationDelay:(n*0.1)+'s'}}>
   <ellipse cx={part.x} cy="64" rx={part.rx} ry={part.ry} fill="url(#lensSide)" stroke="#cfe4ff" strokeWidth="1.4"/>
   <ellipse cx={part.x-part.rx*0.35} cy="50" rx={part.rx*0.32} ry={part.ry*0.42} fill="#ffffff" opacity=".55"/>
  </g>)}
  <g className="ex-part" style={{animationDelay:'0.5s'}}>
   <rect x="248" y="34" width="10" height="60" rx="3" fill="#2a6a72" stroke="#7fd0c9"/>
   <rect x="262" y="26" width="14" height="76" rx="5" fill="#1b2436" stroke="#5a6c8c"/>
  </g>
  <g className="phone-profile">
   <rect x="292" y="6" width="17" height="116" rx="8" fill="url(#phoneSide)"/>
   <rect x="286" y="30" width="8" height="42" rx="4" fill="#a9c4e2"/>
   <circle cx="290" cy="42" r="5" fill="#101a2c"/>
   <circle cx="290" cy="60" r="5" fill="#101a2c"/>
  </g>
 </svg>
}
function StudioDevice({color}){
 const [active,setActive]=React.useState(null)
 const [angle,setAngle]=React.useState(162)
 const mouse=React.useRef(0)
 const hovering=React.useRef(false)
 const scrollP=React.useRef(0)
 const box=React.useRef(null)
 const spot=hotspots.find(h=>h.id===active)
 const norm=((angle%360)+360)%360
 const backFacing=norm>90&&norm<270
 React.useEffect(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
  let raf
  const tick=now=>{
   const sway=hovering.current||active?0:Math.sin(now*0.00045)*24
   const target=180+mouse.current*100+scrollP.current*150+sway
   setAngle(a=>a+(target-a)*0.055)
   raf=requestAnimationFrame(tick)
  }
  raf=requestAnimationFrame(tick)
  const dlg=box.current&&box.current.closest('dialog')
  const onScroll=()=>{
   if(!box.current)return
   const r=box.current.getBoundingClientRect()
   scrollP.current=Math.max(-0.5,Math.min(0.5,(innerHeight-r.top)/(innerHeight+r.height)-0.5))
  }
  onScroll()
  if(dlg)dlg.addEventListener('scroll',onScroll,{passive:true})
  return ()=>{cancelAnimationFrame(raf);if(dlg)dlg.removeEventListener('scroll',onScroll)}
 },[active])
 function track(e){
  const r=e.currentTarget.getBoundingClientRect()
  mouse.current=((e.clientX-r.left)/r.width-0.5)*2
  hovering.current=true
 }
 const [,light,dark]=finishes[color]
 return <div className="studio" ref={box} onMouseLeave={()=>{setActive(null);hovering.current=false;mouse.current=0}}
  onPointerMove={track}>
  <div className="rot-phone" style={{'--light':light,'--dark':dark}} aria-label="Luma One 360 degree view">
   <div className="rot-inner" style={{transform:'rotateY('+angle+'deg)'}}>
    <div className="screen"><div className="island"/></div>
    <div className="rear"><div className="camera"><div/><div/></div><div className="logo">◒</div></div>
    <div className="rim rim-r"/><div className="rim rim-l"/>
   </div>
   <div className="rot-shadow"/>
  </div>
  {hotspots.filter(h=>Math.abs(Math.cos(norm*Math.PI/180))>0.35&&(h.id==='display'?!backFacing:backFacing)).map(h=><button key={h.id} className={'hotspot'+(active===h.id?' on':'')}
   style={{left:h.x+'%',top:h.y+'%'}} aria-label={h.label+' specs'}
   onPointerDown={e=>e.stopPropagation()}
   onMouseEnter={()=>setActive(h.id)} onFocus={()=>setActive(h.id)} onClick={()=>setActive(h.id)}><i/></button>)}
  {spot&&<div className={'spec-card spec-'+spot.id} key={spot.id} onPointerDown={e=>e.stopPropagation()}>
   <div className="spec-kicker">LUMA ONE / {spot.label.toUpperCase()}</div>
   <h3>{spot.title}</h3>
   {spot.id==='camera'&&<ExplodedCamera/>}
   <dl>{spot.rows.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
   <div className="spec-note">Concept specs — this phone does not exist (yet).</div>
  </div>}
  {!spot&&<div className="studio-hint">Move your cursor — it turns with you · hover the hotspots</div>}
 </div>
}
function LumaMark(){
 const id=React.useId().replace(/:/g,'')
 return <svg className="luma-mark" viewBox="0 0 40 40" aria-hidden="true">
  <defs><clipPath id={id}><circle cx="20" cy="20" r="16.5"/></clipPath></defs>
  <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="2.6"/>
  <g clipPath={'url(#'+id+')'}>
   <path className="water w2" d="M-24 23 Q-14 19 -4 23 T16 23 T36 23 T56 23 T76 23 V44 H-24 Z"/>
   <path className="water w1" d="M-24 21 Q-14 17 -4 21 T16 21 T36 21 T56 21 T76 21 V44 H-24 Z"/>
  </g>
 </svg>
}
const catalog={
 SmartWatch:[["Luma Watch S","AMOLED · sleep & recovery tracking",299,"◷","#ffe3c2","#e08a4c"],["Luma Watch Trail","Titanium · dual-band GPS",399,"◷","#d7e8d4","#4c7a52"]],
 Earphones:[["Luma Buds Air","Open fit · 30 h with case",129,"◍","#e3e0ff","#7a6fd0"],["Luma Buds Pro","Adaptive ANC · spatial audio",199,"◍","#ffd9e8","#c04c7a"]],
 Headphones:[["Luma Halo","Over-ear · 60 h battery",349,"◖","#d2ecff","#3c7ab0"],["Luma Halo Studio","Planar drivers · wired + wireless",449,"◖","#e8e2d4","#8a6f3c"]],
 Accessories:[["Mag Case","Snap-on · recycled shell",49,"▣","#ffe9d2","#c07a3c"],["65W GaN Charger","Two USB-C · foldable prongs",39,"⚡","#e2f2e4","#4c8a52"],["Braided Cable","USB-C · 2 m · 240 W",19,"∿","#e0e6ff","#5a6ac0"],["Watch Band","Fluoroelastomer · 5 colors",45,"⌒","#ffd9d9","#b04c4c"]]
}
const banners={
 SmartPhone:["Luma One.","Light, held. A camera that sees in the dark."],
 SmartWatch:["Time, tuned to you.","Health sensors that whisper, not nag."],
 Earphones:["Small buds. Big quiet.","Silence on tap, music in full."],
 Headphones:["Halo sound.","A room of your own, anywhere."],
 Accessories:["Finish the kit.","Cases, chargers, and the little things."]
}
const phoneModels=[
 {name:'Luma One',tag:'Light, held.',base:799,spec:'6.3″ OLED display · 48 MP dual camera',finish:0},
 {name:'Luma One Pro',tag:'The camera, unleashed.',base:1099,spec:'6.7″ OLED · 50 MP triple camera · 5× telephoto',finish:2},
 {name:'Luma One Mini',tag:'Small hand. Big day.',base:649,spec:'5.8″ OLED · 48 MP dual camera · 148 g',finish:1},
 {name:'Luma One Fold',tag:'Opens like a book.',base:1499,spec:'7.6″ folding OLED · 50 MP triple camera',finish:0}
]
function Store({close}){
 const [cart,update]=React.useState([])
 const [page,go]=React.useState('shop')
 const [cat,setCat]=React.useState('SmartPhone')
 const [color,tint]=React.useState(0)
 const [size,choose]=React.useState(0)
 const [model,setModel]=React.useState(0)
 const phone=phoneModels[model]
 const total=cart.reduce((sum,item)=>sum+item.price,0)
 const price=phone.base+size*150
 const specs=['128 GB','256 GB','512 GB']
 const cats=['SmartPhone','SmartWatch','Earphones','Headphones','Accessories']
 function addPhone(){
  update([...cart,{name:phone.name,detail:finishes[color][0]+' / '+specs[size],price,color}]);go('cart')
 }
 function addItem([name,detail,price,glyph,light,dark]){
  update([...cart,{name,detail,price,glyph,light,dark}]);go('cart')
 }
 return <div className="store">
  <div className="bar">
   <button onClick={close}>← Portfolio</button>
   <button className="logoBtn" onClick={()=>{setCat('SmartPhone');go('shop')}}><LumaMark/> Luma</button>
   <nav className="cats">{cats.map(c=><button key={c} aria-pressed={cat===c&&page==='shop'} onClick={()=>{setCat(c);go('shop')}}>{c}</button>)}</nav>
   <button onClick={()=>go('cart')}>Bag ({cart.length})</button>
  </div>
  <div className="shelf" key={page+cat}>
   <div className="notice">CONCEPT STORE　 /　 No real payments</div>
   {page==='shop'?<>
    <div className={'banner b-'+cat}>
     <div><div className="banner-cat">{cat}</div><h2>{cat==='SmartPhone'?phone.name+'.':banners[cat][0]}</h2><p>{cat==='SmartPhone'?phone.tag+' '+phone.spec+'.':banners[cat][1]}</p></div>
     {cat==='SmartPhone'?<Device id={color}/>:
      <div className="banner-glyph" style={{'--light':catalog[cat][0][4],'--dark':catalog[cat][0][5]}}>{catalog[cat][0][3]}</div>}
    </div>
    {cat==='SmartPhone'?<><div className="models">{phoneModels.map((m,n)=>
     <button key={m.name} className="model-card" aria-pressed={model===n} onClick={()=>{setModel(n);tint(m.finish)}}>
      <Device id={m.finish}/><b>{m.name}</b><small>{m.tag}</small><span>From ${m.base}</span>
     </button>)}</div>
    <div className="product">
     <StudioDevice color={color}/>
     <div className="config">
      <h2>{phone.name}</h2><p>{phone.spec}</p>
      <h3>Finish. {finishes[color][0]}</h3>
      <div className="colors">{finishes.map(([name,light],n)=><button key={name} aria-label={name} aria-pressed={color===n} style={{background:light}} onClick={()=>tint(n)}/>)}</div>
      <h3>Storage.</h3>
      {specs.map((name,n)=><button key={name} className="option" aria-pressed={size===n} onClick={()=>choose(n)}>{name}<small>${phone.base+n*150}</small></button>)}
      <button className="buy" onClick={addPhone}>Add to bag　·　${price}</button>
     </div></div></>:
    <div className="grid">{catalog[cat].map(item=>
     <div className="card" key={item[0]}>
      <div className="card-art" style={{'--light':item[4],'--dark':item[5]}}>{item[3]}</div>
      <h3>{item[0]}</h3><p>{item[1]}</p>
      <div className="card-row"><b>${item[2]}</b><button className="buy small" onClick={()=>addItem(item)}>Add to bag</button></div>
     </div>)}</div>}
   </>:
    page==='done'?<><h2>Demo complete ✓</h2><p>No payment was taken. Nothing will be shipped.</p><button className="buy" onClick={close}>Back to portfolio ↗</button></>:
    <><h2>{page==='cart'?'Your bag':'Review order'}</h2>
    {!cart.length&&<p>Your bag is empty.</p>}
    {cart.map((item,n)=><div className="line" key={n}>
     {item.color!==undefined?<Device id={item.color}/>:
      <div className="line-glyph" style={{'--light':item.light,'--dark':item.dark}}>{item.glyph}</div>}
     <div>{item.name} · ${item.price}<br/>{item.detail}</div>
     {page==='cart'&&<button onClick={()=>update(cart.filter((_,i)=>i!==n))}>Remove</button>}</div>)}
    {!!cart.length&&<><h3>Total　${total} USD</h3>
    <button className="buy" onClick={()=>{if(page==='cart')go('review');else{update([]);go('done')}}}>{page==='cart'?'Checkout →':'Simulate purchase ✓'}</button></>}
    <button className="back" onClick={()=>go(page==='cart'?'shop':'cart')}>← {page==='cart'?'Continue shopping':'Edit bag'}</button></>}
  </div>
 </div>
}
const projects = [
 ["Luma","E-commerce website"],
 ["Tempo","Focus timer","Start a focus session in one tap.","Open directly to the last timer duration. Keep pause within reach and separate it from ending a session to prevent accidental resets.",null,null,"Concept"],
 ["Speech Review","Research tool","Machine transcripts still need a human ear.","In the Ferreira Lab, Mandarin speech recordings are transcribed with Whisper, then checked by hand against the audio. Speech Review brings that whole loop into one workspace: review and correct the transcript, run MFA alignment, and adjust TextGrid boundaries directly — instead of bouncing between disconnected tools. Built from my own annotation work with 40+ study participants.","https://github.com/stardust5minus/speech-review","View on GitHub ↗","Real project"]
]
function SpeechCover(){
 return <div className="speech" aria-hidden="true">
  <div className="speech-bar"><span>◉ Speech Review</span><span>Whisper → Review → MFA → TextGrid</span></div>
  <div className="wave">{[34,58,42,76,52,88,64,40,72,96,58,80,46,68,90,54,38,74,62,84,48,70,56,92,44,66,78,50,60,86,42,72].map((h,n)=><i key={n} style={{height:h+'%'}} className={n>11&&n<20?'hot':''}/>)}</div>
  <div className="tiers">
   <div><b>words</b><span>我</span><span className="sel">记得</span><span>那天</span><span>的</span><span>声音</span></div>
   <div><b>phones</b><span>wo</span><span className="sel">ji</span><span>de</span><span>na</span><span>tian</span></div>
  </div>
  <div className="speech-foot">Human review · editable boundaries · bilingual workspace</div>
 </div>
}
function LumaNotes(){
 return <article className="case">
  <div className="case-head"><span>Case notes / Luma</span><h3>Buying a phone you can't hold.</h3></div>
  <div className="case-grid">
   <div><h4>The problem</h4><p>Online phone stores ask people to commit to an object they have never touched, using spec tables and static photos. Finish, storage, and price live in separate corners of the page, so every choice means re-checking the others — and checkout is where that uncertainty turns into hesitation.</p></div>
   <div><h4>Key decisions</h4>
    <p><b>Show, don't spec.</b> The device is the interface: it flips between front and back on hover and changes finish in place, so the product answers questions a spec sheet can't.</p>
    <p><b>One decision at a time.</b> Finish first, then storage, with the price updating live on the button itself — no mental arithmetic, no surprises in the bag.</p>
    <p><b>An honest demo boundary.</b> "Concept store / No real payments" stays visible, and checkout ends at "Simulate purchase," so exploring never feels like committing.</p>
   </div>
   <div><h4>What I'd test next</h4><p>Give five people one task — "buy the Glacier model with 256 GB" — and watch where they pause: does the flip read as decoration or as information? Does live pricing reduce backtracking? On mobile, where hover doesn't exist, I'd test tap-to-flip against a front/back toggle.</p></div>
  </div>
 </article>
}
function App(){
 const dialog=React.useRef(null),store=React.useRef(null)
 const [i,select]=React.useState(0)
 const p=projects[i]
 React.useEffect(()=>{
  const els=document.querySelectorAll('section>button,.case,footer')
  els.forEach((el,n)=>{el.classList.add('reveal');el.style.transitionDelay=(n%3)*0.08+'s'})
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0.12})
  els.forEach(el=>io.observe(el))
  return ()=>io.disconnect()
 },[])
 return <main>
  <header><b>✳ &nbsp; Jane Lou</b><nav><a href="#work">Selected work ↓</a><a href="#about">About</a></nav></header>
  <div className="stage"><Orbit/></div><h2 id="work">Selected work</h2>
  <section>{projects.map(([name,type],n)=>
   <React.Fragment key={name}>
   <button onClick={()=>{if(!n){store.current.showModal();return}select(n);dialog.current.showModal()}}>
    <div className={'cover c'+n}>
     {n===1?<div className="phone"><small>9:41　　　　 ● ▰</small><strong>Focus</strong><div className="timer">25:00</div><span>Start session</span></div>:
     n===2?<SpeechCover/>:
     <div className="poster"><div><div className="stamp"><LumaMark/>　CONCEPT STORE</div><div className="brand">Luma One</div><div className="openShop">Try the store ↗</div></div>
     <Device id={0} interactive/></div>}
    </div>    <h2>{name} ↗</h2>{type} · {n===2?'Real project':'Concept '+(n+1)}
   </button>
   {n===0&&<LumaNotes/>}
   </React.Fragment>)}</section>
  <footer id="about">
   <h2>About</h2>
   <div className="about-grid">
    <p>I'm a Cognitive Science student at UC Davis (B.S. expected 2027, Statistics minor) and a Research Assistant in the Ferreira Lab, where I run Mandarin speech-and-memory sessions with 40+ participants and validate transcripts by ear. That work — part research, part interface problem — is what pulled me toward UX: I like designing tools that respect how people actually think, speak, and remember.</p>
    <div className="contact">
     <p>Open to UX research and product roles. Based in Davis / Sacramento, happy to relocate to the Bay Area.</p>
     <a href="https://github.com/stardust5minus" target="_blank" rel="noreferrer">GitHub ↗</a>
     <a href="https://github.com/stardust5minus/speech-review" target="_blank" rel="noreferrer">Speech Review repo ↗</a>
    </div>
   </div>
   <div className="foot-line"><span>✳ Jane Lou</span><span>UI/UX · UX Research · Language technology</span></div>
  </footer>
  <dialog className="shopDialog" aria-label="Luma demo store" ref={store}><Store close={()=>store.current.close()}/></dialog><dialog ref={dialog}><button autoFocus onClick={()=>dialog.current.close()}>Close ×</button><p>{p[6]} / {p[0]}</p><h2>{p[2]}</h2><p>{p[3]}</p>{p[4]&&<a className="dialog-link" href={p[4]} target="_blank" rel="noreferrer">{p[5]}</a>}</dialog>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)


