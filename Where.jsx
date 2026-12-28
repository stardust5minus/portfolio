import React from "react"
import './where.css'

const seed=[
 {id:'keys',name:'Keys',kind:'keys',place:'Entryway bowl',when:'Yesterday, 6:42 PM',days:1,looked:14,moved:9,hue:'#2b3a55'},
 {id:'headphones',name:'Headphones',kind:'headphones',place:'Desk, left side',when:'6 hours ago',days:0,looked:11,moved:7,hue:'#3a2b4d'},
 {id:'charger',name:'Charger',kind:'charger',place:'Bedside table',when:'2 days ago',days:2,looked:9,moved:12,hue:'#23403c'},
 {id:'glasses',name:'Glasses',kind:'glasses',place:'Bedside table',when:'1 day ago',days:1,looked:7,moved:5,hue:'#43331f'},
 {id:'wallet',name:'Wallet',kind:'wallet',place:'Entryway bowl',when:'3 days ago',days:3,looked:5,moved:6,hue:'#40262e'},
 {id:'umbrella',name:'Umbrella',kind:'umbrella',place:'Hallway stand',when:'5 days ago',days:5,looked:3,moved:2,hue:'#26364e'},
 {id:'passport',name:'Passport',kind:'passport',place:'Desk drawer, second layer',when:'3 months ago',days:92,looked:2,moved:1,hue:'#1f3350'},
 {id:'batteries',name:'Spare batteries',kind:'battery',place:'Kitchen drawer',when:'2 weeks ago',days:14,looked:1,moved:1,hue:'#37402a'},
]
const places=['Entryway bowl','Desk drawer','Bedside table','Kitchen drawer','Coat pocket','Bookshelf']
const kinds=[['keys','Keys'],['charger','Charger'],['passport','Passport'],['umbrella','Umbrella'],['headphones','Headphones'],['glasses','Glasses'],['wallet','Wallet'],['box','Something else']]

function Scene({kind,hue,label}){
 const s={fill:'none',stroke:'#e8ecf5',strokeWidth:3,strokeLinecap:'round',strokeLinejoin:'round'}
 const art={
  keys:<><circle cx="88" cy="82" r="26" {...s}/><path d="M106 100 L150 144 M132 126 l16-4 M142 136 l14-2" {...s}/><circle cx="88" cy="82" r="7" {...s}/></>,
  passport:<><rect x="72" y="38" width="76" height="108" rx="8" {...s}/><circle cx="110" cy="84" r="20" {...s}/><path d="M90 84h40M110 64c10 12 10 28 0 40M110 64c-10 12-10 28 0 40M92 126h36" {...s}/></>,
  charger:<><rect x="82" y="66" width="56" height="52" rx="12" {...s}/><path d="M96 66V44M124 66V44M110 118c0 26-34 20-34 44" {...s}/><path d="M114 78l-12 18h10l-6 14 16-20h-11z" fill="#91eeff" stroke="none"/></>,
  umbrella:<><path d="M42 96a68 52 0 0 1 136 0c-14-10-26-10-34 0-10-12-24-12-34 0-10-12-24-12-34 0-8-10-20-10-34 0z" {...s}/><path d="M110 44v92a16 16 0 0 1-32 0" {...s}/></>,
  headphones:<><path d="M58 128v-34a52 52 0 0 1 104 0v34" {...s}/><rect x="44" y="116" width="28" height="48" rx="12" {...s}/><rect x="148" y="116" width="28" height="48" rx="12" {...s}/></>,
  glasses:<><circle cx="76" cy="104" r="28" {...s}/><circle cx="144" cy="104" r="28" {...s}/><path d="M104 100c6-6 10-6 16 0M48 98L30 78M172 98l18-20" {...s}/></>,
  wallet:<><rect x="44" y="62" width="132" height="84" rx="12" {...s}/><path d="M44 84h132M138 112h24a8 8 0 0 1 0 16h-24a8 8 0 0 1 0-16z" {...s}/><circle cx="150" cy="120" r="3" fill="#91eeff"/></>,
  battery:<><rect x="58" y="72" width="96" height="52" rx="10" {...s}/><path d="M154 88h12v20h-12M78 88v20M98 88v20" {...s}/><path d="M112 82l-10 16h9l-5 12 14-18h-9z" fill="#91eeff" stroke="none"/></>,
  box:<><path d="M52 78l58-30 58 30v64l-58 30-58-30zM52 78l58 30 58-30M110 108v64" {...s}/></>
 }[kind]||null
 return <svg className="whScene" viewBox="0 0 220 190" role="img" aria-label={label||'Illustrated photo of the item in place'}>
  <defs><linearGradient id={'whg'+kind+hue} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={hue}/><stop offset="1" stopColor="#0b0d13"/></linearGradient></defs>
  <rect width="220" height="190" fill={'url(#whg'+kind+hue+')'}/>
  <circle cx="176" cy="34" r="46" fill="#ffffff" opacity=".05"/>
  <path d="M0 162h220" stroke="#ffffff" strokeOpacity=".22"/>
  <ellipse cx="110" cy="164" rx="62" ry="7" fill="#000" opacity=".35"/>
  {art}
 </svg>
}

function PhoneApp(){
 const [items,setItems]=React.useState(seed)
 const [tab,setTab]=React.useState('find')
 const [query,setQuery]=React.useState('')
 const [openId,setOpenId]=React.useState(null)
 const [snapKind,setSnapKind]=React.useState('keys')
 const [snapName,setSnapName]=React.useState('')
 const [snapPlace,setSnapPlace]=React.useState(places[0])
 const [customPlace,setCustomPlace]=React.useState('')
 const [flash,setFlash]=React.useState(false)
 const [saved,setSaved]=React.useState(null)
 const open=items.find(x=>x.id===openId)
 const results=items.filter(x=>(x.name+' '+x.place).toLowerCase().includes(query.trim().toLowerCase()))
 const byLooked=[...items].sort((a,b)=>b.looked-a.looked).slice(0,5)
 const byMoved=[...items].sort((a,b)=>b.moved-a.moved).slice(0,5)
 const placeCounts=Object.entries(items.reduce((m,x)=>{const p=x.place.split(',')[0];m[p]=(m[p]||0)+1;return m},{})).sort((a,b)=>b[1]-a[1]).slice(0,5)
 const maxLooked=Math.max(...byLooked.map(x=>x.looked),1),maxMoved=Math.max(...byMoved.map(x=>x.moved),1),maxPlace=Math.max(...placeCounts.map(x=>x[1]),1)

 function look(item){
  setItems(v=>v.map(x=>x.id===item.id?{...x,looked:x.looked+1}:x))
  setOpenId(item.id)
 }
 function snap(){
  const name=(snapName.trim()||kinds.find(k=>k[0]===snapKind)[1])
  const place=customPlace.trim()||snapPlace
  setFlash(true);setTimeout(()=>setFlash(false),450)
  setItems(v=>{
   const hit=v.find(x=>x.name.toLowerCase()===name.toLowerCase())
   if(hit)return v.map(x=>x.id===hit.id?{...x,place,when:'Just now',days:0,moved:x.moved+1}:x)
   return [{id:'item-'+Date.now(),name,kind:snapKind,place,when:'Just now',days:0,looked:0,moved:1,hue:'#2b3a55'},...v]
  })
  setSaved(name+' · '+place);setQuery('')
 }
 function resnap(item){setSnapKind(item.kind);setSnapName(item.name);setOpenId(null);setSaved(null);setTab('snap')}

 return <div className="whPhone" aria-label="Whereabouts app prototype">
  <div className="whNotch" aria-hidden="true"/>
  <div className="whStatus" aria-hidden="true"><span>9:41</span><span>Whereabouts</span><span>▰</span></div>
  <div className="whScreen">
   {open?<div className="whDetail">
     <button className="whBack" onClick={()=>setOpenId(null)}>← All items</button>
     <Scene kind={open.kind} hue={open.hue} label={'Illustrated photo: '+open.name+' in '+open.place}/>
     <h3>{open.name}</h3>
     <p className="whPlace">{open.place}</p>
     <p className="whWhen">Put there {open.when.toLowerCase()}</p>
     <div className="whCounts"><span>Looked for <b>{open.looked}×</b></span><span>Moved <b>{open.moved}×</b></span></div>
     <button className="whPrimary" onClick={()=>resnap(open)}>I moved it — snap again</button>
     <p className="whNote">Opening an item counts as looking for it. That is the number Stats uses.</p>
    </div>
   :tab==='find'?<div>
     <p className="whKicker">WHEREABOUTS · 在哪儿</p>
     <h3>Where did<br/>I put it?</h3>
     <label className="whSearch"><span aria-hidden="true">⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try “passport”" aria-label="Search saved items"/></label>
     <p className="whCount" role="status">{query?results.length+' of '+items.length+' items match':'Recently put down'}</p>
     <div className="whList">{results.map(x=><button key={x.id} className="whRow" onClick={()=>look(x)}>
       <span className="whThumb"><Scene kind={x.kind} hue={x.hue} label=""/></span>
       <span className="whRowText"><b>{x.name}</b><small>{x.place}</small><small>{x.when}</small></span>
       <span className="whChev" aria-hidden="true">›</span></button>)}
      {!results.length&&<p className="whEmpty">Nothing saved under “{query}”. Snap it next time you put it down, and it will be here.</p>}
     </div>
    </div>
   :tab==='snap'?<div>
     <p className="whKicker">SNAP</p><h3>Putting it down?</h3>
     <div className={'whFinder'+(flash?' flash':'')}>
       <Scene kind={snapKind} hue="#2b3a55" label="Simulated camera viewfinder"/>
       <span className="whCorner tl"/><span className="whCorner tr"/><span className="whCorner bl"/><span className="whCorner br"/>
       <span className="whFinderLabel">Simulated viewfinder</span>
     </div>
     <p className="whFieldLabel">What is it?</p>
     <div className="whChips">{kinds.map(([k,label])=><button key={k} aria-pressed={snapKind===k} onClick={()=>{setSnapKind(k);setSnapName('');setSaved(null)}}>{label}</button>)}</div>
     <input className="whInput" value={snapName} onChange={e=>setSnapName(e.target.value)} placeholder="Or name it yourself" aria-label="Item name"/>
     <p className="whFieldLabel">Where?</p>
     <div className="whChips">{places.map(p=><button key={p} aria-pressed={snapPlace===p&&!customPlace} onClick={()=>{setSnapPlace(p);setCustomPlace('');setSaved(null)}}>{p}</button>)}</div>
     <input className="whInput" value={customPlace} onChange={e=>setCustomPlace(e.target.value)} placeholder="Or describe the spot" aria-label="Place description"/>
     <button className="whShutter" onClick={snap} aria-label="Take the photo and save it"><span/></button>
     <p className="whNote" role="status">{saved?'Saved — '+saved+'. Find it under Find, or search its name.':'One tap saves the photo, the place, and the time. Re-snapping something you already saved updates its place and counts as a move.'}</p>
    </div>
   :tab==='timeline'?<div>
     <p className="whKicker">TIMELINE</p><h3>Put down,<br/>in order.</h3>
     <div className="whTimeline">{[...items].sort((a,b)=>a.days-b.days).map(x=><button key={x.id} className="whTimeRow" onClick={()=>look(x)}>
       <span className="whDot" aria-hidden="true"/><span className="whRowText"><b>{x.name}</b><small>{x.place}</small></span><small className="whTimeWhen">{x.when}</small></button>)}</div>
    </div>
   :<div>
     <p className="whKicker">STATS</p><h3>What you<br/>keep losing.</h3>
     <p className="whFieldLabel">Most looked for</p>
     {byLooked.map(x=><div className="whBar" key={x.id}><span>{x.name}</span><i><em style={{width:(x.looked/maxLooked*100)+'%'}}/></i><b>{x.looked}×</b></div>)}
     <p className="whFieldLabel">Most moved</p>
     {byMoved.map(x=><div className="whBar" key={x.id}><span>{x.name}</span><i><em style={{width:(x.moved/maxMoved*100)+'%'}}/></i><b>{x.moved}×</b></div>)}
     <p className="whFieldLabel">Places that hold the most</p>
     {placeCounts.map(([p,n])=><div className="whBar" key={p}><span>{p}</span><i><em style={{width:(n/maxPlace*100)+'%'}}/></i><b>{n}</b></div>)}
     <p className="whNote">Counts start from the demo data above. Opening an item adds one “looked for”; snapping it again adds one “moved” — try it and watch the bars change.</p>
    </div>}
  </div>
  <nav className="whTabs" aria-label="App sections">
   {[['find','⌕','Find'],['snap','◎','Snap'],['timeline','≡','Timeline'],['stats','▦','Stats']].map(([id,icon,label])=>
    <button key={id} aria-pressed={tab===id&&!open} onClick={()=>{setTab(id);setOpenId(null)}}><span aria-hidden="true">{icon}</span>{label}</button>)}
  </nav>
 </div>
}

export function WhereCover(){
 return <div className="whCover" aria-hidden="true">
  <div className="whCoverPhone">
   <p className="whKicker">WHEREABOUTS · 在哪儿</p>
   <div className="whCoverSearch">⌕&nbsp; passport</div>
   <Scene kind="passport" hue="#1f3350" label=""/>
   <b>Passport</b><small>Desk drawer, second layer</small><small>3 months ago</small>
  </div>
 </div>
}

export default function WhereStudy(){
 React.useEffect(()=>{document.title="Whereabouts — Case Study · Jane Lou"},[])
 return <main className="study whStudy">
  <header><b>✳ &nbsp; Jane Lou</b><nav><a href="./#work">← Selected work</a></nav></header>
  <article>
   <div className="whHero">
    <div><div className="label">WHEREABOUTS · 在哪儿　 /　 MOBILE APP CONCEPT</div>
     <h1>Where did<br/>I put it<i>?</i></h1>
     <p>Keys, chargers, passports — the things we lose are rarely lost. They are exactly where we left them, three weeks ago, in a drawer we never open. Whereabouts is a memory for objects: one photo when you put something down, one search when you need it back.</p>
     <p className="disclaimer">Concept prototype · Illustrated photos, simulated camera, demo data</p>
    </div>
    <div id="app"><PhoneApp/></div>
   </div>
   <div className="chapter"><div className="label">01　 /　 THE PROBLEM</div><div>
    <h2>Finding is easy. Remembering to record is not.</h2>
    <p>Bluetooth trackers ask you to tag everything in advance. Notes apps ask you to type. Photo libraries bury the one useful picture under ten thousand others. Each solution fails at the same moment: the two seconds when you put something down and walk away.</p>
    <p>So the design target is that moment. If recording takes longer than putting the thing down, nobody will do it twice.</p>
   </div></div>
   <div className="chapter"><div className="label">02　 /　 KEY DECISIONS</div><div>
    <h2>Photo first, words second.</h2>
    <p><b>One tap to save.</b> The shutter saves the photo, place, and time together. Naming is optional and can happen later — the picture is the memory, the label is just an index.</p>
    <p><b>Search like you think.</b> You do not remember “desk drawer, second layer”. You remember “passport”. So search starts from the object, and the answer is a photo of the place, not a pin on a map.</p>
    <p><b>Honest counts.</b> Stats show what you look for most and what moves most, because that is where a habit — or a hook by the door — actually helps. Opening an item is what counts as looking for it, and the app says so.</p>
    <p><b>No silent updates.</b> Snap something you already saved and its place updates in the open, counted as a move. Nothing changes behind your back.</p>
   </div></div>
   <div className="chapter"><div className="label">03　 /　 WHAT I’D TEST NEXT</div><div>
    <h2>Would anyone snap twice?</h2>
    <p>I’d give five people the prototype for a week of real objects and watch the second snap, not the first: does recording survive contact with a busy hallway? I’d also test whether people search by object name or by place, and whether the Stats view changes where they put their keys — or just makes them feel judged.</p>
    <p>No results yet. This is a concept, and the prototype above is the test instrument, not the evidence.</p>
   </div></div>
  </article>
  <a className="returnLink" href="./#work">← Back to selected work</a>
 </main>
}
