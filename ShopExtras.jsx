import React from 'react'

export const phoneSpecs=[
 {display:'6.3″ OLED · 120 Hz',camera:'48 MP dual',battery:'5,400 mAh · 2 days',weight:'168 g',chip:'Luma A1',mm:[147.6,71.6]},
 {display:'6.7″ OLED · 120 Hz',camera:'50 MP triple · 5× tele',battery:'5,800 mAh · 2 days',weight:'199 g',chip:'Luma A1 Pro',mm:[159.9,76.7]},
 {display:'5.8″ OLED · 120 Hz',camera:'48 MP dual',battery:'4,200 mAh · 1.5 days',weight:'148 g',chip:'Luma A1',mm:[137.9,66.4]},
 {display:'7.6″ folding OLED',camera:'50 MP triple',battery:'6,100 mAh · 2 days',weight:'239 g',chip:'Luma A1 Pro',mm:[155.1,130.1]}
]
const rows=[['From','base',v=>'$'+v],['Display','display'],['Camera','camera'],['Battery','battery'],['Weight','weight'],['Chip','chip']]

export function Compare({models,current,pick}){
 const [sel,setSel]=React.useState(()=>[current,current===0?1:0])
 const [diffOnly,setDiffOnly]=React.useState(false)
 const meaning=['Everyday essentials, light in hand.','For creators and power users.','Small hand. Big day.','A tablet that folds into a phone.']
 const toggle=n=>setSel(s=>s.includes(n)?s.filter(x=>x!==n):s.length<2?[...s,n]:s)
 return <section className="sx sxCompare">
  <h3>Compare models. <span>Choose two.</span></h3>
  <div className="sxChips">{models.map((m,n)=><button key={m.name} disabled={sel.length===2&&!sel.includes(n)} aria-pressed={sel.includes(n)} onClick={()=>toggle(n)}>{m.name}</button>)}</div>
  <label className="diffToggle"><input type="checkbox" checked={diffOnly} onChange={e=>setDiffOnly(e.target.checked)}/> Highlight differences only</label>
  <p className="compareStatus" role="status">{sel.length<2?"Select two models to compare.":"Two selected. Remove one to compare another."}</p>
  {sel.length>1&&<div className="sxTable" style={{'--cols':sel.length}}>
   <div className="sxRow sxHead"><span/>{sel.map(n=><b key={n}>{models[n].name}</b>)}</div>
   {rows.map(([label,key,fmt])=>{
    const vals=sel.map(n=>key==='base'?models[n].base:phoneSpecs[n][key])
    const diff=new Set(vals).size>1
    if(diffOnly&&!diff)return null
    return <div className={'sxRow'+(diff?' sxDiff':'')} key={key}><span>{label}</span>
     {vals.map((v,i)=><span key={i}>{fmt?fmt(v):v}</span>)}</div>
   })}
   <div className="sxRow sxMeaning"><span>Best for</span>{sel.map(n=><span key={n}>{meaning[n]}</span>)}</div>
   <div className="sxRow"><span/>{sel.map(n=><button key={n} className="sxPick" onClick={()=>pick(n)}>{n===current?'Viewing':'View '+models[n].name}</button>)}</div>
  </div>}
 </section>
}

export function SizeGuide({model,name}){
 const [card,setCard]=React.useState(true)
 const [h,w]=phoneSpecs[model].mm
 return <section className="sx sxSize">
  <h3>Find your fit. <span>Use a credit card for scale.</span></h3>
  <div className="sxSizeStage" style={{'--phone-mm':w,'--total-mm':w+85.6}}>
   <div className="sxOutline" style={{aspectRatio:w+'/'+h}}><small>{name}<br/>{h} × {w} mm</small></div>
   {card&&<div className="sxCard"><small>Credit card<br/>85.6 × 54 mm</small></div>}
  </div>
  <button className="sxToggle" aria-pressed={card} onClick={()=>setCard(!card)}>{card?'Hide':'Show'} credit card for scale</button>
 </section>
}


const pairIcons={
 'Mag Case':<g fill="none" strokeWidth="1.55" strokeLinejoin="round">
  <rect x="-8" y="-12" width="16" height="24" rx="4.5" fill="#ffffff35"/>
  <rect x="-5.7" y="-9.6" width="4.8" height="5.4" rx="1.4"/>
  <circle cx="1.5" cy="2" r="5.4"/><circle cx="1.5" cy="2" r="2.2" opacity=".65"/>
  <path d="M-2.7 8.5h8" opacity=".7"/>
 </g>,
 '65W GaN Charger':<g fill="none" strokeWidth="1.55" strokeLinejoin="round">
  <path d="M-4 -12v5M4 -12v5" strokeWidth="2.1"/>
  <rect x="-9" y="-7" width="18" height="18" rx="4.5" fill="#ffffff35"/>
  <rect x="-5.2" y="-3.8" width="3.4" height="2.4" rx=".8"/><rect x="1.8" y="-3.8" width="3.4" height="2.4" rx=".8"/>
  <path d="m1.8 1-3.1 3.5h2.6L-.4 8"/>
 </g>,
 'Luma Buds Air':<g fill="none" strokeWidth="1.55" strokeLinejoin="round">
  <path d="M-10 1v-2.5a10 10 0 0 1 20 0V1" opacity=".75"/>
  <rect x="-10" y="0" width="20" height="11" rx="4.2" fill="#ffffff35"/>
  <path d="M-6 3.8q6 4 12 0" opacity=".7"/>
  <path d="M-5 -10a3.1 3.1 0 0 1 3.1 3.1v3.8a2 2 0 0 1-4 0v-3.8A3.1 3.1 0 0 1-5 -10Z" fill="#ffffff55"/>
  <path d="M5 -10a3.1 3.1 0 0 0-3.1 3.1v3.8a2 2 0 0 0 4 0v-3.8A3.1 3.1 0 0 0 5 -10Z" fill="#ffffff55"/>
 </g>
}

export function Pairing({finishName,light,dark,add,bag=[]}){
 const items=[['Mag Case','Snap-on · matches your finish',49],['65W GaN Charger','Two USB-C · foldable prongs',39],['Luma Buds Air','Open fit · 30 h with case',129]]
 const added=bag.map(i=>i.name)
 return <div className="sx sxPair">
  <h3>Pairs well with {finishName}.</h3>
  {items.map(([name,detail,price])=><div className="sxPairRow" key={name}>
   <i style={{background:light}}><svg viewBox="-14 -14 28 28" aria-hidden="true" stroke={dark}>{pairIcons[name]}</svg></i><div><b>{name}</b><small>{detail}</small></div><span>${price}</span>
   <button disabled={added.includes(name)} onClick={()=>add({name,detail:detail+' · '+finishName,price,light,dark,category:name==='Luma Buds Air'?'Earphones':'Accessories',index:name==='65W GaN Charger'?1:0})}>{added.includes(name)?'In bag ✓':'Add'}</button>
  </div>)}
 </div>
}

const tradeModels=[['Luma Zero (2024)',260],['Luma Zero Mini',180],['Other phone',90],['No trade-in',0]]
const conditions=[['Like new',1],['Good',.7],['Cracked screen',.35]]
export function TradeIn({credit,setCredit}){
 const [m,setM]=React.useState(3),[c,setC]=React.useState(0)
 const value=Math.round(tradeModels[m][1]*conditions[c][1])
 React.useEffect(()=>{setCredit(value)},[value])
 return <div className="sx sxTrade">
  <h3>Trade in. <span>Save up to $260.</span></h3>
  <div className="sxChips">{tradeModels.map(([n],i)=><button key={n} aria-pressed={m===i} onClick={()=>setM(i)}>{n}</button>)}</div>
  {m<3&&<div className="sxChips">{conditions.map(([n],i)=><button key={n} aria-pressed={c===i} onClick={()=>setC(i)}>{n}</button>)}</div>}
  {value>0&&<p className="sxCredit">Estimated credit <b>−${value}</b> toward a phone in your bag. Final value is confirmed after inspection.</p>}
 </div>
}

const quiz=[
 ['What do you reach for most?',[['Camera',1],['One-hand use',2],['Reading & video',3],['A bit of everything',0]]],
 ['Your current phone feels…',[['Too big',2],['Too slow',1],['Too small',3],['Fine, just old',0]]],
 ['Pick a superpower.',[['5× zoom',1],['Feather weight',2],['A tablet in your pocket',3],['Two-day battery',0]]]
]
export function Quiz({models,pick}){
 const [step,setStep]=React.useState(-1),[answers,setAnswers]=React.useState([])
 if(step===-1)return <section className="sx sxQuiz"><h3>Which Luma is yours? <span>Answer three questions.</span></h3>
  <button className="sxPick" onClick={()=>setStep(0)}>Find my Luma →</button></section>
 if(step<quiz.length)return <section className="sx sxQuiz">
  <small className="sxStep">Question {step+1} / {quiz.length}</small><h3>{quiz[step][0]}</h3>
  <div className="sxChips">{quiz[step][1].map(([label,n])=><button key={label} aria-pressed={answers[step]?.[0]===label} onClick={()=>{setAnswers([...answers.slice(0,step),[label,n]]);setStep(step+1)}}>{label}</button>)}</div>
  {step>0&&<button className="sxBack" onClick={()=>setStep(step-1)}>← Back</button>}
 </section>
 const votes=answers.map(a=>a[1])
 const winner=[0,1,2,3].sort((a,b)=>votes.filter(v=>v===b).length-votes.filter(v=>v===a).length)[0]
 return <section className="sx sxQuiz"><small className="sxStep">Your match</small>
  <h3>{models[winner].name}. <span>{models[winner].tag}</span></h3>
  <p className="sxWhy">Because you chose {answers.filter(a=>a[1]===winner).map(a=>'“'+a[0]+'”').join(' and ')||'a balance of everything'}.</p>
  <div className="sxChips"><button className="sxPick" onClick={()=>pick(winner)}>View {models[winner].name}</button>
  <button onClick={()=>{setAnswers([]);setStep(-1)}}>Retake</button></div></section>
}

export function Financing({amount}){
 const [term,setTerm]=React.useState(24)
 return <div className="sx sxFinance">
  <span>or <b>${(amount/term).toFixed(2)}/mo.</b> for {term} mo. · 0% APR · ${amount} total</span>
  <div className="sxChips">{[12,24].map(t=><button key={t} aria-pressed={term===t} onClick={()=>setTerm(t)}>{t} mo.</button>)}</div>
 </div>
}

export function BatteryDay({capacity=5400}){
 const [hour,setHour]=React.useState(8)
 const labels=['Standby','Commute · navigation','Photo session','Video · streaming']
 const rates=[1.1,5.4,7.2,4.1]
 const scenario=h=>h<8?0:h<10?1:h<13?0:h<15?2:h<19?3:0
 const drain=Array.from({length:Math.max(0,hour-8)},(_,i)=>rates[scenario(i+8)]).reduce((a,b)=>a+b,0)
 const percent=Math.max(0,Math.round(100-drain))
 const points=Array.from({length:15},(_,i)=>{const h=8+i;const d=Array.from({length:Math.max(0,h-8)},(_,j)=>rates[scenario(j+8)]).reduce((a,b)=>a+b,0);return `${i*25},${100-Math.max(0,100-d)*.78}`}).join(' ')
 return <section className="sx sxBattery"><div className="batteryHead"><div><small>CONCEPT SIMULATION</small><h3>A day with Luma One</h3></div><b>{capacity.toLocaleString()} mAh</b></div><div className="batteryGraph"><svg viewBox="0 0 350 110" role="img" aria-label="Illustrative battery level curve"><defs><linearGradient id="batteryFill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#91eeff" stopOpacity=".3"/><stop offset="1" stopColor="#91eeff" stopOpacity="0"/></linearGradient></defs><polyline points={'0,100 '+points+' 350,30 350,110 0,110'} fill="url(#batteryFill)" stroke="none"/><polyline points={points} fill="none" stroke="#91eeff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg><div className="batteryNow"><span>At {String(hour).padStart(2,'0')}:00</span><b>{percent}%</b></div></div><div className="batteryAxis"><span>08:00</span><span>16:00</span><span>22:00</span></div><input type="range" min="8" max="22" value={hour} aria-label="Time of day" onChange={e=>setHour(Number(e.target.value))}/><div className="batteryScenario"><i/>{labels[scenario(hour)]}<span>Estimated usage · Simulated data</span></div></section>
}

export function ChargeDemo(){
 const [elapsed,setElapsed]=React.useState(0),[running,setRunning]=React.useState(false),[startedAt,setStartedAt]=React.useState(null),[now,setNow]=React.useState(()=>new Date())
 React.useEffect(()=>{if(!running)return;const timer=setInterval(()=>{setElapsed(v=>Math.min(15,v+.1));setNow(new Date())},100);return()=>clearInterval(timer)},[running])
 React.useEffect(()=>{if(elapsed>=15&&running)setRunning(false)},[elapsed,running])
 const progress=Math.min(1,elapsed/15),percent=Math.round(50*(1-Math.pow(1-progress,1.7))),radius=42,circ=2*Math.PI*radius
 const finishAt=startedAt?new Date(startedAt.getTime()+15*60*1000):new Date(now.getTime()+15*60*1000)
 const clock=d=>d.toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})
 function play(){if(elapsed>=15){setElapsed(0);setStartedAt(new Date());setNow(new Date());setRunning(true);return}if(!startedAt){setStartedAt(new Date());setNow(new Date())}setRunning(v=>!v)}
 return <section className="sxCharge" aria-label="65 watt charger speed simulation"><div className="sxChargeHead"><small>65W GAN · CHARGE SIMULATION</small><h3>Fifteen minutes.<br/>A lighter morning.</h3><p>Plug in to see a simulated 0 to 50% fast charge.</p></div><div className="sxChargeDemo"><div className={'sxChargeRing'+(running?' isCharging':'')}><svg viewBox="0 0 100 100" aria-hidden="true"><circle className="sxChargeTrack" cx="50" cy="50" r={radius}/><circle className="sxChargeProgress" cx="50" cy="50" r={radius} strokeDasharray={circ} strokeDashoffset={circ*(1-progress)}/></svg><div><b>{percent}%</b><small>{running?'Charging':elapsed>=15?'Ready':'Standby'}</small></div></div><div className="sxChargeTimeline"><span><small>START</small><b>{startedAt?clock(startedAt):clock(now)}</b></span><i aria-hidden="true">→</i><span><small>+15 MIN</small><b>{clock(finishAt)}</b></span></div><button type="button" className="sxChargeButton" onClick={play}>{running?'Pause charge':elapsed>=15?'Run again':elapsed?'Resume charge':'Plug in charger'} <span aria-hidden="true">{running?'Ⅱ':'↗'}</span></button><p className="sxChargeFoot">15 minutes are shown in 15 seconds · illustrative concept data</p></div></section>
}

export function NoiseReduction(){
 const [anc,setAnc]=React.useState(false)
 const [playing,setPlaying]=React.useState(false)
 const eng=React.useRef(null),canvasRef=React.useRef(null),ancRef=React.useRef(false)
 ancRef.current=anc
 const applyAnc=(e,on,when)=>{
  const t=when||e.ctx.currentTime
  e.noiseGain.gain.cancelScheduledValues(t);e.noiseGain.gain.setTargetAtTime(on?0.035:0.5,t,0.28)
  e.noiseFilter.frequency.cancelScheduledValues(t);e.noiseFilter.frequency.setTargetAtTime(on?220:1400,t,0.28)
  e.musicGain.gain.cancelScheduledValues(t);e.musicGain.gain.setTargetAtTime(on?0.62:0.34,t,0.28)
  e.musicFilter.frequency.cancelScheduledValues(t);e.musicFilter.frequency.setTargetAtTime(on?14000:1100,t,0.28)
 }
 const draw=()=>{
  const e=eng.current,c=canvasRef.current;if(!e||!c)return
  const g=c.getContext('2d'),W=c.width,H=c.height,data=new Uint8Array(e.analyser.fftSize)
  e.analyser.getByteTimeDomainData(data)
  g.clearRect(0,0,W,H);g.beginPath()
  const step=Math.ceil(data.length/W)
  for(let x=0;x<W;x++){let mn=255,mx=0;for(let i=0;i<step;i++){const v=data[x*step+i];if(v<mn)mn=v;if(v>mx)mx=v}const y1=mn/255*H,y2=mx/255*H;g.moveTo(x+.5,y1);g.lineTo(x+.5,Math.max(y2,y1+1))}
  g.strokeStyle=ancRef.current?'#91eeff':'#8fa8c8';g.lineWidth=1;g.stroke()
  e.raf=requestAnimationFrame(draw)
 }
 const build=()=>{
  const ctx=new (window.AudioContext||window.webkitAudioContext)()
  const master=ctx.createGain();master.gain.value=0.85
  const comp=ctx.createDynamicsCompressor();comp.threshold.value=-18;comp.ratio.value=8
  const analyser=ctx.createAnalyser();analyser.fftSize=2048
  master.connect(comp);comp.connect(analyser);analyser.connect(ctx.destination)
  // café ambience: pink-ish noise + rumble + murmur swells
  const len=ctx.sampleRate*2,buf=ctx.createBuffer(1,len,ctx.sampleRate),d=buf.getChannelData(0);let last=0
  for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+0.02*w)/1.02;d[i]=last*3.2}
  const noiseFilter=ctx.createBiquadFilter();noiseFilter.type='lowpass';noiseFilter.frequency.value=1400
  const noiseGain=ctx.createGain();noiseGain.gain.value=0.5
  const src=ctx.createBufferSource();src.buffer=buf;src.loop=true;src.connect(noiseFilter);noiseFilter.connect(noiseGain);noiseGain.connect(master);src.start()
  const murmurF=ctx.createBiquadFilter();murmurF.type='bandpass';murmurF.frequency.value=520;murmurF.Q.value=0.7
  const murmurG=ctx.createGain();murmurG.gain.value=0.12
  const src2=ctx.createBufferSource();src2.buffer=buf;src2.loop=true;src2.playbackRate.value=0.7;src2.connect(murmurF);murmurF.connect(murmurG);murmurG.connect(noiseGain);src2.start()
  const lfo=ctx.createOscillator();lfo.frequency.value=0.13;const lfoG=ctx.createGain();lfoG.gain.value=0.07;lfo.connect(lfoG);lfoG.connect(murmurG.gain);lfo.start()
  const rumble=ctx.createOscillator();rumble.type='sine';rumble.frequency.value=54;const rumbleG=ctx.createGain();rumbleG.gain.value=0.05;rumble.connect(rumbleG);rumbleG.connect(noiseGain);rumble.start()
  // music: pentatonic plucks + soft pad
  const musicFilter=ctx.createBiquadFilter();musicFilter.type='lowpass';musicFilter.frequency.value=1100
  const musicGain=ctx.createGain();musicGain.gain.value=0.34;musicFilter.connect(musicGain);musicGain.connect(master)
  const scale=[261.63,293.66,329.63,392,440,523.25,587.33,659.25]
  const pattern=[0,2,4,5,4,2,3,4,7,5,4,2,1,2,0,-1]
  let stepI=0
  const pluck=()=>{
   const n=pattern[stepI++%pattern.length];if(n<0)return
   const o=ctx.createOscillator();o.type='triangle';o.frequency.value=scale[n]
   const o2=ctx.createOscillator();o2.type='sine';o2.frequency.value=scale[n]*2
   const g=ctx.createGain(),g2=ctx.createGain();const t=ctx.currentTime
   g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.32,t+0.012);g.gain.exponentialRampToValueAtTime(0.001,t+1.6)
   g2.gain.setValueAtTime(0.07,t);g2.gain.exponentialRampToValueAtTime(0.001,t+0.7)
   o.connect(g);o2.connect(g2);g.connect(musicFilter);g2.connect(musicFilter);o.start(t);o2.start(t);o.stop(t+1.7);o2.stop(t+0.8)
  }
  const chords=[[130.81,196,261.63],[110,164.81,220],[87.31,130.81,174.61],[98,146.83,196]]
  let chordI=0;const padOsc=[]
  const pad=()=>{
   padOsc.splice(0).forEach(o=>{try{o.stop(ctx.currentTime+1.2)}catch(_){}})
   chords[chordI++%chords.length].forEach(f=>{
    const o=ctx.createOscillator();o.type='sine';o.frequency.value=f
    const g=ctx.createGain();g.gain.setValueAtTime(0,ctx.currentTime);g.gain.linearRampToValueAtTime(0.045,ctx.currentTime+1.4);g.gain.linearRampToValueAtTime(0.0001,ctx.currentTime+4.4)
    o.connect(g);g.connect(musicFilter);o.start();o.stop(ctx.currentTime+4.5);padOsc.push(o)
   })
  }
  const clink=()=>{
   if(Math.random()<0.45)return
   const o=ctx.createOscillator();o.type='sine';o.frequency.value=2400+Math.random()*1400
   const g=ctx.createGain();const t=ctx.currentTime;g.gain.setValueAtTime(0.05,t);g.gain.exponentialRampToValueAtTime(0.0005,t+0.35)
   o.connect(g);g.connect(noiseGain);o.start(t);o.stop(t+0.4)
  }
  pluck();pad()
  const timers=[setInterval(pluck,480),setInterval(pad,4200),setInterval(clink,2600)]
  const e={ctx,analyser,noiseGain,noiseFilter,musicGain,musicFilter,timers,raf:0}
  window.__ancDemo={ctx,analyser,rms:()=>{const a=new Float32Array(analyser.fftSize);analyser.getFloatTimeDomainData(a);return Math.sqrt(a.reduce((s,v)=>s+v*v,0)/a.length)}}
  return e
 }
 const togglePlay=async()=>{
  if(!eng.current){eng.current=build();applyAnc(eng.current,ancRef.current)}
  const e=eng.current
  if(playing){await e.ctx.suspend();cancelAnimationFrame(e.raf);setPlaying(false)}
  else{await e.ctx.resume();setPlaying(true);draw()}
 }
 const toggleAnc=()=>{const on=!anc;setAnc(on);if(eng.current)applyAnc(eng.current,on)}
 React.useEffect(()=>()=>{const e=eng.current;if(e){cancelAnimationFrame(e.raf);e.timers.forEach(clearInterval);e.ctx.close()}},[])
 return <section className={'sx sxNoise'+(anc?' ancOn':'')} data-playing={playing} data-anc={anc}><div><small>ANC DEMO · BEST WITH HEADPHONES</small><h3>Make room for focus.</h3><p>Press play, then switch on noise control to hear the difference.</p><p className="ancNote">Simulated demo — café noise and music are generated in your browser.</p></div><div className="noiseWave ancWave"><canvas ref={canvasRef} width="520" height="76" role="img" aria-label={playing?(anc?'Waveform with noise control on':'Waveform with café noise'):'Audio waveform preview'}/>{!playing&&<span className="ancIdle">▶ Press play to listen</span>}</div><div className="ancControls"><button className="ancPlay" aria-pressed={playing} onClick={togglePlay}>{playing?'❚❚ Pause':'▶ Play demo'}</button><button className="ancToggle" aria-pressed={anc} onClick={toggleAnc}><i/>{anc?'Noise control on':'Turn on noise control'}</button></div></section>
}

export function stockFor(model,color,size){
 if(model===1&&size===2&&color===0)return['Sold out in this finish','out']
 const n=(model*7+color*3+size*5)%4
 return n===0?['Low stock · ships in 2–3 days','low']:n===1?['In stock · pickup today','in']:['In stock · free delivery tomorrow','in']
}

export function UnboxingTracking({items,close}){
 const [step,setStep]=React.useState(0)
 React.useEffect(()=>{
  const timers=[900,2200,3600].map((ms,i)=>setTimeout(()=>setStep(i+1),ms))
  return ()=>timers.forEach(clearTimeout)
 },[])
 const day=n=>new Date(Date.now()+n*864e5).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'})
 const stages=[['Order placed','Today'],['Preparing','Ships '+day(1)],['On its way','Arrives '+day(3)],['Delivered','Enjoy your Luma']]
 return <div className="sx sxDone">
  <div className={'sxBox'+(step>0?' open':'')} aria-hidden="true">
   <div className="sxLid"/><div className="sxPhone"/><div className="sxBase"/>
  </div>
  <h2>{step>0?'It\'s yours.':'Demo complete ✓'}</h2>
  <p>This is a demo. No charge or shipment. Preview delivery below.</p>
  {!!items.length&&<p className="sxOrder">{items.map(i=>i.name).join(' · ')}</p>}
  <ol className="sxTrack">{stages.map(([label,when],i)=>
   <li key={label} className={i<=step?'done':''}><i/>{label}<small>{when}</small></li>)}</ol>
  <button className="buy" onClick={close}>Back to portfolio ↗</button>
 </div>
}

export function ShopTabs({models,current,pick,model,name}){
 const [tab,setTab]=React.useState('compare')
 const tabs=[['quiz','Find yours'],['compare','Compare'],['size','Size guide']]
 return <section className="sx sxTabs">
  <div className="sxTabBar" role="tablist">{tabs.map(([id,label])=>
   <button key={id} role="tab" aria-selected={tab===id} onClick={()=>setTab(id)}>{label}</button>)}</div>
  {tab==='quiz'&&<Quiz models={models} pick={pick}/>}
  {tab==='compare'&&<Compare models={models} current={current} pick={pick}/>}
  {tab==='size'&&<SizeGuide model={model} name={name}/>}
 </section>
}
