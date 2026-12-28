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
  <h3>Compare. <span>Pick two.</span></h3>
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
  <h3>See it in your hand. <span>Compare proportions with a credit card.</span></h3>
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
 if(step===-1)return <section className="sx sxQuiz"><h3>Not sure? <span>Three questions.</span></h3>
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
 return <section className="sx sxBattery"><div className="batteryHead"><div><small>CONCEPT SIMULATION</small><h3>A day with Luma One</h3></div><b>{capacity.toLocaleString()} mAh</b></div><div className="batteryGraph"><svg viewBox="0 0 350 110" role="img" aria-label="Illustrative battery level curve"><defs><linearGradient id="batteryFill" x1="0" x2="0" y1="0" y2="1"><stop stopColor="#91eeff" stopOpacity=".3"/><stop offset="1" stopColor="#91eeff" stopOpacity="0"/></linearGradient></defs><polyline points={'0,100 '+points+' 350,30 350,110 0,110'} fill="url(#batteryFill)" stroke="none"/><polyline points={points} fill="none" stroke="#91eeff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg><div className="batteryNow"><span>At {String(hour).padStart(2,'0')}:00</span><b>{percent}%</b></div></div><div className="batteryAxis"><span>08:00</span><span>16:00</span><span>22:00</span></div><input type="range" min="8" max="22" value={hour} aria-label="Time of day" onChange={e=>setHour(Number(e.target.value))}/><div className="batteryScenario"><i/>{labels[scenario(hour)]}<span>Illustrative drain, not measured battery data</span></div></section>
}

export function NoiseReduction(){
 const [anc,setAnc]=React.useState(false)
 const before=[23,46,30,82,58,37,91,51,70,33,84,43,64,27,76,55,38,87,45,69]
 return <section className={'sx sxNoise'+(anc?' ancOn':'')}><div><small>VISUAL SIMULATION · NO AUDIO</small><h3>Make room for focus.</h3><p>See how adaptive noise control could quiet a busy space.</p></div><div className="noiseWave" aria-label={anc?'Noise reduced in visual simulation':'Ambient noise visual simulation'}>{before.map((n,i)=><i key={i} style={{'--level':(anc?Math.max(8,n*.16):n)+'%','--delay':i*18+'ms'}}/>)}</div><button className="ancToggle" aria-pressed={anc} onClick={()=>setAnc(!anc)}><i/>{anc?'Noise control on':'Turn on noise control'}</button></section>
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
  <p>No payment was taken. Nothing will be shipped — but if it were, here is the journey:</p>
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
