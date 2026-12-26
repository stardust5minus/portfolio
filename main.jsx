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
function Store({close}){
 const [cart,update]=React.useState([])
 const [page,go]=React.useState('shop')
 const [color,tint]=React.useState(0)
 const [size,choose]=React.useState(0)
 const total=cart.reduce((sum,item)=>sum+item.price,0)
 const price=799+size*150
 const specs=['128 GB','256 GB','512 GB']
 function add(){
  update([...cart,{color,size,price}]);go('cart')
 }
 return <div className="store">
  <div className="bar"><button onClick={close}>← Portfolio</button><button onClick={()=>go('shop')}>◒ Luma</button><button onClick={()=>go('cart')}>Bag ({cart.length})</button></div>
  <div className="shelf" key={page}>
   <div className="notice">CONCEPT STORE　 /　 No real payments</div>
   {page==='shop'?<div className="product">
    <div className="studio"><Device id={color}/></div>
    <div className="config">
     <h2>Luma One</h2><p>6.3″ OLED display · 48 MP dual camera</p>
     <h3>Finish. {finishes[color][0]}</h3>
     <div className="colors">{finishes.map(([name,light],n)=><button key={name} aria-label={name} aria-pressed={color===n} style={{background:light}} onClick={()=>tint(n)}/>)}</div>
     <h3>Storage.</h3>
     {specs.map((name,n)=><button key={name} className="option" aria-pressed={size===n} onClick={()=>choose(n)}>{name}<small>${799+n*150}</small></button>)}
     <button className="buy" onClick={add}>Add to bag　·　${price}</button>
    </div></div>:
    page==='done'?<><h2>Demo complete ✓</h2><p>No payment was taken. Nothing will be shipped.</p><button className="buy" onClick={close}>Back to portfolio ↗</button></>:
    <><h2>{page==='cart'?'Your bag':'Review order'}</h2>
    {!cart.length&&<p>Your bag is empty.</p>}
    {cart.map((item,n)=><div className="line" key={n}><Device id={item.color}/><div>Luma One · ${item.price}<br/>{finishes[item.color][0]} / {specs[item.size]}</div>
    {page==='cart'&&<button onClick={()=>update(cart.filter((_,i)=>i!==n))}>Remove</button>}</div>)}
    {!!cart.length&&<><h3>Total　${total} USD</h3>
    <button className="buy" onClick={()=>{if(page==='cart')go('review');else{update([]);go('done')}}}>{page==='cart'?'Checkout →':'Simulate purchase ✓'}</button></>}
    <button className="back" onClick={()=>go(page==='cart'?'shop':'cart')}>← {page==='cart'?'Continue shopping':'Edit bag'}</button></>}
  </div>
 </div>
}
const projects = [
 ["Luma","E-commerce website"],
 ["Tempo","Focus timer","Start a focus session in one tap.","Open directly to the last timer duration. Keep pause within reach and separate it from ending a session to prevent accidental resets."]
]
function App(){
 const dialog=React.useRef(null),store=React.useRef(null)
 const [i,select]=React.useState(0)
 const p=projects[i]
 return <main>
  <header><b>✳ &nbsp; Jane Lou</b><a href="#work">Selected work ↓</a></header>
  <div className="stage"><Orbit/></div><h2 id="work">Selected work</h2>
  <section>{projects.map(([name,type],n)=>
   <button key={name} onClick={()=>{if(!n){store.current.showModal();return}select(n);dialog.current.showModal()}}>
    <div className={'cover c'+n}>
     {n?<div className="phone"><small>9:41　　　　 ● ▰</small><strong>Focus</strong><div className="timer">25:00</div><span>Start session</span></div>:
     <div className="poster"><div><div className="stamp">◒　CONCEPT STORE</div><div className="brand">Luma One</div><div className="openShop">Try the store ↗</div></div>
     <Device id={0} interactive/></div>}
    </div>    <h2>{name} ↗</h2>{type} · Concept {n+1}
   </button>)}</section>
  <dialog className="shopDialog" aria-label="Luma demo store" ref={store}><Store close={()=>store.current.close()}/></dialog><dialog ref={dialog}><button autoFocus onClick={()=>dialog.current.close()}>Close ×</button><p>Concept / {p[0]}</p><h2>{p[2]}</h2>{p[3]}</dialog>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)


