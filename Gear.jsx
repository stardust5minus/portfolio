const Viewer=React.lazy(()=>import('./Spin.jsx').then(m=>({default:m.Viewer})))
import React from 'react'
import {ChargeDemo,NoiseReduction} from './ShopExtras.jsx'


const variants=[['Ice','#d5ebfa','#426185'],['Graphite','#9095a1','#343641'],['Coral','#ffb492','#b34038']]
const features={
 SmartWatch:['Change the watch face','Activity rings','Analog dial'],
 Earphones:['Open the case','Case closed','Case open'],
 Headphones:['Swivel the ear cups','Assembled','Swivel view'],
 Accessories:['Rotate for details','Front view','Detail view']
}

export function ProductArt(props){
 return <React.Suspense fallback={<div className="turnView"><ModelPlaceholder category={props.category}/></div>}>
  <Viewer {...props} fallback={<ModelPlaceholder category={props.category} error/>}><ModelPlaceholder category={props.category}/></Viewer>
 </React.Suspense>
}
function ModelPlaceholder({category,error=false}){
 return <div className={'modelPlaceholder'+(error?' isError':'')} role="status" aria-live="polite">
  <i aria-hidden="true"/><span>{error?'3D preview unavailable':`Loading ${category==='Earphones'?'earbud':category==='SmartWatch'?'watch':category==='Headphones'?'headphone':'accessory'} model`}</span>
 </div>
}
function Illustration({category,index,light,dark,open=false}){
 const uid=React.useId().replace(/:/g,'')
 const paint=n=>'url(#'+uid+n+')'
 const metal=paint('steel'),shell=paint('shell'),soft=paint('soft'),black=paint('black')
 const duo=[-1,1]
 const ticks=Array.from({length:60},(_,j)=><path key={j} d={j%5?'M0 -77v4':'M0 -77v10'} stroke={j%5?'#8b94a8':'white'} strokeWidth={j%5?1:3} transform={'rotate('+j*6+')'}/>)
 function strap(){
  return <g>
   <rect x="-64" y="-190" width="128" height="380" rx="30" fill={shell}/>
   <rect x="-61" y="-188" width="122" height="376" rx="28" fill={paint('texture')} opacity=".54"/>
   {[-168,-144,-120,120,144,168].map(y=><rect key={y} x="-11" y={y-5} width="22" height="10" rx="5" fill="#101017" stroke={light} strokeOpacity=".55"/>)}
  </g>
 }
 function watch(){
  return <g transform="rotate(13) scale(.94)">
   {strap()}
   <rect x="94" y="-53" width="25" height="42" rx="9" fill={metal}/>
   {Array.from({length:10},(_,j)=><path key={j} d={'M103 '+(-49+j*3.7)+'h15'} stroke="#15161c88" strokeWidth="2"/>)}
   <rect x="94" y="12" width="15" height="54" rx="7" fill={metal}/>
   <rect x="-105" y="-118" width="210" height="236" rx={index?39:59} fill={metal} stroke="#ffffff88"/>
   <rect x="-99" y="-112" width="198" height="224" rx={index?36:55} fill={black} stroke="#19191b" strokeWidth="3"/>
   <rect x="-92" y="-106" width="184" height="212" rx={index?33:50} fill="#06070b"/>
   <g className="dial" key={String(open)}>
   {open?<>{ticks}<circle r="60" fill="none" stroke={light} opacity=".3"/><path d="M-36 -32L0 0 46 -41" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round"/><path d="M-9 -16L34 62" stroke={light} strokeWidth="2"/><circle r="5" fill={light}/></>:
   <>{['#ff5266','#ceff47','#50eaff'].map((c,k)=><g key={c} transform="translate(0 14) rotate(-90)">
    <circle r={63-16*k} fill="none" stroke={c} strokeWidth="13" opacity=".2"/>
    <circle r={63-16*k} fill="none" stroke={c} strokeWidth="13" strokeDasharray={[(index? .62:.84)*396,.71*295,.88*195][k]+' 500'} strokeLinecap="round"/>
   </g>)}<text x="0" y="-64" fill="white" fontSize="25" fontWeight="600" textAnchor="middle">10:09</text></>}
   </g><path d="M-90 -5v-53q0 -46 46 -46h81Q-10 -69 -90 -5" fill="#fff" opacity=".075"/>
  </g>
 }
 function buds(){
  return <g transform="translate(0 35) rotate(-9)">
   <rect x="-127" y="-54" width="254" height="191" rx="73" fill={soft}/>
   <ellipse cy="-18" rx="123" ry="47" fill={shell} stroke={light} strokeWidth="3"/>
   {duo.map(d=><g key={d} transform={'scale('+d+' 1)'}>
    <ellipse cx="58" cy="-19" rx="44" ry="29" fill={black}/>
    <g className="earPiece">
     <g transform="rotate(13 58 -32)">
      <rect x="47" y="-71" width="37" height={index?118:137} rx="18" fill={shell}/>
      <rect x="54" y="-33" width="7" height="30" rx="4" fill="#fff5"/>
      {index===1&&<ellipse cx="24" cy="-65" rx="19" ry="24" fill={metal}/>}
      <ellipse cx="58" cy="-72" rx="46" ry="39" fill={soft}/>
      <ellipse cx="39" cy="-71" rx="14" ry="24" fill={black} stroke={light} strokeWidth="2"/>
      <ellipse cx="39" cy="-71" rx="10" ry="19" fill={paint('texture')}/>
      <rect x="78" y="-91" width="8" height="23" rx="4" fill="#20202b"/>
     </g>
    </g>
   </g>)}
   <path d="M-127 -13Q-125 15 0 19T127 -13V69Q127 137 58 137H-58Q-127 137 -127 69Z" fill={soft}/>
   <path d="M-120 -2Q-75 37 120 5" stroke="#ffffff88" fill="none"/>
   <circle cy="58" r="5" fill="#23362f"/><circle cy="58" r="3" fill="#acfda8"/>
   <path d="M-14 127h28" stroke={black} strokeWidth="6" strokeLinecap="round"/>
  </g>
 }
 function halo(){
  return <g transform="rotate(12)">
   <path d="M-129 32V-39C-129 -210 129 -210 129 -39V32" stroke={metal} strokeWidth="20" fill="none"/>
   <path d="M-125 -70C-107 -193 107 -193 125 -70" fill="none" stroke={shell} strokeWidth="36" strokeLinecap="round"/>
   {duo.map(d=><g key={d} transform={'scale('+d+' 1) rotate(15 102 74)'}>
    <rect x="99" y="-13" width="66" height="176" rx="33" fill={shell}/>
    <rect x="94" y="-18" width="40" height="25" rx="11" fill={metal}/>
    <ellipse cx="97" cy="75" rx="37" ry="76" fill={black} stroke={metal} strokeWidth="6"/>
    {[19,25,31].map(r=><ellipse key={r} cx="97" cy="75" rx={r} ry={r*2} stroke={light} strokeOpacity=".65" fill="none"/>)}
    <g className="cushion"><ellipse cx="76" cy="75" rx="31" ry="66" fill="none" stroke={index?black:soft} strokeWidth="31"/></g>
   </g>)}
  </g>
 }
 function extra(){
  return <g className="extraMotion">
   {index===0?<g transform="rotate(14)">
    <rect x="-87" y="-166" width="174" height="332" rx="41" fill={shell} mask={'url(#'+uid+'cut)'}/>
    <rect x="-83" y="-162" width="166" height="324" rx="38" fill="none" stroke="#ffffff77" strokeWidth="2"/>
    <rect x="-73" y="-152" width="55" height="100" rx="26" fill="none" stroke={light} strokeWidth="4"/>
    <circle cy="21" r="58" fill="none" stroke="#ffffffaa" strokeWidth="9"/><path d="M0 97v20" stroke="#ffffffaa" strokeWidth="9" strokeLinecap="round"/>
   </g>:index===1?<g transform="rotate(-20)">
    {duo.map(d=><rect key={d} x={d*41-10} y="-160" width="20" height="76" rx="6" fill={metal}/>)}
    <rect x="-104" y="-109" width="208" height="230" rx="47" fill={shell}/>
    <rect x="-101" y="5" width="202" height="123" rx="42" fill={soft}/>
    {duo.map(d=><rect key={d} x={d*44-26} y="53" width="52" height="20" rx="10" fill={black} stroke={metal} strokeWidth="4"/>)}
    <text y="-33" fill="#1117" textAnchor="middle" fontSize="28">65W</text>
   </g>:index===2?<g transform="rotate(-21)">
    {[85,109,133].map(r=><g key={r}><circle r={r} stroke={shell} strokeWidth="23" fill="none"/><circle r={r} stroke="#fff4" strokeDasharray="2 4" strokeWidth="19" fill="none"/></g>)}
    {duo.map(d=><g key={d} transform={'rotate('+(d===1?0:180)+') translate(28 0)'}><rect y="-64" width="34" height="112" rx="12" fill={shell}/><rect x="4" y="-88" width="26" height="27" rx="5" fill={metal}/></g>)}
   </g>:<g transform="rotate(16) scale(.9)">{strap()}<rect x="-67" y="-85" width="134" height="72" rx="20" fill="none" stroke={metal} strokeWidth="14"/><rect x="-5" y="-48" width="10" height="53" rx="4" fill={metal}/></g>}
  </g>
 }
 return <svg className={'gearArt'+(open?' isOpen':'')} viewBox="-210 -210 420 420" aria-hidden="true">
  <defs>
   {Object.entries({steel:['#41464d','#f9fbff','#797f8d','#fff','#626873'],shell:[dark,light,light,dark],black:['#030406','#34363d','#090a0f','#282932','#020305']}).map(([id,stops])=><linearGradient id={uid+id} key={id} x2="1" y2=".23">{stops.map((c,i)=><stop key={i} offset={i/(stops.length-1)} stopColor={c}/>)}</linearGradient>)}
   <radialGradient id={uid+'soft'} cx=".34" cy=".22" r=".83"><stop stopColor="#fff"/><stop offset=".32" stopColor={light}/><stop offset=".94" stopColor={dark}/><stop offset="1" stopColor={light}/></radialGradient>
   <pattern id={uid+'texture'} width="5" height="5" patternUnits="userSpaceOnUse"><circle r="1.55" cx="2.5" cy="2.5" fill="#0009"/></pattern>
   <mask id={uid+'cut'}><rect x="-100" y="-180" width="200" height="360" fill="white"/><rect x="-73" y="-152" width="55" height="100" rx="26" fill="black"/></mask>
  </defs>
  {category==='SmartWatch'?watch():category==='Earphones'?buds():category==='Headphones'?halo():extra()}
 </svg>
}

export function Gear({category,items,add}){
 const [index,select]=React.useState(0)
 const [finish,setFinish]=React.useState(0)
 const [open,toggle]=React.useState(false)
 const panel=React.useRef(null)
 const [name,detail,price,,a,b]=items[index]
 const options=[['Original',a,b],...variants]
 const [tone,light,dark]=options[finish]
 const [baseHint,idle,action]=features[category]
 const hint=open&&category==='Earphones'?'Tap to close the case':baseHint
 function show(n){select((n+items.length)%items.length);toggle(false)}
 React.useLayoutEffect(()=>{
  const node=panel.current,dlg=node.closest('dialog')
  function scale(){
   const r=node.getBoundingClientRect()
   node.style.setProperty('--zoomIn',1+Math.min(1,Math.max(0,(105-r.top)/r.height))*.18)
  }
  dlg.addEventListener('scroll',scale,{passive:true});scale()
  return ()=>dlg.removeEventListener('scroll',scale)
 },[])
 return <div className="gear" style={{'--glowTone':dark}}>
  <div className="showroom" ref={panel}>
   <div className="gearInfo">
    <div className="gearID">{category}　 /　 0{index+1}</div>
    <h2>{name}</h2><p>{detail}</p>
    <div className="colors">{options.map(([label,c],i)=><button key={label} style={{background:c}} aria-label={label} aria-pressed={i===finish} onClick={()=>setFinish(i)}/>)}</div>
    <div className="toneName">{tone}</div>
    <button className="buy" onClick={()=>add({name,price,detail:tone+' · '+detail,category,index,light,dark})}>Add to bag　·　${price}</button>
   </div>
   <div className="gallery">
    <div className="exhibit">
     <div className="gearZoom" key={name}><ProductArt {...{category,index,light,dark,open}} tap={()=>toggle(!open)}/></div>
    </div>    <div className="picker"><button aria-label="Previous product" onClick={()=>show(index-1)}>←</button>
     <button className="mode" aria-label={hint} aria-pressed={open} onClick={()=>toggle(!open)}>{open?action:idle}<small>{hint} · Drag 360°</small></button>
     <button aria-label="Next product" onClick={()=>show(index+1)}>→</button></div>
   </div>
  </div>
  <div className="lineup">{items.map(([title,description,cost,,l,d],i)=>
   <button key={title} aria-pressed={index===i} onClick={()=>{show(i);panel.current.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})}}>
    <ProductArt category={category} index={i} light={i===index?light:l} dark={i===index?dark:d}/>
    <div>{title}<small>${cost}</small></div>
   </button>)}</div>
  {category==='Accessories'&&items[index]?.[0]==='65W GaN Charger'&&<ChargeDemo/>}
  {(category==='Earphones'||category==='Headphones')&&<NoiseReduction/>}
 </div>
}
