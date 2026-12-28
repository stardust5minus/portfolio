import React from 'react'
import {Device,finishes} from './LumaProducts.jsx'
import {ProductArt} from './Gear.jsx'
import './about.css'

const materials={
 glass:{title:'Frosted glass',copy:'A soft diffusion gives the finish depth while keeping the surface quiet.',className:'glass'},
 metal:{title:'Satin aluminum',copy:'A fine directional grain lets the frame catch light without calling for attention.',className:'metal'},
 glacier:{title:'Glacier finish',copy:'A cool blue-white tone inspired by the first light on a winter morning.',className:'glacier'}
}
const lineup=[
 {name:'Luma One',category:'SmartPhone',kind:'phone',description:'A calm, capable everyday phone.'},
 {name:'Buds Air',category:'Earphones',kind:'art',index:0,description:'Open-fit audio, ready to go.'},
 {name:'Watch S',category:'SmartWatch',kind:'art',index:0,description:'A little more context, at a glance.'},
 {name:'Halo',category:'Headphones',kind:'art',index:0,description:'Immersive sound, made comfortable.'},
 {name:'Mag Case',category:'Accessories',kind:'art',index:0,description:'A considered finish for the everyday.'}
]
const productFinishes=[['#d5ebfa','#426185'],['#e3e0ff','#7a6fd0'],['#ffe3c2','#e08a4c'],['#d2ecff','#3c7ab0'],['#cee2f5','#586f94']]
const orbitProducts=[
 {id:'watch',name:'Watch S',category:'SmartWatch',index:0,light:'#d5ebfa',dark:'#426185',copy:'A little more context, at a glance.'},
 {id:'buds',name:'Buds Air',category:'Earphones',index:0,light:'#e3e0ff',dark:'#7a6fd0',copy:'Open-fit sound, ready to go.'},
 {id:'halo',name:'Halo',category:'Headphones',index:0,light:'#d2ecff',dark:'#3c7ab0',copy:'Immersive sound, made comfortable.'},
 {id:'case',name:'Mag Case',category:'Accessories',index:0,light:'#cee2f5',dark:'#586f94',copy:'A considered finish for every day.'}
]

function DeferredArt({category,index,light,dark}){
 const ref=React.useRef(null)
 const [ready,setReady]=React.useState(false)
 React.useEffect(()=>{
  if(ready||!ref.current)return
  const io=new IntersectionObserver(([entry])=>{if(entry.isIntersecting){setReady(true);io.disconnect()}},{rootMargin:'240px'})
  io.observe(ref.current);return()=>io.disconnect()
 },[ready])
 return <div ref={ref} className="aboutArtSlot">
  {ready?<ProductArt category={category} index={index} light={light} dark={dark}/>:<div className="aboutArtPlaceholder" aria-hidden="true"/>}
 </div>
}

function EcosystemBuilder(){
 const presets={student:{label:'Student set',items:['phone','watch','buds'],saving:70},travel:{label:'Travel set',items:['phone','buds','halo','case'],saving:50}}
 const options={phone:{name:'Luma One',category:'SmartPhone',price:949},watch:{name:'Watch S',category:'SmartWatch',price:299},buds:{name:'Buds Air',category:'Earphones',price:129},halo:{name:'Halo',category:'Headphones',price:349},case:{name:'Mag Case',category:'Accessories',price:49}}
 const [preset,setPreset]=React.useState('student'),[chosen,setChosen]=React.useState(presets.student.items),[color,setColor]=React.useState(0)
 const [name,light,dark]=finishes[color],discount=presets[preset].saving
 const total=chosen.reduce((sum,key)=>sum+options[key].price,0)-discount
 function choosePreset(id){setPreset(id);setChosen(presets[id].items)}
 function addBundle(){const q=new URLSearchParams({project:'luma',store:'1',bundle:preset,items:chosen.join(','),finish:name,storage:'256',model:'one'});location.href='?'+q.toString()}
 return <div className="ecosystemBuilder" aria-labelledby="bundleTitle"><div className="builderIntro"><div><small>BUILD YOUR LUMA SET</small><h3 id="bundleTitle">Everything in sync.</h3><p>Choose your devices. The finish preview follows your phone.</p></div><div className="presetSwitch" role="group" aria-label="Bundle preset">{Object.entries(presets).map(([id,p])=><button key={id} aria-pressed={preset===id} onClick={()=>choosePreset(id)}>{p.label}</button>)}</div></div><div className="bundleColors" role="group" aria-label="Bundle color">{finishes.map(([n,c],i)=><button key={n} aria-label={n} title={n} aria-pressed={color===i} style={{'--swatch':c}} onClick={()=>setColor(i)}/>)}</div><div className="bundlePreview" aria-label={'Selected devices in '+name}>{chosen.map(id=>{const item=options[id];return <div key={id}><div className="bundlePreviewArt">{id==='phone'?<Device id={color}/>:<DeferredArt category={item.category} index={0} light={light} dark={dark}/>}</div><small>{item.name}</small></div>})}</div><div className="bundleOptions">{Object.entries(options).map(([id,item])=><label key={id} className={chosen.includes(id)?'selected':''}><input type="checkbox" checked={chosen.includes(id)} onChange={()=>setChosen(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id])}/><span><b>{item.name}</b><small>{item.category}</small></span><strong>${item.price}</strong></label>)}</div><div className="bundleTotal"><span><small>{presets[preset].label} · save ${discount}</small><b>Set total</b></span><strong>${total}</strong><button disabled={!chosen.length} onClick={addBundle}>Add set to bag <span aria-hidden="true">↗</span></button></div><p className="bundleNote">Concept bundle pricing. The selected set opens in the demo store bag.</p></div>
}

export default function About(){
 const page=React.useRef(null),hero=React.useRef(null)
 const [paused,setPaused]=React.useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches)
 const [material,setMaterial]=React.useState('glass')
 const [orbitFocus,setOrbitFocus]=React.useState(null)
 const [orbitPinned,setOrbitPinned]=React.useState(false)
 React.useEffect(()=>{
  document.title='About Luma — A concept brand'
  const root=page.current
  if(!root)return
  const reveal=root.querySelectorAll('.aboutReveal')
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){reveal.forEach(el=>el.classList.add('isVisible'));return}
  const io=new IntersectionObserver(entries=>entries.forEach(entry=>{
   if(entry.isIntersecting){entry.target.classList.add('isVisible');io.unobserve(entry.target)}
  }),{threshold:.12})
  reveal.forEach(el=>io.observe(el))
  let frame=0
  const onScroll=()=>{
   cancelAnimationFrame(frame)
   frame=requestAnimationFrame(()=>{
    const el=hero.current
    if(!el)return
    const r=el.getBoundingClientRect(),range=Math.max(1,r.height-window.innerHeight)
    el.style.setProperty('--hero-progress',Math.max(0,Math.min(1,-r.top/range)))
   })
  }
  window.addEventListener('scroll',onScroll,{passive:true});onScroll()
  return()=>{cancelAnimationFrame(frame);io.disconnect();window.removeEventListener('scroll',onScroll)}
 },[])
 function openCategory(category){location.href='?project=luma&store=1&cat='+encodeURIComponent(category)}
 function parallax(e){
  if(e.pointerType==='touch')return
  const r=e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--pointer-x',(((e.clientX-r.left)/r.width)-.5).toFixed(3))
  e.currentTarget.style.setProperty('--pointer-y',(((e.clientY-r.top)/r.height)-.5).toFixed(3))
 }
 return <main className="lumaAbout" ref={page} data-paused={paused}>
  <header className="aboutNav">
   <a className="aboutWordmark" href="?project=luma&store=1" aria-label="Luma Store">Luma</a>
   <nav aria-label="Luma navigation"><a href="?project=luma&store=1">Store</a><a href="#top" aria-current="page">About</a><a href="#support">Support</a></nav>
   <button className="motionToggle" aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?'Play motion':'Pause motion'}</button>
  </header>

  <section className="aboutHero" id="top" ref={hero} aria-labelledby="aboutHeroTitle">
   <div className="aboutHeroCopy aboutReveal">
    <div className="aboutEyebrow"><span>01</span><i/> BRAND INTRODUCTION</div>
    <h1 id="aboutHeroTitle">Technology,<br/>made more human.</h1>
    <p>Technology that helps people connect naturally with everyday life.</p>
    <a className="aboutTextLink" href="#philosophy">Discover Luma <span aria-hidden="true">↓</span></a>
   </div>
   <div className={'heroOrbit aboutReveal'+(orbitFocus?' hasOrbitFocus':'')} data-focus={orbitFocus||''} onPointerMove={parallax} onPointerLeave={e=>{e.currentTarget.style.setProperty('--pointer-x',0);e.currentTarget.style.setProperty('--pointer-y',0)}} aria-label="Interactive Luma product orbit">
    <div className="heroHorizon"/><div className="orbitRing orbitRingOuter"/><div className="orbitRing orbitRingInner"/>
    <div className="heroProduct heroPhone"><Device id={0} interactive/></div>
    {orbitProducts.map((item,i)=><div key={item.id} className={'orbitTrack orbitTrack-'+item.id}>
     <button className={'heroProduct orbitProduct orbitProduct-'+item.id} aria-pressed={orbitFocus===item.id&&orbitPinned} aria-label={'Focus '+item.name} onMouseEnter={()=>{if(!orbitPinned)setOrbitFocus(item.id)}} onMouseLeave={()=>{if(!orbitPinned)setOrbitFocus(null)}} onFocus={()=>{if(!orbitPinned)setOrbitFocus(item.id)}} onBlur={()=>{if(!orbitPinned)setOrbitFocus(null)}} onClick={()=>{if(orbitPinned&&orbitFocus===item.id){setOrbitPinned(false);setOrbitFocus(null)}else{setOrbitFocus(item.id);setOrbitPinned(true)}}}>
      <DeferredArt category={item.category} index={item.index} light={item.light} dark={item.dark}/>
     </button>
    </div>)}
    <span className="heroProductLabel labelPhone">LUMA ONE</span>
    <div className="orbitFocusCard" aria-live="polite"><span>IN THE LUMA ORBIT</span><b>{orbitProducts.find(x=>x.id===orbitFocus)?.name||'A connected family'}</b><p>{orbitProducts.find(x=>x.id===orbitFocus)?.copy||'Move across a product to pause its orbit. Select it to explore.'}</p>{orbitFocus&&<button onClick={()=>openCategory(orbitProducts.find(x=>x.id===orbitFocus).category)}>Explore product ↗</button>}</div>
   </div>
   <a className="heroScroll" href="#philosophy"><span/> Scroll to explore</a>
  </section>

  <section className="aboutSection philosophy" id="philosophy" aria-labelledby="philosophyTitle">
   <div className="sectionHead aboutReveal"><div className="aboutEyebrow"><span>02</span><i/> OUR PHILOSOPHY</div><h2 id="philosophyTitle">Designed with intention.</h2></div>
   <div className="philosophyGrid">
    <article className="principle aboutReveal"><div className="principleVisual visualGlass" aria-hidden="true"><i/></div><h3>Simplicity</h3><p>Thoughtful technology that gets out of the way.</p></article>
    <article className="principle aboutReveal"><div className="principleVisual visualConnection" aria-hidden="true"><i/><i/></div><h3>Connection</h3><p>Tools that bring you closer to the people, places and moments that matter.</p></article>
    <article className="principle aboutReveal"><div className="principleVisual visualLayers" aria-hidden="true"><i/><i/><i/></div><h3>Individuality</h3><p>A flexible, personal experience that fits your life, not the other way around.</p></article>
   </div>
  </section>

  <section className="aboutSection craftsmanship" id="craft" aria-labelledby="craftTitle">
   <div className="craftHeading aboutReveal"><div className="aboutEyebrow"><span>03</span><i/> MATERIAL STUDY</div><h2 id="craftTitle">Craftsmanship in every detail.</h2><p>Premium materials, precise engineering and a calm, considered finish — built to feel better, for longer.</p></div>
   <div className={'aboutMacro aboutReveal material-'+materials[material].className} data-material={material}>
    <div className="macroLight"/>
    <div className={'macroPhone surface-'+material}><Device id={material==='metal'?2:0} interactive/></div>
    <svg className="annotationLines" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
     <path className={material==='glass'?'active':''} d="M610 214H785V172H885"/><path className={material==='metal'?'active':''} d="M420 390H200V426H94"/><path className={material==='glacier'?'active':''} d="M660 472H806V516H920"/>
    </svg>
    <button className="materialHotspot hotspotGlass" aria-pressed={material==='glass'} onMouseEnter={()=>setMaterial('glass')} onFocus={()=>setMaterial('glass')} onClick={()=>setMaterial('glass')}><i/>Frosted glass</button>
    <button className="materialHotspot hotspotMetal" aria-pressed={material==='metal'} onMouseEnter={()=>setMaterial('metal')} onFocus={()=>setMaterial('metal')} onClick={()=>setMaterial('metal')}><i/>Satin aluminum</button>
    <button className="materialHotspot hotspotGlacier" aria-pressed={material==='glacier'} onMouseEnter={()=>setMaterial('glacier')} onFocus={()=>setMaterial('glacier')} onClick={()=>setMaterial('glacier')}><i/>Glacier finish</button>
    <div className="materialNote" aria-live="polite"><span>SELECTED MATERIAL</span><b>{materials[material].title}</b><p>{materials[material].copy}</p></div>
   </div>
  </section>

  <section className="aboutSection ecosystem" id="ecosystem" aria-labelledby="ecosystemTitle">
   <div className="sectionHead aboutReveal"><div className="aboutEyebrow"><span>04</span><i/> OUR ECOSYSTEM</div><h2 id="ecosystemTitle">A connected ecosystem</h2><p>A family of devices designed to work beautifully together — so your technology feels seamless, wherever life takes you.</p></div>
   <div className="ecosystemStage aboutReveal">
    <div className="ecosystemFloor"/>
    {lineup.map((item,i)=><button className={'ecosystemProduct ecosystem-'+item.kind} key={item.name} style={{'--product-index':i}} onClick={()=>openCategory(item.category)} aria-label={'Explore '+item.name+' in the store'}>
     <span className="ecosystemArt">
      {item.kind==='phone'?<Device id={0}/>:<DeferredArt category={item.category} index={item.index} light={productFinishes[i][0]} dark={productFinishes[i][1]}/>}
     </span>
     <span className="ecosystemInfo"><b>{item.name}</b><small>{item.description}</small><i>Explore <span aria-hidden="true">↗</span></i></span>
    </button>)}
    <div className="ecosystemLinks" aria-hidden="true"><i/><i/><i/></div>
   </div>
   <EcosystemBuilder/>
  </section>

  <section className="aboutSection responsibility" id="responsibility" aria-labelledby="responsibilityTitle">
   <div className="responsibilityCopy aboutReveal"><div className="aboutEyebrow"><span>05</span><i/> CONCEPT DIRECTION</div><h2 id="responsibilityTitle">A more responsible approach.</h2><p>Designed to be repairable and long-lasting, with fewer, smarter materials and reduced packaging that does more with less.</p><a className="aboutButton" href="?project=luma&store=1">Explore the collection <span aria-hidden="true">→</span></a><small className="conceptNote">A design intention for this concept brand, not a verified company commitment.</small></div>
   <div className="packageScene aboutReveal" aria-label="Concept packaging render"><div className="packageGlow"/><div className="packageBox"><b>Luma</b><i/><span>DESIGNED TO STAY</span></div><div className="packageSleeve"/></div>
  </section>

  <footer className="aboutFooter" id="support">
   <div className="footerTop"><a className="aboutWordmark" href="#top">Luma</a><p>Technology, made more human.</p><a className="footerCta" href="?project=luma&store=1">Explore the collection ↗</a></div>
   <div className="footerBottom"><span>© Luma · Concept brand / Portfolio project</span><nav aria-label="Footer navigation"><a href="?project=luma&store=1">Store</a><a href="#top">About</a><a href="?project=luma&store=1&cat=Accessories">Support</a><a href="#top">Back to top ↑</a></nav></div>
   <p className="aboutDisclaimer">Luma is a fictional concept brand. Product names, materials, repair direction and ecosystem interactions are exploratory design concepts.</p>
  </footer>
 </main>
}
