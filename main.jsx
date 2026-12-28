import {useSpin} from './useSpin.jsx'
import {Gear,ProductArt} from './Gear.jsx'
import About from './About.jsx'
import WhereStudy,{WhereCover} from './Where.jsx'
import {Device,finishes} from './LumaProducts.jsx'
import {ShopTabs,Pairing,TradeIn,Quiz,Financing,BatteryDay,phoneSpecs,stockFor,UnboxingTracking} from './ShopExtras.jsx'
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
  <p className="intro-line">I study how people think.<br/>I design how they interact.</p>
  <a href="#work">Explore work　↘</a></div>
  <div className="controls"><button onClick={()=>pause(!paused)}>{paused?'▷　Play':'Ⅱ　Pause'}</button>
  <div>{paused?'Motion paused':'Drag to rotate　/　Tap to pulse'}</div></div>
 </div>
}

import {createRoot} from "react-dom/client"


const hotspots=[
 {id:'camera',x:39,y:22,label:'Camera',title:'Dual camera. Sees in the dark.',rows:[['48 MP','Main · ƒ/1.6 · 1/1.28″ sensor'],['12 MP','Ultrawide · 120° field of view'],['OIS','Sensor-shift · 5,000 micro-adjustments/s'],['0.3 lux','Night Sight still finds the scene']]},
 {id:'display',x:50,y:36,label:'Display',title:'A screen that outshines noon.',rows:[['6.3″ OLED','2622 × 1206 · 460 ppi'],['120 Hz','Adaptive 1–120 Hz refresh'],['2,600 nits','Peak outdoor brightness'],['1.5 mm','Bezel, all the way around']]},
 {id:'body',x:50,y:60,label:'Body & chip',title:'Light in hand. Heavy on power.',rows:[['Luma A1','3 nm · 8-core · on-device AI'],['5,400 mAh','Two-day battery, 65 W wired'],['168 g','Aerospace aluminum unibody'],['IP68','6 m for 30 minutes']]}
]

function InsideView({color,model,part,setPart,explode}){
 const lensCount=(model===1||model===3)?3:2
 const [,light,dark]=finishes[color]
 const layers=[
  ['Glass','Ceramic shield, edge to edge','glass'],
  ['Display','OLED panel · 120 Hz','display'],
  ['Optics','Lens modules on a shared rail','optics'],
  ['Board','Luma A1 · vapor chamber','board'],
  ['Battery','5,400 mAh cell','battery'],
  ['Frame','Aerospace aluminum unibody','frame'],
  ['Back','Finish glass · wireless coil','back']]
 return <div className="insideView" style={{'--light':light,'--dark':dark,'--explode':explode}}>
  {layers.map(([name,note,kind],i)=>
   <button key={kind} className={'layer layer-'+kind+(part&&part!==kind?' dim':'')+(part===kind?' focus':'')}
   style={{'--i':i,'--stack-offset':((i-(layers.length-1)/2)*(1-explode)*15)+'px'}} aria-pressed={part===kind} onClick={()=>setPart(part===kind?null:kind)}>
    <span className="layerPlate">{kind==='optics'&&<>{Array.from({length:lensCount}).map((_,n)=><i key={n} className="layerLens"/>)}<i className="ribbon"/></>}
     {kind==='board'&&<><i className="chip"/><i className="chip small"/><i className="cap"/><i className="cap c2"/><i className="connector"/><i className="trace"/><i className="screw s1"/><i className="screw s2"/></>}
     {kind==='display'&&<i className="notch"/>}
     {kind==='battery'&&<><i className="cellMark">LUMA CELL · 5,400 mAh</i><i className="terminal"/><i className="cellSeam"/></>}
     {kind==='frame'&&<><i className="railBtn"/><i className="port"/></>}
     {kind==='back'&&<i className="coil"/>}
     {kind==='glass'&&<i className="glint"/>}</span>
    <span className="layerLabel"><b>{name}</b><small>{note}</small></span>
   </button>)}
 </div>
}
function ScaleView({model,name}){
 const mm=[[147.6,71.6],[159.9,76.7],[137.9,66.4],[155.1,130.1]][model]
 const [h,w]=mm
 const [hand,setHand]=React.useState('M'),[calibration,setCalibration]=React.useState(100)
 return <div className="scaleLab"><div className="scaleView" style={{'--calibration':calibration/100}}>
  <div className="scalePhone" style={{aspectRatio:w+'/'+h}}><small>{name}</small></div><div className="scaleCard"><small>85.6 × 54 mm card</small></div>
  <div className="dim dimH"><span>{h} mm</span></div><div className="dim dimW"><span>{w} mm</span></div><div className="scaleThickness">Side profile <b>7.8 mm</b><i/></div>
  <div className={'handReach hand-'+hand}><i/><span>One-hand reach</span></div>
 </div><div className="scaleControls"><div><b>Hand reach</b><div className="sxChips">{['S','M','L'].map(v=><button key={v} aria-pressed={hand===v} onClick={()=>setHand(v)}>{v}</button>)}</div></div><label>Calibrate to your card <output>{calibration}%</output><input type="range" min="85" max="115" value={calibration} onChange={e=>setCalibration(Number(e.target.value))}/></label></div><p className="scaleDisclaimer">Illustrative comparison. Adjust until the card matches a physical card on your screen; this cannot guarantee real-world sizing across displays.</p></div>
}

function StudioDevice({color,model}){
 const [active,setActive]=React.useState(null)
  const phone=phoneModels[model]
 const triple=model===1||model===3
 const details=model===0?hotspots:[
  {...hotspots[0],title:triple?'Three lenses. Three perspectives.':'Two lenses. One compact body.',rows:[[triple?'50 MP':'48 MP','Main camera'],['Wide','Ultrawide camera'],...(triple?[[model===1?'5×':'Tele','Telephoto camera']]:[])]},
  {...hotspots[1],title:phone.name,rows:[['Screen',phone.spec.split(' · ')[0]]]}
 ]
 const [hover,preview]=React.useState(null)
 const [lens,pick]=React.useState(0)
 const [turned,setTurned]=React.useState(false)
 const [mode,setMode]=React.useState('Explore')
 const [part,setPart]=React.useState(null)
 const [explode,setExplode]=React.useState(1)
 const detailRef=React.useRef(null)

 React.useEffect(()=>{
  if(mode!=='Detail'||!active)return
  const dismiss=e=>{
   if(e.type==='pointerdown'&&(detailRef.current?.contains(e.target)||e.target.closest?.('.zone,.featureBar,.modeBar')))return
   setActive(null);preview(null)
  }
  document.addEventListener('pointerdown',dismiss)
  const escape=e=>{if(e.key==='Escape')dismiss(e)}
  document.addEventListener('keydown',escape)
  return()=>{document.removeEventListener('pointerdown',dismiss);document.removeEventListener('keydown',escape)}
 },[mode,active])

 const {resetSpin,...spin}=useSpin(deg=>{preview(null);setActive(null);setTurned(deg%360!==0)})
 function home(){
  const el=pair.current
  resetSpin(el)

 }
 const pair=React.useRef(null)
 React.useEffect(()=>{
  const el=pair.current,stage=el?.closest('.studio.twin'),product=stage?.closest('.product'),dialog=product?.closest('dialog')
  if(!el||!stage||!product||!dialog)return
  let frame=0
  const update=()=>{
   cancelAnimationFrame(frame)
   frame=requestAnimationFrame(()=>{
    const start=product.getBoundingClientRect().top-dialog.getBoundingClientRect().top+dialog.scrollTop
    const distance=Math.max(1,product.offsetHeight-stage.offsetHeight)
    const progress=matchMedia('(prefers-reduced-motion: reduce)').matches?0:Math.max(0,Math.min(1,(dialog.scrollTop-start)/distance))
    stage.style.setProperty('--scroll-spin',(progress*180)+'deg')
   })
  }
  dialog.addEventListener('scroll',update,{passive:true});window.addEventListener('resize',update);update()
  return ()=>{cancelAnimationFrame(frame);dialog.removeEventListener('scroll',update);window.removeEventListener('resize',update);stage.style.removeProperty('--scroll-spin')}
 },[model,mode])
 const feature=hover||active
 const spot=details.find(h=>h.id===(hover==='camera'?active:feature))
 function inspect(e){
  if(e.pointerType!=='mouse'||e.buttons)return
  const rect=e.currentTarget.getBoundingClientRect()
  const x=(e.clientX-rect.left)/rect.width,y=(e.clientY-rect.top)/rect.height
  pick(triple&&x>.49&&y>.2&&y<.8?2:y>.49?1:0)
  preview('camera')
 }
 function toggle(id){
  if(turned)home();const next=active===id?null:id
  preview(null);setActive(next)
 }
 return <div className="studio twin" data-mode={mode} data-feature={feature} data-lens={lens} data-explode={hover==='camera'||(!hover&&active==='camera'&&matchMedia('(hover:none)').matches)}>
  <div className="modeBar" role="tablist" aria-label="Viewing mode">{['Explore','Detail','Inside','Scale'].map((name,i)=>
   <button key={name} role="tab" aria-selected={mode===name} onClick={()=>{setMode(name);setActive(null);preview(null);setPart(null);if(name!=='Explore')home()}}><small>0{i+1}</small>{name}</button>)}</div>
  {mode==='Inside'?<InsideView color={color} model={model} part={part} setPart={setPart} explode={explode}/>:
   mode==='Scale'?<ScaleView model={model} name={phone.name}/>:
  <div ref={pair} className="pair" {...spin} tabIndex={0} aria-label="Scroll or drag to rotate both phones">
   <Device id={color} model={model} studio turning={turned}/>
   {!turned&&details.map(h=><button key={h.id} className={'zone z-'+h.id} aria-label={h.label+' specs'} aria-pressed={active===h.id}
    onPointerEnter={e=>{if(h.id==='camera')inspect(e);else if(e.pointerType==='mouse')preview(h.id)}} onPointerMove={h.id==='camera'?inspect:undefined} onPointerLeave={()=>preview(null)}
    onFocus={e=>{if(e.target.matches(':focus-visible'))preview(h.id)}} onBlur={()=>preview(null)}
    onClick={()=>toggle(h.id)}><div className="point">+</div></button>)}
  </div>}
  {mode==='Detail'&&<p className="modeCaption">02 / OPTICS — Every detail matters. Hover a lens; the optics open in profile.</p>}
  {mode==='Inside'&&<div className="explodeCtl"><span>Assembled</span>
   <input type="range" min="0" max="100" value={Math.round(explode*100)} aria-label="Explode amount"
    onChange={e=>setExplode(e.target.value/100)}/><span>Exploded</span></div>}
  {mode==='Scale'&&<p className="modeCaption">04 / SCALE — Relative proportions only, until you calibrate with a real card.</p>}
  {(mode==='Explore'||mode==='Detail')&&<div className="featureBar">{turned&&<button onClick={home}>Reset ↺</button>}
   {details.map(h=><button key={h.id} aria-pressed={feature===h.id} onClick={()=>toggle(h.id)}>{h.label}</button>)}
  </div>}
  {spot?<div className="featureDetail" key={spot.id} ref={detailRef}>
   <div className="spec-kicker">{phone.name.toUpperCase()} / {spot.label.toUpperCase()}</div>
   <h3>{spot.title}</h3>
   <div className="detailGrid">

    <dl>{spot.rows.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
   </div>
   <div className="spec-note">Concept specifications · Illustration only</div>
  </div>:<div className="twinHint">{{Explore:'Drag 360° · Hover over a lens · Click for specs',Detail:'Hover a lens to open the optics · Click for specs',Inside:'03 / INSIDE — Concept illustration, not engineering data · Click a layer to focus',Scale:'Compare against the card · Proportions, not physical size'}[mode]}</div>}
  {mode==='Detail'&&<div className={'lensStudy lens-'+lens}><div className="lensScene"><i/><b>HORIZON STUDY</b><span/><small>{['1× MAIN','0.5× ULTRAWIDE',triple?'5× TELEPHOTO':'TELEPHOTO · PRO'][lens]}</small></div><div className="lensChoices" role="group" aria-label="Camera lens simulation">{['1× Main','0.5× Ultra wide',triple?'5× Telephoto':'Telephoto · Pro'].map((v,n)=><button key={v} disabled={n===2&&!triple} aria-pressed={lens===n} onClick={()=>pick(n)}>{v}</button>)}</div><small className="lensDisclaimer">Concept framing simulation · not a real camera capture</small></div>}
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
 Accessories:[["Mag Case","Snap-on · recycled shell",49,"▣","#ffe9d2","#c07a3c"],["65W GaN Charger","Two USB-C · foldable prongs",39,"⚡","#e2f2e4","#4c8a52"],["Braided Cable","USB-C · 2 m · 240 W",19,"∿","#e0e6ff","#5a6ac0"],["Watch Band","Fluoroelastomer · 4 colors",45,"⌒","#ffd9d9","#b04c4c"]]
}
const phoneModels=[
 {name:'Luma One',tag:'Light, held.',base:799,spec:'6.3″ OLED display · 48 MP dual camera',finish:0},
 {name:'Luma One Pro',tag:'The camera, unleashed.',base:1099,spec:'6.7″ OLED · 50 MP triple camera · 5× telephoto',finish:2},
 {name:'Luma One Mini',tag:'Small hand. Big day.',base:649,spec:'5.8″ OLED · 48 MP dual camera · 148 g',finish:1},
 {name:'Luma One Fold',tag:'Opens like a book.',base:1499,spec:'7.6″ folding OLED · 50 MP triple camera',finish:0}
]
const modelKeys=['one','pro','mini','fold']
function readStoreConfig(){
 const q=new URLSearchParams(location.search),model=Math.max(0,modelKeys.indexOf(q.get('model')||'one'))
 const color=Math.max(0,finishes.findIndex(([n])=>n.toLowerCase()===q.get('finish')?.toLowerCase()))
 const size=({128:0,256:1,512:2})[q.get('storage')]??0
 return{model,color,size}
}
function bundleItems(){
 const q=new URLSearchParams(location.search),bundle=q.get('bundle'),items=(q.get('items')||'phone,watch,buds').split(','),c=finishes.findIndex(([n])=>n===q.get('finish'))
 if(!bundle)return[]
 const color=Math.max(0,c),size=({128:0,256:1,512:2})[q.get('storage')]??1,phone=phoneModels[Math.max(0,modelKeys.indexOf(q.get('model')||'one'))]
 const all={phone:{name:phone.name,detail:finishes[color][0]+' / '+['128 GB','256 GB','512 GB'][size],price:phone.base+size*150,color,model:Math.max(0,modelKeys.indexOf(q.get('model')||'one'))},watch:{name:'Luma Watch S',detail:'AMOLED · sleep & recovery tracking',price:299,category:'SmartWatch',index:0,light:'#ffe3c2',dark:'#e08a4c'},buds:{name:'Luma Buds Air',detail:'Open fit · 30 h with case',price:129,category:'Earphones',index:0,light:'#e3e0ff',dark:'#7a6fd0'},halo:{name:'Luma Halo',detail:'Over-ear · 60 h battery',price:349,category:'Headphones',index:0,light:'#d2ecff',dark:'#3c7ab0'},case:{name:'Mag Case',detail:'Snap-on · recycled shell',price:49,category:'Accessories',index:0,light:'#ffe9d2',dark:'#c07a3c'}}
 const discount=bundle==='student'?70:bundle==='travel'?50:0
 return [...items.filter(k=>all[k]).map(k=>all[k]),...(discount?[{name:bundle==='student'?'Student set saving':'Travel set saving',detail:'Concept bundle discount',price:-discount,category:'Accessories',index:1,light:'#dce8ff',dark:'#596d91'}]:[])]
}
function Store({close,initialColor,initialSize}){
 const initial=readStoreConfig()
 const [cart,update]=React.useState(bundleItems)
 const [page,go]=React.useState(()=>new URLSearchParams(location.search).has('bundle')?'cart':'shop')
 const [cat,setCat]=React.useState(()=>{
  const requested=new URLSearchParams(location.search).get('cat')
  return ['SmartPhone','SmartWatch','Earphones','Headphones','Accessories'].includes(requested)?requested:'SmartPhone'
 })
 const [color,tint]=React.useState(initialColor??initial.color)
 const [size,choose]=React.useState(initialSize??initial.size)
 const [model,setModel]=React.useState(initial.model)
 const [credit,setCredit]=React.useState(0)
 const [wish,setWish]=React.useState([])
 const [recent,setRecent]=React.useState([])
 const [order,setOrder]=React.useState([])
 const [light,setLight]=React.useState('Studio')
 const [copied,setCopied]=React.useState(false)
 const [buyVisible,setBuyVisible]=React.useState(true)
 const buyRef=React.useRef(null), orderHeading=React.useRef(null)
 const [bagMessage,setBagMessage]=React.useState('')
 React.useEffect(()=>{const el=buyRef.current;if(!el)return;const io=new IntersectionObserver(([e])=>setBuyVisible(e.isIntersecting),{threshold:.2});io.observe(el);return()=>io.disconnect()},[cat,model,page])
 const phone=phoneModels[model]
 const appliedCredit=cart.some(i=>i.model!==undefined)?credit:0
 const total=Math.max(0,cart.reduce((sum,item)=>sum+item.price,0)-appliedCredit)
 const price=phone.base+size*150
 React.useEffect(()=>{if(!storeRef.current?.closest('dialog')?.open)return;const q=new URLSearchParams(location.search);q.set('project','luma');q.set('store','1');q.set('model',modelKeys[model]);q.set('finish',finishes[color][0].toLowerCase());q.set('storage',['128','256','512'][size]);history.replaceState(null,'','?'+q.toString())},[model,color,size])
 const specs=['128 GB','256 GB','512 GB']
 const storageGuide=[['For everyday essentials.','Social media, streaming and casual photography.'],['Room for more.','More photos, videos, apps and games.'],['Made for creators.','Large files, 4K videos and offline content.']]
 const cats=['SmartPhone','SmartWatch','Earphones','Headphones','Accessories']
 function addToBag(item){
  update(items=>[...items,item])
  setBagMessage(item.name+' added to your bag.')
  go('cart')
 }
 function addPhone(){
  addToBag({name:phone.name,detail:finishes[color][0]+' / '+specs[size],price,color,model})
 }
 React.useEffect(()=>setCopied(false),[model,color,size])
 async function copyShareLink(){
  const url=new URL(location.href)
  url.search=new URLSearchParams({project:'luma',store:'1',model:modelKeys[model],finish:finishes[color][0].toLowerCase(),storage:String([128,256,512][size])})
  url.hash=''
  try{
   await navigator.clipboard.writeText(url.href)
   setCopied(true)
  }catch{
   setCopied('failed')
  }
 }
 function pickModel(n){setCopied(false);setModel(n);tint(phoneModels[n].finish);setRecent(r=>[n,...r.filter(x=>x!==n)].slice(0,3))}
 const [stockLabel,stockKind]=stockFor(model,color,size)
 const storeRef=React.useRef(null),modelsRef=React.useRef(null),selectedModel=React.useRef(model),wheelState=React.useRef({delta:0,until:0})
 selectedModel.current=model
 React.useEffect(()=>{
  const strip=modelsRef.current
  if(!strip||cat!=='SmartPhone'||page!=='shop')return
  const onWheel=e=>{
   if(Math.abs(e.deltaY)<Math.abs(e.deltaX))return
   const direction=e.deltaY>0?1:-1
   if((selectedModel.current===0&&direction<0)||(selectedModel.current===phoneModels.length-1&&direction>0)){wheelState.current.delta=0;return}
   e.preventDefault()
   const state=wheelState.current,now=performance.now()
   if(now<state.until)return
   state.delta+=e.deltaY
   if(Math.abs(state.delta)<52)return
   const next=Math.max(0,Math.min(phoneModels.length-1,selectedModel.current+(state.delta>0?1:-1)))
   state.delta=0;state.until=now+420
   if(next!==selectedModel.current)pickModel(next)
  }
  strip.addEventListener('wheel',onWheel,{passive:false})
  return ()=>strip.removeEventListener('wheel',onWheel)
 },[cat,page])
 React.useLayoutEffect(()=>{
  const dialog=storeRef.current.closest('dialog')
  dialog.scrollTop=0
  if(dialog.open&&page!=='shop')orderHeading.current?.focus({preventScroll:true})
 },[cat,page])
 return <div className="store" ref={storeRef}>
  <div className="bar">
   <button onClick={close}>← Portfolio</button>
   <button className="logoBtn" onClick={()=>{setCat('SmartPhone');go('shop')}}><LumaMark/> Luma</button>
   <nav className="cats">{cats.map(c=><button key={c} aria-pressed={cat===c&&page==='shop'} onClick={()=>{setCat(c);go('shop')}}>{{SmartPhone:'Phones',SmartWatch:'Watches',Earphones:'Earbuds',Headphones:'Headphones',Accessories:'Accessories'}[c]}</button>)}<a className="aboutStoreLink" href="?project=luma-about">About</a></nav>
   <button onClick={()=>{setBagMessage('');go('cart')}}>Bag ({cart.length}){wish.length?' · ♥ '+wish.length:''}</button>
  </div>
  <div className="shelf" data-store-page={page} key={page+cat}>
   <div className="notice">CONCEPT STORE　 /　 No real payments</div>
   {page==='shop'?(cat==='SmartPhone'?<>
    <div className="banner b-SmartPhone">
     <div><div className="banner-cat">{cat}</div><h2>{phone.name}.</h2><p>{phone.tag} {phone.spec}.</p></div>
     <Device id={color} model={model}/>
    </div><div className="models" ref={modelsRef} role="group" aria-label="Scroll to switch phone models">{phoneModels.map((m,n)=>
     <div key={m.name} className="model-card" role="button" tabIndex={0} aria-label={'View '+m.name} aria-pressed={model===n} onClick={()=>pickModel(n)} onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();pickModel(n)}}}>
      <button className="wishBtn" aria-label={(wish.includes(n)?'Remove ':'Save ')+m.name+(wish.includes(n)?' from':' to')+' wishlist'} title={wish.includes(n)?'Saved':'Save for later'} aria-pressed={wish.includes(n)} onClick={e=>{e.stopPropagation();setWish(w=>w.includes(n)?w.filter(x=>x!==n):[...w,n])}}>{wish.includes(n)?'♥':'♡'}</button>
      <Device id={m.finish} model={n}/><b>{m.name}</b><small>{m.tag}</small><span>From ${m.base}</span>
     </div>)}</div><div className="modelScrollHint"><span aria-hidden="true">↕</span> Scroll over the models to switch phones</div>
    {!!recent.length&&<div className="sxRecent">Recently viewed {recent.map(n=><button key={n} onClick={()=>pickModel(n)}>{phoneModels[n].name}</button>)}</div>}
    <div className="product" style={{'--ambience':finishes[color][1],'--ambience-dark':finishes[color][2]}} data-light={light}>
     <StudioDevice key={model} color={color} model={model}/>
     <div className="config">
      <h2>{phone.name}</h2><p>{phone.spec}</p>
      <h3>Finish. {finishes[color][0]}</h3>
      <div className="colors">{finishes.map(([name,light],n)=><button key={name} aria-label={name} aria-pressed={color===n} style={{background:light}} onClick={()=>tint(n)}/>)}</div>
      <h3>Light. <span className="cfgHint">See the finish where you live.</span></h3>
      <div className="sxChips lightChips">{['Studio','Daylight','Warm','Night'].map(name=><button key={name} aria-pressed={light===name} onClick={()=>setLight(name)}>{name}</button>)}</div>
      <h3>Storage. <span className="cfgHint">How much space do you need?</span></h3>
      {specs.map((name,n)=><button key={name} className="option storageOption" aria-pressed={size===n} onClick={()=>choose(n)}><span className="storageMain"><b>{name}</b><small className="storageGuide">{storageGuide[n][0]} {storageGuide[n][1]}</small></span><small>${phone.base+n*150}{n>0&&<em className="priceDiff"> +${n*150}</em>}</small></button>)}
      <p className={'sxStock '+stockKind}><i/>{stockLabel}{stockKind==='out'?' — try another finish or storage.':''}</p>
      <button ref={buyRef} className="buy" disabled={stockKind==='out'} onClick={addPhone}>{stockKind==='out'?'Sold out':'Add to bag　·　$'+price}</button>
      <Financing amount={price}/>
      <TradeIn credit={credit} setCredit={setCredit}/>
      <Pairing finishName={finishes[color][0]} light={finishes[color][1]} dark={finishes[color][2]} bag={cart} add={item=>update(c=>[...c,item])}/>
     </div></div>
    <BatteryDay capacity={Number(phoneSpecs[model].battery.match(/[\d,]+/)[0].replace(',',''))}/>
    <ShopTabs models={phoneModels} current={model} pick={pickModel} model={model} name={phone.name}/>
    <div className="buyBar" data-show={!buyVisible} aria-hidden={buyVisible} inert={buyVisible}><div><b>{phone.name}</b><small>{finishes[color][0]} · {specs[size]}</small></div>
      <button className="copyCfg" onClick={copyShareLink}>{copied===true?'Share link copied ✓':copied==='failed'?'Could not copy · retry':'Copy share link'}</button>
     <span className="buyBarPrice">${price}</span>
     <button className="buy" disabled={stockKind==='out'} onClick={addPhone}>{stockKind==='out'?'Sold out':'Add to bag'}</button></div>
    </>:
    <Gear category={cat} items={catalog[cat]} add={addToBag}/>):    page==='done'?<UnboxingTracking items={order} close={close}/>:
    <><h2 ref={orderHeading} tabIndex={-1}>{page==='cart'?'Your bag':'Review order'}</h2>
    {page==='cart'&&bagMessage&&<p className="bagFeedback" role="status">{bagMessage}</p>}
    {!cart.length&&<p>Your bag is empty.</p>}
    {cart.map((item,n)=><div className="line" key={n}>
     {item.color!==undefined?<Device id={item.color} model={item.model}/>:
      <ProductArt {...item}/>}
     <div>{item.name} · ${item.price}<br/>{item.detail}</div>
     {page==='cart'&&<button onClick={()=>update(cart.filter((_,i)=>i!==n))}>Remove</button>}</div>)}
    {!!cart.length&&<>{appliedCredit>0?<p className="sxCredit">Trade-in credit −${appliedCredit}</p>:credit>0&&<p className="sxCredit">Trade-in credit −${credit} applies once a phone is in your bag.</p>}<h3>Total　${total} USD</h3>
    <Financing amount={total}/>
    <button className="buy" onClick={()=>{if(page==='cart')go('review');else{setOrder(cart);update([]);go('done')}}}>{page==='cart'?'Checkout →':'Simulate purchase ✓'}</button></>}
    <button className="back" onClick={()=>go(page==='cart'?'shop':'cart')}>← {page==='cart'?'Continue shopping':'Edit bag'}</button></>}
  </div>
 <div className="credits">“Wireless Earbuds” and “Over-Ear Headphones” by <a href="https://vinish.dev/free-3d-models/" target="_blank" rel="noreferrer">vinish.dev</a> · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · Recolored and animated for Luma.</div>
 </div>
}
const projects = [
 ["Luma","E-commerce website"],
 ["Whereabouts","Mobile app concept","Where did I put it?","One photo when you put something down; one search when you need it back. Whereabouts remembers the place and time so you do not have to — no tags, no typing, no digging through your camera roll.",null,null,"Concept"],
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
function LumaStudy(){
 const store=React.useRef(null)
 const params=new URLSearchParams(location.search)
 const requestedFinish=finishes.findIndex(([name])=>name.toLowerCase()===params.get('finish')?.toLowerCase())
 const [color,tint]=React.useState(requestedFinish>=0?requestedFinish:0)
 const [size,choose]=React.useState(({128:0,256:1,512:2})[params.get('storage')]??1)
 const [light,setLight]=React.useState('Studio')
 const [cameraOpen,setCameraOpen]=React.useState(false)
 const [storyBeat,setStoryBeat]=React.useState(0)
 const beatRefs=React.useRef([])
 const open=()=>store.current.showModal()
 React.useEffect(()=>{
  document.title="Luma — Case Study · Jane Lou"
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting)setStoryBeat(Number(entry.target.dataset.beat))}),{threshold:.55})
  beatRefs.current.filter(Boolean).forEach(el=>observer.observe(el))
  if(new URLSearchParams(location.search).get('store')==='1')store.current?.showModal()
  return()=>observer.disconnect()
 },[])
 return <main className="study">
  <header><b>✳ &nbsp; Jane Lou</b><nav><a href="?project=luma-about">About Luma ↗</a><a href="./#work">← Selected work</a></nav></header>
  <article>
   <div className="storyHero">
    <div><div className="label">LUMA　 /　 CONCEPT STORE</div>
    <h1>Buying a phone<br/>you can’t hold<i>.</i></h1>
    <p>How can someone check the finish, compare storage options and know the price without losing sight of the phone?</p>
    <button className="demoLink" onClick={open}>Try the store ↗</button></div>
    <Device id={0} interactive/>
   </div>
   <div className="chapter"><div className="label">01　 /　 THE PROBLEM</div><div>
    <h2>Three choices, one decision.</h2>
    <p>Imagine choosing a blue phone, then scrolling past the photos to compare storage. By the time you reach the price, can you still tell which finish you picked?</p>
    <p>For Luma, I wanted shoppers to check those choices together before adding a phone to their bag.</p>
   </div></div>
   <div className="chapter"><div className="label">02　 /　 INTERACTION DESIGN</div><div>
    <h2>Keep the phone in view.</h2>
    <p>In the store, you can inspect the front and back together and explore the camera lenses. The finish updates in place, and the purchase button shows the price of your configuration.</p>
    <p>Try changing the finish and storage in this smaller version of the configurator.</p>
   </div></div>
   <section className="studyShowcase" id="story-motion" aria-label="Scroll through the product interaction">
    <div className="showcaseBeats">
     <article className={'showcaseBeat'+(storyBeat===0?' isActive':'')} data-beat="0" ref={el=>beatRefs.current[0]=el}><span>01 / FINISH</span><h3>See the color in context.</h3><p>The phone stays visible while the finish changes in place.</p></article>
     <article className={'showcaseBeat'+(storyBeat===1?' isActive':'')} data-beat="1" ref={el=>beatRefs.current[1]=el}><span>02 / CAMERA</span><h3>Inspect the details.</h3><p>Open the camera note to see a concept lens stack.</p></article>
     <article className={'showcaseBeat'+(storyBeat===2?' isActive':'')} data-beat="2" ref={el=>beatRefs.current[2]=el}><span>03 / CONFIGURATION</span><h3>Keep the choice together.</h3><p>Finish, storage and price update as one configuration.</p></article>
    </div>
    <div className={'showcaseDevice beat-'+storyBeat} data-beat={storyBeat}><Device id={color} interactive/><span className="showcaseMarker">LUMA ONE · {['FINISH','CAMERA','CONFIG'][storyBeat]}</span></div>
   </section>
   <div className="sample" id="interaction-preview" data-light={light}>
    <div className="sampleDeviceWrap">
     <Device id={color} interactive/>
     <button className="cameraHotspot" aria-expanded={cameraOpen} aria-label={cameraOpen?'Close camera detail':'Explore camera detail'} onClick={()=>setCameraOpen(!cameraOpen)}><i/>Camera detail</button>
     {cameraOpen&&<div className="cameraBreakdown" role="status"><span>CONCEPT CAMERA STACK</span><b>Cover glass</b><i/><b>Coated lens</b><i/><b>Image sensor</b><small>Tap the hotspot again to close.</small></div>}
    </div>
    <div><div className="label">INTERACTIVE PREVIEW</div><h2>Luma One</h2>
     <p>Finish · {finishes[color][0]}</p>
     <div className="colors">{finishes.map(([name,light],n)=><button key={name} aria-label={name} aria-pressed={color===n} style={{background:light}} onClick={()=>tint(n)}/>)}</div>
      <h3>Light. <span className="cfgHint">See the finish where you live.</span></h3>
      <div className="sxChips lightChips">{['Studio','Daylight','Warm','Night'].map(name=><button key={name} aria-pressed={light===name} onClick={()=>setLight(name)}>{name}</button>)}</div>
     <p>Storage</p><div className="storage">{[128,256,512].map((gb,n)=><button key={gb} aria-pressed={size===n} onClick={()=>choose(n)}>{gb} GB</button>)}</div>
     <div className="estimate" aria-live="polite" key={color+'-'+size}>${799+size*150} USD</div>
     <p className="configSummary">Selected · {finishes[color][0]} · {[128,256,512][size]} GB</p>
     <button className="demoLink configStoreLink" onClick={open}>Try this configuration in the store ↗</button>
    </div>
   </div>
   <section className="studyPrinciples" id="design-principles"><div className="label">03　 /　 DESIGN PRINCIPLES</div><h2>Three rules behind the experience.</h2><div className="principleCards"><a href="#interaction-preview"><small>01 / PRODUCT FIRST</small><b>Keep the phone in view.</b><span>Finish, storage and price stay beside the product as the configuration changes.</span><i>Try the configurator ↘</i></a><a href="#story-motion"><small>02 / MOTION WITH PURPOSE</small><b>Let motion explain.</b><span>Scroll through the story to see the device turn as each interaction comes into focus.</span><i>Explore the scroll sequence ↘</i></a><a href="#interaction-preview"><small>03 / INFORMATION WITHOUT NOISE</small><b>Reveal detail on demand.</b><span>Camera notes and plain language appear when someone asks for them.</span><i>Open camera detail ↘</i></a></div></section>
   <div className="chapter"><div className="label">04　 /　 NEXT TEST</div><div>
    <h2>Where do people hesitate?</h2>
    <p>I’d ask five people to choose a Glacier Luma One with 256 GB of storage. Before they open the bag, I’d ask them to name the finish and price, and note which details they go back to check.</p>
    <p>On mobile, I’d compare tapping the phone to flip it with a labeled front/back control.</p>
    <button className="demoLink" onClick={open}>Try the store ↗</button><p className="disclaimer">Concept store · No real payments</p>
   </div></div>
  </article>
  <a className="returnLink" href="./#work">← Back to selected work</a>
  <dialog className="shopDialog" aria-label="Luma demo store" ref={store} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><Store close={()=>store.current.close()} initialColor={color} initialSize={size}/></dialog>
 </main>
}
function App(){
 const dialog=React.useRef(null),store=React.useRef(null)
 const [i,select]=React.useState(0)
 const p=projects[i]
 React.useEffect(()=>{
  if(['#work','#about'].includes(location.hash)){
   document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
  }
  const els=document.querySelectorAll('section>.projectItem,footer')
  els.forEach((el,n)=>{el.classList.add('reveal');el.style.transitionDelay=(n%3)*0.08+'s'})
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0.12})
  els.forEach(el=>io.observe(el))
  return ()=>io.disconnect()
 },[])
 return <main className="portfolioHome" id="top">
  <header><a className="portfolioName" href="#top">✳ Jane Lou</a><nav><a href="#work">Selected work ↓</a><a href="#about">About</a></nav></header>
  <div className="stage"><Orbit/></div><div className="workHeading"><h2 id="work">Selected work</h2><p>Product design, interaction, and research tools.</p></div>
  <section className="portfolioProjects" aria-labelledby="work">{[0,2,1].map(n=>{
   const [name,type]=projects[n]
   const descriptions=['A concept store for inspecting a phone and configuring it while keeping the device in view.','A phone app that remembers where you put things — snap a photo, search it later.','A bilingual workspace for reviewing Mandarin transcripts and checking audio alignment.']
   function openProject(){
    if(n===0){store.current.showModal();return}
    if(n===1){location.href='?project=where#app';return}
    select(n)
    dialog.current.showModal()
   }
   return <article className={'projectItem project-'+n} key={name}>
    <div className={'cover c'+n}>
     {n===1?<WhereCover/>:
     n===2?<SpeechCover/>:
     <div className="poster"><div><div className="stamp"><LumaMark/>　CONCEPT STORE</div><div className="brand">Luma One</div></div>
     <Device id={0} interactive/></div>}
    </div>    <div className="projectCaption">
     <div><div className="projectMeta">{n===0?'E-commerce · Interaction design':type} · {n===2?'Research lab project':'Concept'}</div><h3>{name}</h3><p>{descriptions[n]}</p></div>
     <div className="projectActions">{n===0&&<a href="?project=luma">Read case study ↗</a>}{n===1&&<a href="?project=where">Read case study ↗</a>}<button onClick={openProject}>{n===0?'Try the store ↗':n===1?'Try the app ↗':'View project ↗'}</button></div>
    </div>
   </article>
  })}</section>
  <footer id="about">
   <h2>About</h2>
   <div className="about-grid">
    <p>I study Cognitive Science at UC Davis and minor in Statistics. At the Ferreira Lab, I’ve worked with 40+ participants on Mandarin speech and memory studies. Listening for what a transcript misses inspired Speech Review.</p>
    <div className="contact">
     <p>Open to UX research and product roles in Davis, Sacramento and the Bay Area.</p>
     <a href="https://github.com/stardust5minus" target="_blank" rel="noreferrer">GitHub ↗</a>
     <a href="https://github.com/stardust5minus/speech-review" target="_blank" rel="noreferrer">Speech Review repo ↗</a>
    </div>
   </div>
   <div className="foot-line"><span>✳ Jane Lou</span><span>UI/UX · UX Research · Language technology</span></div>
  </footer>
  <dialog className="shopDialog" aria-label="Luma demo store" ref={store} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><Store close={()=>store.current.close()}/></dialog><dialog ref={dialog}><button autoFocus onClick={()=>dialog.current.close()}>Close ×</button><p>{p[6]} / {p[0]}</p><h2>{p[2]}</h2><p>{p[3]}</p>{p[4]&&<a className="dialog-link" href={p[4]} target="_blank" rel="noreferrer">{p[5]}</a>}</dialog>
 </main>
}
const route=new URLSearchParams(location.search).get('project')
createRoot(document.getElementById('root')).render(route==='luma-about'?<About/>:route==='luma'?<LumaStudy/>:route==='where'?<WhereStudy/>:<App/>)


