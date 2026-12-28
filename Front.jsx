import React from 'react'
import './front.css'

export default function Front(){
 const canvas=React.useRef()
 const [paused,pause]=React.useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 React.useEffect(()=>{
  const el=canvas.current,c=el.getContext('2d')
  let x=0,y=0,u=0,v=0,time=0,last=0,pulse=-10,frame,w,h
  const stage=el.closest('.stage'), root=stage.parentElement
  const work=root.querySelector('section')
  let close=0,portalY=0,held=null,charge=0,burst=0
  const cover=work.querySelector('.project-0 .cover')
  const hint=stage.querySelector('.orbHint')
  let visits=0, hintTimer
  function cancel(){held=null;charge=0;u=v=0}
  function release(e){
   if(e.pointerId!==held)return
   burst=charge;pulse=time;held=null;charge=0
   if(++visits===3||burst>.62){
    hint.textContent=burst>.62?'You found the spark.':'Curious, aren’t you?'
    clearTimeout(hintTimer)
    hintTimer=setTimeout(()=>hint.textContent='Press and hold. Then let go.',2600)
   }
  }
  const ring=Array.from({length:193},(_,i)=>{
   const t=i*Math.PI/96
   return [Math.cos(2*t),Math.sin(2*t),Math.cos(3*t),Math.sin(3*t),Math.sin(9*t),Math.cos(9*t)]
  })
  const layers=Array.from({length:64},(_,i)=>[Math.cos(i*Math.PI/32),Math.sin(i*Math.PI/32)])
  function smooth(t){
   t=Math.max(0,Math.min(1,t))
   return t*t*(3-2*t)
  }
  function scroll(){
   const vh=window.innerHeight
   const top=stage.getBoundingClientRect().top
   const edge=root.querySelector('.workHeading').getBoundingClientRect().top

   const progress=paused?0:Math.max(0,-top/Math.max(1,edge-top))
   const restart=close===1
   close=smooth(progress/.72)
   if(held!==null && progress>.04)cancel()
   const y0=work.getBoundingClientRect().top
   const enter=paused?1:smooth((progress-.28)/.68)
   cover.parentElement.style.filter=enter>0&&enter<1?'drop-shadow(0 0 24px rgb(151 146 255 / '+Math.sin(enter*Math.PI)*.8+'))':'none'
   const lift=enter===1?0:Math.min(0,vh*.5-cover.offsetHeight*.5-y0)*(1-enter)
   portalY=y0+lift+cover.offsetHeight/2-el.getBoundingClientRect().top
   cover.style.pointerEvents=enter<.85?'none':''
   cover.style.setProperty('--lift',lift+'px')
   cover.style.setProperty('--iris',enter===1?'none':'circle('+enter*74+'% at 50% 50%)')
   cover.style.setProperty('--open',paused?1:smooth((progress-.28)/.17))
   root.querySelector('.workHeading').style.opacity=paused?1:smooth((progress-.68)/.23)
   if(restart && close<1 && !paused && !frame)frame=requestAnimationFrame(draw)
   stage.toggleAttribute('data-hidden',progress>=.46)
   const reveal=enter
   stage.style.setProperty('--fade',1-smooth(progress/.46))
   stage.style.setProperty('--rise',(-42*smooth(progress/.45))+'px')
   stage.style.setProperty('--glow',1-smooth((progress-.65)/.23))
   work.style.setProperty('--zoom',.48+.52*reveal)
  }
  window.addEventListener('scroll',scroll,{passive:true})
  window.addEventListener('resize',scroll)
  scroll()
  function resize(){
   w=el.clientWidth;h=el.clientHeight
   const d=Math.min(devicePixelRatio,1.6)
   el.width=w*d;el.height=h*d;c.scale(d,d)
   scroll();if(paused)draw(0)
  }
  function move(e){
   const b=el.getBoundingClientRect()
   u=(e.clientX-b.left)/w-.5;v=(e.clientY-b.top)/h-.5
  }
  function reset(){if(held===null)u=v=0}
  function tap(e){
   if(paused||!e.isPrimary||e.button!==0)return
   move(e);held=e.pointerId;el.setPointerCapture(held)
  }
  function draw(now){
   frame=0
   if(!paused && close<1)frame=requestAnimationFrame(draw)
   if(now && now-last<12 && close<1)return
   const dt=Math.min(.06,(now-last)/1000)
   time+=dt;last=now
   if(held!==null)charge=Math.min(1,charge+dt*1.25)
   x+=(u-x)*.13;y+=(v-y)*.13
   const mobile=w<=760, cx=w*(mobile?.5:.703),cy=h*(mobile?.69:.49)
   const r=Math.min(w*(mobile?.185:.114),h*(mobile?.106:.154))
   c.clearRect(0,0,w,h)
   if(close>=1)return
   c.save()
   const size=(1-close*close)*(1-.34*charge)
   const targetY=cy+(portalY-cy)*close
   c.translate(cx+(w*.5-cx)*close,paused?cy:targetY)
   c.rotate(close*3.4)
   c.scale(size,size)
   c.translate(-cx,-cy)
   c.globalCompositeOperation='lighter'
   const age=time-pulse
   const turn=.45*Math.sin(time*.44)+x*1.9, tilt=.36+y*1.8+.21*Math.cos(time*.5)
   const a=Math.cos(turn),b=Math.sin(turn),d=Math.cos(tilt),f=Math.sin(tilt)
   const phase=time*.26,cp=Math.cos(phase),sp=Math.sin(phase)
   const pulseAmp=age<3?.44*Math.exp(-age*2):0
   const wp=pulseAmp*Math.cos(age*11),ws=pulseAmp*Math.sin(age*11)
   const hue=175+55*charge+15*Math.sin(time*.6)+waveHue(age)
   const warp=close*(1-close)*.65/(r*r)
   for(let j=0;j<64;j++){
    const [cq,sq]=layers[j]
    c.beginPath()
    for(let i=0;i<ring.length;i++){
     const [ct,st,cm,sm,sw,cw]=ring[i]
     const radius=1.37+.55*(cm*cp-sm*sp)+(.32+sw*wp-cw*ws)*(cq*ct-sq*st)
     const X=radius*ct,Y=radius*st,Z=.83*(sm*cp+cm*sp)+.42*(sq*ct+cq*st)
     const A=X*a-Z*b,B=Z*a+X*b,S=r*4.9/(5+B*d-Y*f)
     const dx=A*S,dy=(Y*d+B*f)*S
     const twist=warp*(dx*dx+dy*dy)
     const cs=Math.cos(twist),sn=Math.sin(twist)
     const px=cx+dx*cs-dy*sn,py=cy+dx*sn+dy*cs
     if(i)c.lineTo(px,py);else c.moveTo(px,py)
    }
    c.strokeStyle='hsla('+(hue+119*j/64)+',100%,66%,.58)'
    c.lineWidth=.85;c.stroke()
   }
   if(age<1.3){
    if(burst>.12){
     const t=age/1.3
     for(let k=0;k<120;k++){
      const a=k*2.39996+t*1.8
      const dist=r*(.6+1.9*burst*Math.sin(Math.PI*t))*(.52+k%13/20)
      c.fillStyle='hsla('+(185+k%100)+',100%,80%,'+(1-t)+')'
      c.fillRect(cx+Math.cos(a)*dist,cy+Math.sin(a)*dist,2,2)
     }
    }
    c.beginPath();c.arc(cx,cy,r*age*2,0,7)
    c.strokeStyle='rgba(140,225,255,'+(.65-age*.5)+')';c.stroke()
   }
   c.restore()
  }
  function waveHue(age){return 85*Math.exp(-age*2)}
  const obs=new ResizeObserver(resize);obs.observe(el);resize()
  el.onpointermove=move;el.onpointerleave=reset;el.onpointerdown=tap;el.onpointerup=release;el.onpointercancel=cancel;el.onlostpointercapture=cancel
  if(!paused)frame=requestAnimationFrame(draw)
  return ()=>{clearTimeout(hintTimer);cancelAnimationFrame(frame);obs.disconnect();window.removeEventListener('scroll',scroll);window.removeEventListener('resize',scroll)}
 },[paused])

 return <div className="hero" data-paused={paused}>
  <canvas ref={canvas} aria-hidden="true"/>
  <div className="jlWords">
   <div className="jlRole">Product & Interaction Designer</div>
   <h1>Jane <em>Lou</em></h1>
   <p>I design everyday interactions, from finding your keys to choosing your next phone.</p>
   <a href="#work">Explore my work <span>↓</span></a>
  </div>
  <div className="controls"><button onClick={()=>pause(!paused)}>{paused?'▷　Play':'Ⅱ　Pause'}</button>
   <div className="orbHint" key={String(paused)}>{paused?'Motion paused':'Press and hold. Then let go.'}</div>
  </div>
 </div>
}

