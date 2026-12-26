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
  <a href="#work">Explore work　↘</a></div>
  <div className="controls"><button onClick={()=>pause(!paused)}>{paused?'▷　Play':'Ⅱ　Pause'}</button>
  <div>{paused?'Motion paused':'Drag to rotate　/　Tap to pulse'}</div></div>
 </div>
}

import {createRoot} from "react-dom/client"
import "./style.css"

const projects = [
 ["Wayfind","Travel planning","Compare routes without losing your place.","Keep the map visible while a bottom sheet shows travel time and transfers. Test whether riders can compare two routes and return to their first choice."],
 ["Tempo","Focus timer","Start a focus session in one tap.","Open directly to the last timer duration. Keep pause within reach and separate it from ending a session to prevent accidental resets."]
]
function App(){
 const dialog=React.useRef(null)
 const [i,select]=React.useState(0)
 const p=projects[i]
 return <main>
  <header><b>✳ &nbsp; Jane Lou</b><a href="#work">Selected work ↓</a></header>
  <div className="stage"><Orbit/></div><h2 id="work">Selected work</h2>
  <section>{projects.map(([name,type],n)=>
   <button key={name} onClick={()=>{select(n);dialog.current.showModal()}}>
    <div className={'cover c'+n}>
     <div className="phone">
      <small>9:41　　　　 ● ▰</small>
      {n ? <><strong>Focus</strong><div className="timer">25:00</div><span>Start session</span></> :
      <><strong>Good morning.</strong><div className="map"><svg viewBox="0 0 200 150"><path d="M28 120V65H108V28H175" fill="none" stroke="#254fff" strokeWidth="6" strokeLinejoin="round"/><circle cx="28" cy="120" r="9"/><circle cx="175" cy="28" r="10" fill="#254fff"/></svg></div><span>City Center　 18 min</span></>}
     </div>
    </div>
    <h2>{name} ↗</h2>{type} · Concept {n+1}
   </button>)}</section>
  <dialog ref={dialog}><button autoFocus onClick={()=>dialog.current.close()}>Close ×</button><p>Concept / {p[0]}</p><h2>{p[2]}</h2>{p[3]}</dialog>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)


