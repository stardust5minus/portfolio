import {useSpin} from './useSpin.jsx'
import {Gear,ProductArt} from './Gear.jsx'
import About from './About.jsx'
import WhereStudy from './Where.jsx'
import {Device,finishes} from './LumaProducts.jsx'
import {ShopTabs,Pairing,TradeIn,Quiz,Financing,BatteryDay,phoneSpecs,stockFor,UnboxingTracking} from './ShopExtras.jsx'
import React from "react"

import filmPoster from './film-poster.jsx'
import productFilm from './whereabouts-film-edit.mp4?url'
import lumaFilm from './luma-one-film.mp4?url'
import lumaFilmPoster from './luma-film-poster.jpg'
import './motion.css'
import './type.css'
import Front from './Front.jsx'
import './mobile.css'
import './palette.css'
import {createRoot} from "react-dom/client"

function pauseBackgroundMedia(){
 document.dispatchEvent(new Event('luma:store-open'))
 document.querySelectorAll('video').forEach(video=>video.pause())
}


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
 {name:'Luma One',tag:'Light in your hand.',base:799,spec:'6.3″ OLED display · 48 MP dual camera',finish:0},
 {name:'Luma One Pro',tag:'Get closer with 5× zoom.',base:1099,spec:'6.7″ OLED · 50 MP triple camera · 5× telephoto',finish:2},
 {name:'Luma One Mini',tag:'Made for one hand.',base:649,spec:'5.8″ OLED · 48 MP dual camera · 148 g',finish:1},
 {name:'Luma One Fold',tag:'Unfold a bigger screen.',base:1499,spec:'7.6″ folding OLED · 50 MP triple camera',finish:0}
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
 React.useEffect(()=>{if(initialColor!=null)tint(initialColor)},[initialColor])
 const [size,choose]=React.useState(initialSize??initial.size)
 React.useEffect(()=>{if(initialSize!=null)choose(initialSize)},[initialSize])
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
   if(e.ctrlKey||e.metaKey||e.target.closest(".wishBtn")||Math.abs(e.deltaY)<Math.abs(e.deltaX))return
   const direction=e.deltaY>0?1:-1
   if((selectedModel.current===0&&direction<0)||(selectedModel.current===phoneModels.length-1&&direction>0)){wheelState.current.delta=0;return}
   const state=wheelState.current,now=performance.now()
   if(now<state.until)return
   e.preventDefault()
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
   <div className="notice">Concept store · No real payments</div>
   {(page==='cart'||page==='review')&&<nav className="checkoutProgress" aria-label="Checkout progress">
    <span aria-current={page==='cart'?'step':undefined}><i>01</i> Bag</span><b aria-hidden="true"/><span aria-current={page==='review'?'step':undefined}><i>02</i> Review order</span>
   </nav>}
   {page==='shop'?(cat==='SmartPhone'?<>
    <div className="banner b-SmartPhone">
     <div><div className="banner-cat">{cat}</div><h2>{phone.name}.</h2><p>{phone.tag} {phone.spec}.</p></div>
     <Device id={color} model={model}/>
    </div><div className="models" ref={modelsRef} role="group" aria-label="Scroll to switch phone models">{phoneModels.map((m,n)=>
     <div key={m.name} className="model-card" data-selected={model===n} style={{'--tone':finishes[m.finish][1]}}>
      <button className="jlPick" aria-label={'View '+m.name} aria-pressed={model===n} onClick={()=>pickModel(n)}/>
      <i className="jlIndex" aria-hidden="true">{model===n?'✓':'0'+(n+1)}</i>
      <button className="wishBtn" aria-label={(wish.includes(n)?'Remove ':'Save ')+m.name+(wish.includes(n)?' from':' to')+' wishlist'} title={wish.includes(n)?'Saved':'Save for later'} aria-pressed={wish.includes(n)} onClick={e=>{e.stopPropagation();setWish(w=>w.includes(n)?w.filter(x=>x!==n):[...w,n])}}><svg viewBox="0 0 24 24" width="19" height="19" aria-hidden="true"><path d="M12 20.5 3.8 12.4C-1.8 6.4 6.6-.4 12 5.5 17.4-.4 25.8 6.4 20.2 12.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round"/></svg></button>
      <Device id={m.finish} model={n}/><b>{m.name}</b><small>{m.spec.split(" · ")[0]}</small><span>From ${m.base}</span>
     </div>)}</div><div className="modelScrollHint"><span aria-hidden="true">↕</span> Choose a model or scroll to compare</div>
    {!!recent.length&&<div className="sxRecent">Recently viewed {recent.map(n=><button key={n} onClick={()=>pickModel(n)}>{phoneModels[n].name}</button>)}</div>}
    <div className="product" style={{'--ambience':finishes[color][1],'--ambience-dark':finishes[color][2]}} data-light={light}>
     <StudioDevice key={model} color={color} model={model}/>
     <div className="config">
      <h2>{phone.name}</h2><p>{phone.spec}</p>
      <h3>Finish. {finishes[color][0]}</h3>
      <div className="colors">{finishes.map(([name,light],n)=><button key={name} aria-label={name} aria-pressed={color===n} style={{background:light}} onClick={()=>tint(n)}/>)}</div>
      <h3>Lighting. <span className="cfgHint">See how the color changes.</span></h3>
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
 ["Luma","Product ecosystem · Concept store"],
 ["Whereabouts","Mobile app · Concept prototype","Where did I put it?","A photo-first memory for everyday objects. Save where something is, then find it by name, place or voice.",null,null,"Concept"],
 ["Speech Review","Research tool · Open source","Where does one word end?","A browser workspace for reviewing Mandarin transcripts against audio and correcting word-level alignment in place.","https://github.com/stardust5minus/speech-review","View on GitHub ↗","Real project"]
]
const SpeechCover=React.memo(function SpeechCover(){
 return <a className="speechArt" href={projects[2][4]} target="_blank" rel="noreferrer" aria-label="Speech Review on GitHub">
  <svg viewBox="0 0 720 460" width="100%" role="img" aria-label="Concept waveform aligned to the words I remember that day">
   <defs><linearGradient id="soundInk"><stop stopColor="#829ec8"/><stop offset=".25" stopColor="#e0fbff"/><stop offset=".518" stopColor="#80d9ff"/><stop offset=".52" stopColor="#ffe0af"/><stop offset="1" stopColor="#bb877c"/></linearGradient></defs>
   <g fill="#c4d0de" fontFamily="monospace" fontSize="18" letterSpacing="2">
    <text x="44" y="56">SPEECH / 01</text><text x="676" y="56" textAnchor="end">CONCEPT</text>
   </g>
   <path d="M44 104H676M44 330H676M44 400H676M158 330V400M546 330V400" stroke="#bad7ff44"/>
   {Array.from({length:81},(_,i)=><path key={i} d={'M'+(44+i*7.9)+' 104v'+(i%10?5:13)} stroke="#b8cce17a"/>)}
   <g fill="none" stroke="url(#soundInk)" strokeWidth="1.45">
    {Array.from({length:42},(_,i)=>{
     const t=i/41
     const points=Array.from({length:159},(_,j)=>{
      const x=44+4*j
      const amp=[[99,32,39],[213,31,53],[279,41,95],[339,19,30],[454,46,70],[598,42,82]].reduce((v,[c,w,h])=>v+h*Math.exp(-(((x-c)/w)**2)),3)
      return x+','+(222+amp*Math.sin(x*.035+t*5.3)*Math.cos(x*.009+t*2.4)).toFixed(1)
     })
     return <polyline key={i} points={points.join(' ')} opacity={.3+.5*t}/>
    })}
   </g>
   <path d="M372 104V400" stroke="#fff" strokeWidth="2"/><path d="M365 104h14l-7 10Z" fill="white"/>
   <g fill="#edf5ff" fontSize="26" textAnchor="middle"><text x="101" y="374">I</text><text x="265" y="374">remember</text><text x="459" y="374">that</text><text x="611" y="374">day</text></g>
  </svg>
 </a>
})
function LumaStudy(){
 React.useEffect(()=>{if(location.hash==="#interaction-preview")document.getElementById("interaction-preview")?.scrollIntoView({behavior:"instant"})},[])
 const store=React.useRef(null)
 const params=new URLSearchParams(location.search)
 const requestedFinish=finishes.findIndex(([name])=>name.toLowerCase()===params.get('finish')?.toLowerCase())
 const [color,tint]=React.useState(requestedFinish>=0?requestedFinish:0)
 const [size,choose]=React.useState(({128:0,256:1,512:2})[params.get('storage')]??1)
 const [light,setLight]=React.useState('Studio')
 const [cameraOpen,setCameraOpen]=React.useState(false)
 const [storyBeat,setStoryBeat]=React.useState(0)
 const beatRefs=React.useRef([])
 const open=()=>{pauseBackgroundMedia();store.current.showModal()}
 React.useEffect(()=>{
  document.title="Luma — Case Study · Jane Lou"
  const media=window.matchMedia('(max-width:740px)')
  let observer
  const observeBeats=()=>{
   observer?.disconnect()
   if(media.matches){setStoryBeat(0);return}
   observer=new IntersectionObserver(entries=>{
    if(!entries.some(entry=>entry.isIntersecting))return
    const middle=window.innerHeight*.5
    const active=beatRefs.current.filter(el=>{
     if(!el)return false
     const rect=el.getBoundingClientRect()
     return rect.bottom>0&&rect.top<window.innerHeight
    }).sort((a,b)=>{
     const ar=a.getBoundingClientRect(),br=b.getBoundingClientRect()
     return Math.abs((ar.top+ar.bottom)/2-middle)-Math.abs((br.top+br.bottom)/2-middle)
    })[0]
    if(active)setStoryBeat(Number(active.dataset.beat))
   },{threshold:.25})
   beatRefs.current.filter(Boolean).forEach(el=>observer.observe(el))
  }
  observeBeats()
  media.addEventListener?.('change',observeBeats)
  if(new URLSearchParams(location.search).get('store')==='1'){pauseBackgroundMedia();store.current?.showModal()}
  return()=>{observer?.disconnect();media.removeEventListener?.('change',observeBeats)}
 },[])
 return <main className="study">
  <header><a className="jlHome" href="./">✳ Jane Lou</a><nav><a href="?project=luma-about">About Luma ↗</a><a href="./#work">← Selected work</a></nav></header>
  <article>
   <div className="storyHero">
    <div><div className="label">LUMA　 /　 CONNECTED BRAND EXPERIENCE</div>
    <h1>One ecosystem.<br/>Everyday, in sync<i>.</i></h1>
    <p>From the first look to the final bag, explore a connected family of devices through product stories, 3D details and a store that keeps every choice in view.</p>
    <button className="demoLink" onClick={open}>Try the store ↗</button><a className="jlSkip" href="#interaction-preview">Jump to preview ↓</a></div>
    <Device id={0} interactive/>
   </div>
   <section className="studyFacts" aria-label="Project overview">
    <div><small>ROLE</small><b>Product and interaction design</b></div>
    <div><small>SCOPE</small><b>Discover · Configure · Review</b></div>
    <div><small>PRODUCT</small><b>Connected device ecosystem</b></div>
    <div><small>TOOLS</small><b>React · Three.js · CSS</b></div><div><small>STATUS</small><b>Concept store · No real payments</b></div>
   </section>
   <section className="caseAtGlance" aria-label="Luma case study at a glance"><div><small>THE CHALLENGE</small><b>Help people understand a connected device family and choose a configuration with confidence.</b></div><div><small>DESIGN RESPONSE</small><b>Keep product details, finish, storage and price visible in one continuous journey.</b></div><div><small>WHAT EXISTS</small><b>Interactive product family, 3D inspection, configurator and concept checkout.</b></div></section>
   <section className="lumaFilmSection" aria-labelledby="luma-film-heading"><div><span className="label">LUMA / BRAND FILM</span><h2 id="luma-film-heading">A connected family, made to feel simple.</h2></div><video className="lumaFilm" controls playsInline preload="metadata" aria-label="Luma brand product film" poster={lumaFilmPoster} src={lumaFilm}/></section>
   <div className="chapter"><div className="label">01　 /　 THE PROBLEM</div><div>
    <h2>Many products. One connected experience.</h2>
    <p>Shopping for a phone online removes a physical experience: you cannot hold it, compare its finishes in different light, or see how it fits into a wider device ecosystem. Product specifications on their own do not answer those questions.</p>
    <p>The design question: how might a first-time visitor move from discovering the brand to choosing a device and configuration, without losing track of what they have selected or how much it costs?</p>
    <p><strong>Role &amp; scope:</strong> Self-directed product and interaction design concept, explored through AI-assisted web prototyping, visual iteration and interactive demos. Luma is a fictional brand; the design hypothesis has not been validated with users.</p>
   </div></div>
   <div className="chapter"><div className="label">02　 /　 INTERACTION DESIGN</div><div>
    <h2>Keep the product and the decision together.</h2>
    <p>The journey starts with the full device family, then moves into 360° product details, camera layers and configuration. Finish, lighting, storage and price stay visible as a choice changes. On small screens, the camera story becomes a short, non-sticky sequence so the product, labels and next section keep their own space.</p>
    <p>The store extends the phone into a system: compare devices, explore accessories, build a bundle and try charging, battery and noise-control demonstrations. The bag carries the selected product, configuration and total into order review.</p>   </div></div>
   <section className="decisionPath" aria-label="Luma experience design process"><div className="label">HOW THE EXPERIENCE TAKES SHAPE</div><h2>From discovery to a clear decision.</h2><div className="decisionPathTrack"><article><span>01</span><b>Discover</b><p>See the device family and how products connect.</p></article><i aria-hidden="true">→</i><article><span>02</span><b>Inspect</b><p>Turn the product and explore the camera detail.</p></article><i aria-hidden="true">→</i><article><span>03</span><b>Configure</b><p>Change finish and storage with price in view.</p></article><i aria-hidden="true">→</i><article><span>04</span><b>Review</b><p>Carry the selected configuration into the demo bag.</p></article></div><p className="decisionPathNote">This is the implemented concept flow. It has not been validated with shoppers.</p></section>
   <section className="studyShowcase" id="story-motion" aria-label="Scroll through the product interaction">
    <div className="showcaseBeats">
     <article className={'showcaseBeat'+(storyBeat===0?' isActive':'')} data-beat="0" ref={el=>beatRefs.current[0]=el}><span>01 / PRODUCT FAMILY</span><h3>Start with the whole system.</h3><p>Phones, wearables, audio and accessories share one visual language.</p></article>
     <article className={'showcaseBeat'+(storyBeat===1?' isActive':'')} data-beat="1" ref={el=>beatRefs.current[1]=el}><span>02 / PRODUCT DETAIL</span><h3>Explore what’s inside.</h3><p>Turn the model and open the camera stack to understand the design.</p></article>
     <article className={'showcaseBeat'+(storyBeat===2?' isActive':'')} data-beat="2" ref={el=>beatRefs.current[2]=el}><span>03 / CONFIGURATION</span><h3>Keep choices in view.</h3><p>Compare finishes, lighting and storage while the price responds.</p></article>
    </div>
    <div className={'showcaseDevice beat-'+storyBeat} data-beat={storyBeat}>
     {storyBeat===0?<div className="showcaseFamily" aria-label="Luma product family">
      <div className="familyProduct familyPhone"><Device id={color} interactive/><b>Luma One</b></div>
      {[
       {name:'Watch S',category:'SmartWatch',index:0},
       {name:'Buds Air',category:'Earphones',index:0},
       {name:'Halo',category:'Headphones',index:0},
       {name:'Mag Case',category:'Accessories',index:0}
      ].map(item=><div className="familyProduct" key={item.name}><ProductArt category={item.category} index={item.index} light={finishes[color][1]} dark={finishes[color][2]}/><b>{item.name}</b></div>)}
     </div>:<Device id={color} interactive/>}
     <span className="showcaseMarker">LUMA {storyBeat===0?'· ECOSYSTEM':'ONE · '+['','CAMERA','CONFIG'][storyBeat]}</span>
    </div>
   </section>
   <div className="sample" id="interaction-preview" data-light={light}>
    <div className="sampleDeviceWrap">
     <Device id={color} interactive/>
     <button className="cameraHotspot" aria-expanded={cameraOpen} aria-label={cameraOpen?'Close camera detail':'Explore camera detail'} onClick={()=>setCameraOpen(!cameraOpen)}><i/>Camera detail</button>
     {cameraOpen&&<div className="cameraBreakdown" role="status"><span>CONCEPT CAMERA STACK</span><b>Cover glass</b><i/><b>Coated lens</b><i/><b>Image sensor</b><small>Tap the hotspot again to close.</small></div>}
    </div>
    <div><div className="label">PHONE CONFIGURATOR / ONE PART OF THE ECOSYSTEM</div><h2>Luma One</h2>
     <p>Finish · {finishes[color][0]}</p>
     <div className="colors">{finishes.map(([name,light],n)=><button key={name} aria-label={name} aria-pressed={color===n} style={{background:light}} onClick={()=>tint(n)}/>)}</div>
      <h3>Lighting. <span className="cfgHint">See how the color changes.</span></h3>
      <div className="sxChips lightChips">{['Studio','Daylight','Warm','Night'].map(name=><button key={name} aria-pressed={light===name} onClick={()=>setLight(name)}>{name}</button>)}</div>
     <p>Storage</p><div className="storage">{[128,256,512].map((gb,n)=><button key={gb} aria-pressed={size===n} onClick={()=>choose(n)}>{gb} GB</button>)}</div>
     <div className="estimate" aria-live="polite" key={color+'-'+size}>${799+size*150} USD</div>
     <p className="configSummary">Selected · {finishes[color][0]} · {[128,256,512][size]} GB</p>
     <button className="demoLink configStoreLink" onClick={open}>Try this configuration in the store ↗</button>
    </div>
   </div>
   <section className="decisionEvidence" aria-label="Configuration design decision"><div className="label">A DECISION, MADE VISIBLE</div><h2>Keep the choice beside the product.</h2><p className="decisionEvidenceIntro">The design constraint was continuity: compare a finish or storage size without losing the device or its updated price.</p><div className="decisionCompare"><article><small>WHEN DETAILS ARE SEPARATED</small><div className="miniSpec"><i></i><span>Finish options</span><span>Storage options</span><span>Price summary</span></div><p>People must remember a choice while moving between details.</p></article><b className="decisionArrow" aria-hidden="true">→</b><article className="decisionChosen"><small>IN THE CONFIGURATOR</small><div className="miniConfig"><i></i><div><span>Glacier　Apricot　Graphite</span><span>128 GB　256 GB　512 GB</span><strong>$949 USD</strong></div></div><p>Product, selected options and price stay together as they change.</p></article></div><a href="#interaction-preview" className="evidenceLink">See the working configurator ↓</a></section>
   <section className="studyPrinciples" id="design-principles"><div className="label">03　 /　 DESIGN DECISIONS</div><h2>Three choices, and why they matter.</h2><div className="principleCards"><a href="?project=luma-about#ecosystem"><small>01 / ONE FAMILY</small><b>Make the ecosystem visible.</b><span>Instead of isolated product pages, I used the device orbit and bundle builder to show how the family fits together. The product links keep that story connected to the store.</span><i>Explore the family ↘</i></a><a href="#story-motion"><small>02 / MOTION WITH PURPOSE</small><b>Let motion explain.</b><span>Instead of relying only on a film or specification list, I made rotation and camera layers interactive. Motion is a way to inspect a detail, not a requirement for reading the product story.</span><i>Explore product detail ↘</i></a><a href="#interaction-preview"><small>03 / CHOICES WITH CONTEXT</small><b>Keep decisions connected.</b><span>Instead of asking shoppers to remember earlier choices, I paired the model with live finish, storage and price feedback. A summary carries the selected configuration into the demo store.</span><i>Try the configurator ↘</i></a></div></section>
   <div className="chapter"><div className="label">04　 /　 NEXT TEST</div><div>
    <h2>Does the whole system make sense?</h2>
    <p>Next, I would observe first-time visitors choosing a phone finish and storage, explaining the price difference, and building a student or travel set. I would record whether they can finish without help, any backtracking or misselections, and whether they can explain the final price.</p>
    <p>I would repeat the same tasks on a narrow phone viewport and with reduced motion. The goal is to see whether the interactive demos actually support decisions without obscuring controls. These are proposed tests, not measured results.</p>
    <button className="demoLink" onClick={open}>Try the store ↗</button><p className="disclaimer">Concept store · No real payments</p>
   </div></div>
  </article>
  <nav className="jlNext"><a href="./#work">← Selected work</a><a href="?project=where">Next project · Whereabouts ↗</a></nav>
  <dialog className="shopDialog" aria-label="Luma demo store" ref={store} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><Store close={()=>store.current.close()} initialColor={color} initialSize={size}/></dialog>
 </main>
}
function FilmPreview({src=productFilm,label='Whereabouts product film',poster=filmPoster,className='',active=true}){
 const ref=React.useRef(null)
 React.useEffect(()=>{
  const video=ref.current
  let visible=false, resume=active&&!matchMedia('(prefers-reduced-motion: reduce)').matches
  function sync(){
   if(!active||!visible||document.hidden){
    if(!video.paused){resume=true;video.pause()}
   }else if(resume){
    resume=false
    video.play().catch(()=>{})
   }
  }
  function stopForStore(){resume=false;video.pause()}
  const observer=new IntersectionObserver(([entry])=>{
   visible=entry.intersectionRatio>=.25
   sync()
  },{threshold:[0,.25]})
  observer.observe(video)
  document.addEventListener('visibilitychange',sync)
  document.addEventListener('luma:store-open',stopForStore)
  return ()=>{
   observer.disconnect()
   document.removeEventListener('visibilitychange',sync)
   document.removeEventListener('luma:store-open',stopForStore)
   video.pause()
  }
 },[active])
 return <video ref={ref} className={'jlMovie '+className} muted controls playsInline preload="metadata" aria-label={label} poster={poster} src={src} onEnded={e=>e.currentTarget.pause()}/>
}
function LumaFlipBook({finish,setFinish}){
 const ref=React.useRef(null)
 const [opened,setOpened]=React.useState(false),[productSide,setProductSide]=React.useState(false)
 React.useEffect(()=>{const node=ref.current;if(!node)return;const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setOpened(true);io.disconnect()}},{threshold:.22});io.observe(node);return()=>io.disconnect()},[])
 return <div ref={ref} className={'lumaFlipBook'+(opened?' isOpened':'')} data-side={productSide?'product':'film'}>
  <div className="lumaBookSpine" aria-hidden="true"/>
  <div className="lumaBookSheet lumaBookFilm"><FilmPreview src={lumaFilm} poster={lumaFilmPoster} label="Luma One product film" className="lumaPromo" active={!productSide}/></div>
  <div className="lumaBookSheet lumaBookProduct"><div className="lumaBookProductInner"><span className="lumaBookLabel">LUMA ONE / PRODUCT VIEW</span><Device id={finish} interactive/><div className="lumaBookFinishes" role="group" aria-label="Phone finish">{finishes.map(([name,light],i)=><button key={name} aria-label={name} aria-pressed={finish===i} style={{'--finish':light}} onClick={()=>setFinish(i)}/>)}</div><b>{finishes[finish][0]}</b><small>Drag to turn the phone</small></div></div>
  <div className="lumaBookTabs" role="group" aria-label="Luma showcase pages"><button type="button" aria-pressed={!productSide} onClick={()=>setProductSide(false)}>Film</button><button type="button" aria-pressed={productSide} onClick={()=>setProductSide(true)}>Phone</button></div>
 </div>
}
function Skills(){
 const skills=[
  ['Keep choices together','Luma','Finish, storage and price stay in view as the device changes.','?project=luma#interaction-preview'],
  ['Prototype the everyday moment','Whereabouts','Save a photo and place, then find the item by name, location or voice.','?project=where#app'],
  ['Make precise edits visible','Speech Review','Align each word with the recording and fine-tune its timing.','#project-2']
 ]
 return <div className="jlSkills" id="skills"><h2>How I <em>work</em></h2>
 {skills.map(([skill,title,copy,href],i)=><details key={skill} name="skill">
  <summary><i>0{i+1}</i>{skill}<small>{title}</small></summary>
  <div><p>{copy}</p><a href={href}>Explore {title} ↗</a></div>
 </details>)}</div>
}
function DesignLens(){
 const [active,setActive]=React.useState(false)
 React.useEffect(()=>{
  function key(e){
   if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]')||e.target.closest('input,textarea,select,[contenteditable]'))return
   if(e.key.toLowerCase()==='d')setActive(v=>!v)
   if(e.key==='Escape')setActive(false)
  }
  window.addEventListener('keydown',key)
  return ()=>window.removeEventListener('keydown',key)
 },[])
 React.useLayoutEffect(()=>{
  if(!active)return
  const root=document.querySelector('.portfolioHome')
  const nodes=root.querySelectorAll('.jlWords h1,.projectCaption h3,.jlSkills h2,#about h2,.projectItem>.cover')
  const obs=new ResizeObserver(entries=>{
   for(const {target:t} of entries){
    const style=getComputedStyle(t)
    t.dataset.measure=t.matches('.cover')?t.offsetWidth+' × '+t.offsetHeight+' px':style.fontFamily.split(',')[0]+' / '+Math.round(parseFloat(style.fontSize))+' px · #'+style.color.match(/d+/g).slice(0,3).map(v=>Number(v).toString(16).padStart(2,'0')).join('').toUpperCase()
    if(t.matches('.cover'))t.parentElement.dataset.size=t.dataset.measure
   }
  })
  nodes.forEach(t=>obs.observe(t))
  return ()=>{obs.disconnect();nodes.forEach(t=>{delete t.dataset.measure;delete t.parentElement.dataset.size})}
 },[active])
 return <>
 {active&&<div className="lensGrid" aria-hidden="true"/>}
 <button className="lensToggle" title="Toggle the subtle pointer light and interaction preview" aria-label={active?"Turn off design preview effects":"Turn on design preview effects"} aria-pressed={active} aria-keyshortcuts="D" onClick={()=>setActive(v=>!v)}>
 <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M2 5h12M2 11h12M5 2v12M11 2v12"/></svg>
 {active?'Exit design mode':'Design mode'}<kbd>D</kbd></button>
 </>
}
function App(){
 const [finish,setFinish]=React.useState(0)
 const store=React.useRef(null)
 React.useEffect(()=>{
  if(['#work','#about','#skills','#project-2'].includes(location.hash)){
   document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
  }
  const els=document.querySelectorAll('.portfolioProjects .projectCaption,.portfolioProjects .projectItem:not(.project-0) .cover,.portfolioHome>footer')
  const io=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    entry.target.classList.add('in')
    io.unobserve(entry.target)
   }
  },{rootMargin:'0px 0px -5% 0px'})
  els.forEach(el=>{el.classList.add('reveal');io.observe(el)})
  return ()=>io.disconnect()
 },[])
 return <main className="portfolioHome" id="top">
  <DesignLens/><header><a className="portfolioName" href="#top">✳ Jane Lou</a><nav><a href="#work">Work</a><a href="#about">About</a><a href="#contact">Contact</a></nav></header>
  <div className="stage"><Front/></div><div className="workHeading"><h2 id="work">Selected <em>work</em></h2><p>3 projects</p></div>
  <section className="portfolioProjects" aria-labelledby="work">{[0,1,2].map(n=>{
   const [name,type]=projects[n]
    const descriptions=['A concept store for a connected device family, from 360° product details to configuration and checkout.','Save an item’s photo and place. Find it later by name, location or voice.','Where does one word end and the next begin? I built a tool to check transcripts against audio and fine-tune word timing.']
   function openProject(){
    if(n===0){pauseBackgroundMedia();store.current.showModal();return}
    if(n===1){location.href='?project=where#app';return}
   }
   return <article id={'project-'+n} className={'projectItem project-'+n} key={name}>
    <div className={'cover c'+n} data-finish={n===0?finish:undefined}>
     {n===1?<FilmPreview/>:
     n===2?<SpeechCover/>:
     n===0?<LumaFlipBook finish={finish} setFinish={setFinish}/>:
     <div className="poster"><div><div className="stamp"><LumaMark/>　CONCEPT STORE</div><div className="brand">Luma One</div>
      <div className="jlFinishes" role="group" aria-label="Preview finish">{finishes.map(([name,light],i)=><button key={name} aria-label={name} aria-pressed={finish===i} onClick={()=>setFinish(i)} style={{'--chip':light}}/>)}<output>{finishes[finish][0]}</output></div></div>
     <Device key={finish} id={finish} interactive/></div>}
    </div>    <div className="projectCaption">
     <div><div className="projectMeta">0{n+1}　/　{type}</div><h3>{name}</h3><p>{descriptions[n]}</p></div>
     <div className="projectActions">{n===0&&<a href="?project=luma">Read case study ↗</a>}{n===1&&<a href="?project=where">Read case study ↗</a>}{n===2&&<a href="?project=speech">Read case study ↗</a>}{n===2?<a href={projects[n][4]} target="_blank" rel="noreferrer">{projects[n][5]}</a>:<button onClick={openProject}>{n===0?'Try the store ↗':'Try the app ↗'}</button>}</div>
    </div>
   </article>
  })}</section>
  <Skills/>
  <footer id="about">
   <h2>About <em>me</em></h2>
   <div className="about-grid">
    <p>I study Cognitive Science at UC Davis and minor in Statistics. I design interactive product experiences and research tools, then prototype them to see where a choice feels clear—and where it needs work.</p>
    <div className="contact" id="contact">
     <p>I’m looking for product design and UX research roles in Davis, Sacramento and the Bay Area.</p>
     <a href="https://github.com/stardust5minus" target="_blank" rel="noreferrer">GitHub ↗</a>
     <a href="https://github.com/stardust5minus/speech-review" target="_blank" rel="noreferrer">Speech Review repo ↗</a><a href="#top">Back to top ↑</a>
    </div>
   </div>
   <div className="foot-line"><span>✳ Jane Lou</span><span>Davis, California</span></div>
  </footer>
  <dialog className="shopDialog" aria-label="Luma demo store" ref={store} onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}><Store initialColor={finish} close={()=>store.current.close()}/></dialog> </main>
}
function SpeechStudy(){
 React.useEffect(()=>{document.title="Speech Review — Case Study · Jane Lou"},[])
 return <main className="study speechStudy"><header><a className="jlHome" href="./">✳ Jane Lou</a><nav><a href="./#project-2">← Selected work</a><a href="https://github.com/stardust5minus/speech-review" target="_blank" rel="noreferrer">GitHub ↗</a></nav></header><article>
  <div className="speechStudyHero"><div><div className="label">SPEECH REVIEW　/　RESEARCH TOOL</div><h1>Where does<br/>one word end<i>?</i></h1><p>Review a transcript against its recording, then adjust word timing where the two drift apart.</p><a className="demoLink" href="https://github.com/stardust5minus/speech-review" target="_blank" rel="noreferrer">View on GitHub ↗</a></div><div className="speechStudyArt"><SpeechCover/></div></div>
  <section className="studyFacts" aria-label="Project overview"><div><small>ROLE</small><b>Product design and implementation</b></div><div><small>TOOLS</small><b>React · Web Audio · MFA</b></div><div><small>WORKFLOW</small><b>Listen · Review · Align</b></div><div><small>STATUS</small><b>Open source prototype</b></div></section>
  <div className="chapter"><div className="label">01　 /　 THE PROBLEM</div><div><h2>Transcript and timing need to agree.</h2><p>Automatic transcription gives a useful first draft, but word boundaries can drift from the recording. Fixing one phrase often means switching between audio, text and alignment tools, then checking the same moment again.</p><p>Speech Review brings those pieces into one workspace so an annotator can hear a phrase, inspect its words and make a focused correction.</p></div></div>
  <div className="chapter"><div className="label">02　 /　 DESIGN APPROACH</div><div><h2>Make the correction easy to hear and see.</h2><p>The transcript and waveform share a timeline. Select a word boundary, listen around it and adjust its position while neighboring words update with it. The waveform gives a visual cue, while playback keeps the recording as the reference.</p><p>The workflow connects transcript review with alignment output, reducing the need to lose context between steps.</p><p><strong>My contribution:</strong> I designed and built the browser interface, including transcript review and word-boundary adjustment. The project is available as open source.</p></div></div>
  <section className="speechEvidence"><div className="label">INTERACTION DETAIL / WORD ALIGNMENT</div><h2>One boundary. Two words stay in sync.</h2><p>Moving the cut changes the adjacent word timing together. The recording remains the reference for the edit.</p><div className="speechBoundary"><div className="speechBoundaryWords"><span>I</span><b>remember</b><span>that day</span></div><div className="speechBoundaryWave"><i style={{'--h':'25%'}}/><i style={{'--h':'42%'}}/><i style={{'--h':'72%'}}/><i style={{'--h':'48%'}}/><i style={{'--h':'90%'}}/><i style={{'--h':'58%'}}/><i style={{'--h':'35%'}}/><i style={{'--h':'68%'}}/><i style={{'--h':'45%'}}/><i style={{'--h':'78%'}}/><i style={{'--h':'50%'}}/><i style={{'--h':'32%'}}/><b aria-label="Word boundary"/></div><div className="speechBoundaryTimes"><span>00:01.20</span><strong>00:01.84</strong><span>00:02.45</span></div></div><small className="evidenceDisclaimer">Illustrative example of the interaction. Timing values shown are not study data.</small></section>
  <div className="chapter"><div className="label">03　 /　 WHAT I’D TEST</div><div><h2>Does each edit feel dependable?</h2><p>I would test whether annotators can find a timing error, correct it and verify the result without replaying unrelated audio. I would also compare boundary accuracy and correction time across short and long recordings.</p><p>This is an open source research tool. These are design goals, not reported study results.</p><a className="demoLink" href="https://github.com/stardust5minus/speech-review" target="_blank" rel="noreferrer">Explore the project on GitHub ↗</a></div></div>
 </article><footer className="jlNext"><a href="./#project-2">← Back to selected work</a></footer></main>
}
const route=new URLSearchParams(location.search).get('project')
function PortfolioMotion(){
 const light=React.useRef(null)
 React.useEffect(()=>{
  const reduce=matchMedia('(prefers-reduced-motion: reduce)')
  let active,frame,x,y
  function clear(){
   cancelAnimationFrame(frame)
   light.current.hidden=true
   active?.removeAttribute('data-lit')
   active=null
  }
  function track(e){
   if(reduce.matches||e.pointerType!=='mouse')return
   const item=e.target.closest('.model-card,.gear .lineup>button,.whFeatureCard,.jlSkills summary,.portfolioProjects .cover,.study .sample')
   if(active!==item)clear()
   if(!item)return
   active=item
   x=e.clientX;y=e.clientY
   cancelAnimationFrame(frame)
   frame=requestAnimationFrame(()=>{
    const r=item.getBoundingClientRect()
    const u=(x-r.left)/r.width,v=(y-r.top)/r.height
    item.style.setProperty('--px',u*100+'%')
    item.style.setProperty('--py',v*100+'%')
    item.style.setProperty('--rx',(0.5-v)*9+'deg')
    item.style.setProperty('--ry',(u-0.5)*13+'deg')
    item.setAttribute('data-lit','')
    if(!item.matches('.model-card,.lineup>button')){
     const glow=light.current
     glow.hidden=false
     Object.assign(glow.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px',borderRadius:getComputedStyle(item).borderRadius,background:'radial-gradient(260px circle at '+(x-r.left)+'px '+(y-r.top)+'px,#d4ccff1a,transparent)'})
    }
   })
  }
  document.addEventListener('pointermove',track,{passive:true})
  document.addEventListener('pointerleave',clear)
  document.addEventListener('scroll',clear,true)
  return ()=>{clear();document.removeEventListener('pointermove',track);document.removeEventListener('pointerleave',clear);document.removeEventListener('scroll',clear,true)}
 },[])
 return <><div ref={light} hidden className="jlLight" aria-hidden="true"/><div className="jlProgress" aria-hidden="true"/></>
}
createRoot(document.getElementById('root')).render(<><PortfolioMotion/>{route==='luma-about'?<About/>:route==='luma'?<LumaStudy/>:route==='where'?<WhereStudy/>:route==='speech'?<SpeechStudy/>:<App/>}</>)



