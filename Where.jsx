import React from "react"
import './where.css'
import appIcon from './whereabouts-icon.svg'
import Phone from './Phone.jsx'
import filmPoster from './film-poster.jsx'

import filmUrl from './whereabouts-film-edit.mp4?url'

let visionModelPromise
function getVisionModel(){
 if(!visionModelPromise){
  visionModelPromise=Promise.all([import('@tensorflow/tfjs'),import('@tensorflow-models/mobilenet')]).then(async([tf,mobilenet])=>{await tf.ready();return mobilenet.load({version:2,alpha:.5})}).catch(error=>{visionModelPromise=null;throw error})
 }
 return visionModelPromise
}

export const seedItems=[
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

export function Scene({kind,hue,label}){
 const gradientId='whg-'+React.useId().replace(/:/g,'')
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
  <defs><linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={hue}/><stop offset="1" stopColor="#0b0d13"/></linearGradient></defs>
  <rect width="220" height="190" fill={'url(#'+gradientId+')'}/>
  <circle cx="176" cy="34" r="46" fill="#ffffff" opacity=".05"/>
  <path d="M0 162h220" stroke="#ffffff" strokeOpacity=".22"/>
  <ellipse cx="110" cy="164" rx="62" ry="7" fill="#000" opacity=".35"/>
  {art}
 </svg>
}

export function ItemVisual({item,label}){
 return item.image?<img className="whPhoto" src={item.image} alt={label||item.name+' photo'}/>:<Scene kind={item.kind} hue={item.hue} label={label||'Illustrated photo of '+item.name}/>
}

function pulse(duration=9){try{if(typeof navigator!=='undefined'&&typeof navigator.vibrate==='function')navigator.vibrate(duration)}catch{}}

function compressPhoto(file){
 return new Promise((resolve,reject)=>{
  const url=URL.createObjectURL(file),image=new Image()
  image.onload=()=>{const scale=Math.min(1,640/Math.max(image.naturalWidth,image.naturalHeight)),canvas=document.createElement('canvas');canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));canvas.getContext('2d').drawImage(image,0,0,canvas.width,canvas.height);URL.revokeObjectURL(url);resolve(canvas.toDataURL('image/jpeg',.66))}
  image.onerror=()=>{URL.revokeObjectURL(url);reject(new Error('Could not open this image'))}
  image.src=url
 })
}

function mapPrediction(predictions){
 const rules=[
  ['keys',/\b(key|keychain|keyring)\b/],['headphones',/\b(headphones?|earphones?|earbuds?)\b/],
  ['charger',/\b(charger|battery|power bank)\b/],['glasses',/\b(sunglasses?|eyeglasses?|spectacles?)\b/],
  ['wallet',/\b(wallet|purse|billfold)\b/],['umbrella',/\bumbrella\b/],['passport',/\bpassport\b/]
 ]
 for(const prediction of predictions){const label=prediction.className.toLowerCase();const match=rules.find(([,rule])=>rule.test(label));if(match)return{kind:match[0],label:kinds.find(([id])=>id===match[0])?.[1]||prediction.className,score:prediction.probability,raw:prediction.className}}
 const best=predictions[0]
 return best?{kind:null,label:best.className,score:best.probability,raw:best.className}:null
}

export function WhereApp({items,setItems,onSaved,backRef,initialTab}){
 const [tab,setTab]=React.useState(initialTab||'find')
 const [query,setQuery]=React.useState('')
 const [expandedRecents,setExpandedRecents]=React.useState(false)
 const [showInsights,setShowInsights]=React.useState(false)
 const [openId,setOpenId]=React.useState(null)
 const [confirmAction,setConfirmAction]=React.useState('')
 const [snapKind,setSnapKind]=React.useState('keys')
 const [snapName,setSnapName]=React.useState('')
 const [nameTag,setNameTag]=React.useState('')
 const [snapPlace,setSnapPlace]=React.useState(places[0])
 const [customPlace,setCustomPlace]=React.useState('')
 const [placeTag,setPlaceTag]=React.useState('')
 const [flash,setFlash]=React.useState(false)
 const [saved,setSaved]=React.useState(null)
 const [toast,setToast]=React.useState('')
 const [snapPhoto,setSnapPhoto]=React.useState('')
 const [photoError,setPhotoError]=React.useState('')
 const [recognition,setRecognition]=React.useState({status:'idle',result:null})
 const [checkout,setCheckout]=React.useState(()=>{try{return JSON.parse(localStorage.getItem('whereabouts.checklist.v1'))||{}}catch{return {}}})
 const [room,setRoom]=React.useState('All places')
 const [loanForm,setLoanForm]=React.useState('')
 const [shareCard,setShareCard]=React.useState('')
 const [voice,setVoice]=React.useState(false)
 const [voiceUnavailable,setVoiceUnavailable]=React.useState(()=>typeof window==='undefined'||!(window.SpeechRecognition||window.webkitSpeechRecognition))
 const [expiry,setExpiry]=React.useState('')
 const [expiryDate,setExpiryDate]=React.useState('')
 const [haptics,setHaptics]=React.useState(()=>{try{return localStorage.getItem('whereabouts.haptics.v1')!=='off'}catch{return true}})
 const screenRef=React.useRef(null)
 React.useLayoutEffect(()=>{if(screenRef.current)screenRef.current.scrollTop=0},[tab,openId])
 const photoInput=React.useRef(null)
 const photoPreview=React.useRef(null)
 const voiceRecognition=React.useRef(null)
 const manualType=React.useRef(false)
 const touchStart=React.useRef(null)
 React.useEffect(()=>{if(!toast)return;const timer=setTimeout(()=>setToast(''),1900);return()=>clearTimeout(timer)},[toast])
 React.useEffect(()=>{try{localStorage.setItem('whereabouts.checklist.v1',JSON.stringify(checkout));localStorage.setItem('whereabouts.haptics.v1',haptics?'on':'off')}catch{}},[checkout,haptics])
 React.useEffect(()=>()=>{try{voiceRecognition.current?.stop()}catch{}},[])
 React.useEffect(()=>{
  if(!snapPhoto){setRecognition({status:'idle',result:null});return}
  let active=true
  setRecognition({status:'loading',result:null})
  ;(async()=>{
   try{
    const model=await getVisionModel(),image=photoPreview.current
    if(!image)throw new Error('Photo preview is not ready')
    if(!image.complete)await new Promise((resolve,reject)=>{image.onload=resolve;image.onerror=reject})
    const result=mapPrediction(await model.classify(image,5))
    if(!active)return
    setRecognition({status:'ready',result})
    if(result?.kind&&result.score>=.08&&!manualType.current)setSnapKind(result.kind)
   }catch{if(active)setRecognition({status:'error',result:null})}
  })()
  return()=>{active=false}
 },[snapPhoto])
 React.useEffect(()=>{if(!openId)return;const close=e=>{if(e.key==='Escape')setOpenId(null)};window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[openId])
 const open=items.find(x=>x.id===openId)
 React.useEffect(()=>{if(backRef)backRef.current=()=>{if(openId){setOpenId(null);return true}return false}},[openId,backRef])
 const results=items.filter(x=>(x.name+' '+x.place+' '+(x.tag||'')+' '+(x.tags||[]).join(' ')).toLowerCase().includes(query.trim().toLowerCase())).sort((a,b)=>a.days-b.days)
 const byLooked=[...items].sort((a,b)=>b.looked-a.looked).slice(0,5)
 const byMoved=[...items].sort((a,b)=>b.moved-a.moved).slice(0,5)
 const placeCounts=Object.entries(items.reduce((m,x)=>{const p=x.place.split(',')[0];m[p]=(m[p]||0)+1;return m},{})).sort((a,b)=>b[1]-a[1]).slice(0,5)
 const usualPlace=placeCounts[0]
 const maxLooked=Math.max(...byLooked.map(x=>x.looked),1),maxMoved=Math.max(...byMoved.map(x=>x.moved),1),maxPlace=Math.max(...placeCounts.map(x=>x[1]),1)
 const tagCounts=Object.entries(items.reduce((m,x)=>{const tags=[x.tag||kinds.find(k=>k[0]===x.kind)?.[1]||'Item',...(x.tags||[]),x.place.split(',')[0]];for(const tag of new Set(tags.filter(Boolean))){m[tag]=(m[tag]||0)+1}return m},{})).sort((a,b)=>b[1]-a[1])

 function look(item){
  pulse(10)
  setItems(v=>v.map(x=>x.id===item.id?{...x,looked:x.looked+1}:x))
  setOpenId(item.id)
 }
 function doPulse(pattern){if(haptics)pulse(pattern)}
 function findByVoice(phrase,source='voice'){
  const clean=phrase.trim().toLowerCase().replace(/^(where is|where are|find|locate)\s+/,'').replace(/^(my|the)\s+/,'').replace(/[?.!,]/g,'').trim()
  if(!clean)return
  const match=items.find(x=>[x.name,x.place,x.tag,...(x.tags||[])].some(v=>String(v||'').toLowerCase()===clean))||items.find(x=>[x.name,x.place,x.tag,...(x.tags||[])].some(v=>String(v||'').toLowerCase().includes(clean)||clean.includes(String(v||'').toLowerCase())))
  setVoice(false);voiceRecognition.current=null
  if(match){setQuery('');look(match);setToast(`${source==='simulation'?'Demo · ':''}${match.name} · ${match.place}`)}
  else{setTab('find');setOpenId(null);setQuery(clean);setToast(`No saved match for “${clean}”`)}
 }
 function startVoiceSearch(){
  const SR=window.SpeechRecognition||window.webkitSpeechRecognition
  if(!SR){setVoiceUnavailable(true);return}
  try{const rec=new SR();voiceRecognition.current=rec;rec.lang='en-US';rec.interimResults=false;rec.maxAlternatives=1;setVoice(true);setVoiceUnavailable(false)
   rec.onresult=e=>findByVoice(e.results[0][0].transcript)
   rec.onerror=e=>{setVoice(false);voiceRecognition.current=null;if(e.error==='not-allowed'||e.error==='service-not-allowed'){setVoiceUnavailable(true);setToast('Microphone unavailable · try a sample phrase')}else setToast('Could not hear that · try again')}
   rec.onend=()=>{setVoice(false);voiceRecognition.current=null}
   rec.start()
  }catch{setVoice(false);voiceRecognition.current=null;setVoiceUnavailable(true);setToast('Voice search unavailable · try a sample phrase')}
 }
 function resetActivity(){setItems(v=>v.map(x=>({...x,looked:0,moved:0})));setConfirmAction('');setToast('Activity counts cleared')}
 function clearSavedItems(){setItems([]);setCheckout({});setOpenId(null);setQuery('');setRoom('All places');setSnapKind('keys');setSnapName('');setNameTag('');setSnapPlace(places[0]);setCustomPlace('');setPlaceTag('');setSnapPhoto('');setExpiryDate('');setSaved(null);setConfirmAction('');try{localStorage.removeItem('whereabouts.checklist.v1')}catch{};setTab('find');setToast('Saved items and photos cleared')}
 function shareItem(item){
  const text=`${item.name} · ${item.place}`
  const url=`${location.origin}${location.pathname}?project=where#app`
  setShareCard(`${text}\nSaved in Whereabouts · ${url}`)
  if(navigator.share)navigator.share({title:item.name,text:`${item.name} is in ${item.place}.`,url}).catch(()=>{})
  else if(navigator.clipboard?.writeText)navigator.clipboard.writeText(`${text} — ${url}`).catch(()=>{})
 }
 function toggleLoan(item){
  const next=item.loan?.active?{...item.loan,active:false,returnedAt:new Date().toISOString()}:{active:true,to:loanForm.trim()||'Someone',since:new Date().toISOString()}
  setItems(v=>v.map(x=>x.id===item.id?{...x,loan:next}:x));setLoanForm('')
 }
 function snap(){
  const name=(snapName.trim()||kinds.find(k=>k[0]===snapKind)[1])
  const place=customPlace.trim()||snapPlace
  const kindLabel=kinds.find(k=>k[0]===snapKind)?.[1]||'Item'
  const tags=[...new Set([kindLabel,...(snapName.trim()&&snapName.trim().toLowerCase()!==kindLabel.toLowerCase()?[snapName.trim()]:[]),place.split(',')[0]])]
  pulse([18,28,18]);setFlash(true);setTimeout(()=>setFlash(false),450)
  setItems(v=>{
   const hit=v.find(x=>x.name.toLowerCase()===name.toLowerCase())
   if(hit)return [{...hit,name,kind:snapKind,tag:kindLabel,tags,place,when:'Just now',days:0,looked:hit.looked||0,moved:(hit.moved||0)+1,hue:'#2b3a55',image:snapPhoto||hit.image,expiresAt:expiryDate||hit.expiresAt},...v.filter(x=>x.id!==hit.id)]
   return [{id:'item-'+Date.now(),name,kind:snapKind,tag:kindLabel,tags,place,when:'Just now',days:0,looked:0,moved:1,hue:'#2b3a55',image:snapPhoto||undefined,expiresAt:expiryDate||undefined},...v]
  })
  setSaved(name+' · '+place);if(onSaved)onSaved(name,place);setToast(name+' saved to this device');setQuery('');setSnapPhoto('');setPhotoError('');setExpiryDate('')
 }
 async function choosePhoto(e){const file=e.target.files?.[0];if(!file)return;manualType.current=false;setPhotoError('');try{setSnapPhoto(await compressPhoto(file));pulse(8)}catch{setPhotoError('That image could not be opened. Try another photo.')}e.target.value=''}
 function resnap(item){setSnapKind(item.kind);setSnapName(item.name);setOpenId(null);setSaved(null);setTab('snap')}

 return <div className="whApp" aria-label="Whereabouts app prototype">
  <div ref={screenRef} className="whScreen" onTouchStart={e=>{touchStart.current=e.target.closest('button,input')?null:[e.touches[0].clientX,e.touches[0].clientY]}} onTouchEnd={e=>{if(!touchStart.current)return;const dx=e.changedTouches[0].clientX-touchStart.current[0],dy=e.changedTouches[0].clientY-touchStart.current[1];touchStart.current=null;if(Math.abs(dx)>72&&Math.abs(dy)<56){const order=['find','snap','timeline','stats','settings'],index=order.indexOf(tab),next=order[Math.max(0,Math.min(order.length-1,index+(dx<0?1:-1)))];if(next!==tab){pulse(7);setTab(next);setOpenId(null)}}}}>
   {open?<div className="whDetail">
     <button className="whBack" onClick={()=>setOpenId(null)}>← All items</button>
     <ItemVisual item={open} label={open.name+' in '+open.place}/>
     <h3>{open.name}</h3>
     <p className="whPlace">{open.place}</p>
     <p className="whWhen">Put there {open.when.toLowerCase()}</p>
    <div className="whCounts"><span>Looked for <b>{open.looked}×</b></span><span>Moved <b>{open.moved}×</b></span></div>
    {open.expiresAt&&<p className="whWhen">Reminder date · {new Date(open.expiresAt+'T12:00:00').toLocaleDateString()}</p>}
    <section className="whDetailTools" aria-label="Item actions"><h4>Item actions</h4>
     {open.loan?.active?<p className="whNote">With {open.loan.to} · since {new Date(open.loan.since).toLocaleDateString()}</p>:<input className="whInput" value={loanForm} onChange={e=>setLoanForm(e.target.value)} placeholder="Lent to…" aria-label="Person who borrowed this item"/>}
     <button className="whSecondary" onClick={()=>toggleLoan(open)}>{open.loan?.active?'Mark as returned':'Mark as lent'}</button>
     <button className="whSecondary" onClick={()=>shareItem(open)}>Share location</button>
     {shareCard&&<pre className="whShareCard" role="status">{shareCard}</pre>}
    </section>
     <button className="whPrimary" onClick={()=>resnap(open)}>I moved it — snap again</button>
     <p className="whNote">Opening an item counts as looking for it. That is the number Stats uses.</p>
    </div>
   :tab==='find'?<div>
     <p className="whBrand"><img src={appIcon} alt=""/>Whereabouts <small>YOUR EVERYDAY MEMORY</small></p>
     <h3>Find</h3>
     <div className="whSearch"><label htmlFor="wh-search"><span aria-hidden="true">⌕</span><input id="wh-search" value={query} onChange={e=>setQuery(e.target.value)} placeholder="Try “passport”" aria-label="Search saved items"/></label>{query&&<button className="whClear" type="button" onClick={()=>setQuery('')} aria-label="Clear search">×</button>}</div>
     <div className="whFilterChips">{[['all','All'],['recent','Recent'],['frequent','Often misplaced']].map(([id,label])=><button key={id} aria-pressed={id==='all'&&!query} onClick={()=>setQuery('')}>{label}</button>)}</div>
     {usualPlace&&<button className="whPrediction" onClick={()=>setQuery(usualPlace[0])}><b>{usualPlace[0]}</b><span>Most saved items are here · {usualPlace[1]} items</span><i>See items ↗</i></button>}
     <div className="whRoomPicker"><label htmlFor="wh-room">Browse a place</label><select id="wh-room" value={room} onChange={e=>setRoom(e.target.value)}><option>All places</option>{[...new Set(items.map(x=>x.place))].map(p=><option key={p}>{p}</option>)}</select></div>
     <p className="whCount" role="status">{query?results.length+' of '+items.length+' items match':results.length>1?'More saved items':''}</p>
     <div className={'whList'+(expandedRecents?' expanded':'')}>{(query?results:(room!=='All places'?results.filter(x=>x.place===room):(expandedRecents?results:results.slice(0,6)))).map(x=><button key={x.id} className="whRow" onClick={()=>look(x)}>
       <span className="whThumb"><ItemVisual item={x} label=""/></span>
       <span className="whRowText"><b>{x.name}</b><small>{x.place}</small><small>{x.when}</small></span>
       <span className="whChev" aria-hidden="true">›</span></button>)}
      {!query&&results.length>6&&<button className="whShowMore" onClick={()=>setExpandedRecents(v=>!v)}>{expandedRecents?'Show less':`Show all ${results.length} items`}<span>{expandedRecents?'↑':'↓'}</span></button>}
      {!results.length&&<div className="whEmpty"><p>{query?<>Nothing saved under “{query}”. Snap it next time you put it down, and it will be here.</>:"Nothing saved yet. Snap an item when you put it down, and it will be here."}</p><button type="button" onClick={()=>setTab('snap')}>Go to Snap <span aria-hidden="true">↗</span></button></div>}
     </div>
    </div>
   :tab==='snap'?<div>
     <p className="whKicker">SNAP</p><h3>Putting it down?</h3>
     <button className={'whVoice'+(voice?' active':'')} onClick={startVoiceSearch} aria-pressed={voice}>{voice?'Listening…':'Search by voice'}　◉</button>
     {voiceUnavailable&&<div className="whVoiceFallback" role="group" aria-label="Try a simulated voice search"><small>VOICE PREVIEW · TRY A PHRASE</small>{items.length?<><div>{items.slice(0,3).map(item=><button key={item.id} type="button" onClick={()=>findByVoice(item.name,'simulation')}>“{item.name.toLowerCase()}”</button>)}</div><p>Voice recognition isn’t available here. These sample phrases open the saved item.</p></>:<p>Save an item first. Its name will appear here as a sample voice search.</p>}</div>}
     <div className={'whFinder'+(flash?' flash':'')+(recognition.status==='loading'?' scanning':'')}>
       {snapPhoto?<img ref={photoPreview} className="whPhoto" src={snapPhoto} alt="Selected photo preview"/>:<Scene kind={snapKind} hue="#2b3a55" label="Illustrated camera placeholder"/>}
       <span className="whCorner tl"/><span className="whCorner tr"/><span className="whCorner bl"/><span className="whCorner br"/>
       <span className="whFinderLabel">{snapPhoto?'PHOTO READY · TAP TO RETAKE':'CAMERA PREVIEW'}</span>
     </div>
     <input ref={photoInput} className="whFileInput" type="file" accept="image/*" capture="environment" onChange={choosePhoto} aria-label="Choose or take a photo"/>
     <button className="whPhotoPick" type="button" onClick={()=>photoInput.current?.click()}><span aria-hidden="true">▧</span>{snapPhoto?'Retake or choose photo':'Take or choose a photo'}<span className="whPhotoArrow" aria-hidden="true">↗</span></button>
     {photoError&&<p className="whPhotoError" role="alert">{photoError}</p>}
     {recognition.status==='loading'&&<div className="whRecognition isLoading" role="status"><i aria-hidden="true"/>Looking at your photo <small>On-device model · first use may take a moment</small></div>}
     {recognition.status==='ready'&&recognition.result&&<div className="whRecognition" role="status"><span className="whRecognitionCheck" aria-hidden="true">✳</span><div><small>{recognition.result.kind?'SUGGESTED ITEM':'POSSIBLE MATCH'}</small><b>{recognition.result.label}</b><small>{Math.round(recognition.result.score*100)}% model score · tap to confirm or edit</small></div><button type="button" onClick={()=>{pulse(7);manualType.current=true;if(recognition.result.kind){setSnapKind(recognition.result.kind);setSnapName('')}else{setSnapKind('box');setSnapName(recognition.result.raw)}}}>{recognition.result.kind?'Use':'Name it'}</button></div>}
     {recognition.status==='error'&&<p className="whRecognitionFallback" role="status">Couldn’t run recognition this time. Choose the item below and continue.</p>}
     <p className="whFieldLabel">What is it?</p>
    <div className="whChips">{kinds.map(([k,label])=><button key={k} aria-pressed={snapKind===k} onClick={()=>{pulse(7);manualType.current=true;setSnapKind(k);setSnapName('');setNameTag('');setSaved(null)}}>{label}</button>)}</div>
     <input className="whInput" value={snapName} onChange={e=>{setSnapName(e.target.value);setNameTag('')}} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();const name=snapName.trim();if(name){setNameTag(name);setToast('Name tag added · '+name);doPulse(8)}}}} placeholder="Name it · press Enter to add tag" aria-label="Item name. Press Enter to add as a tag"/>
     {nameTag&&<div className="whTagChoice" aria-label="Confirmed name tag"><span>TAG ADDED</span><button type="button" aria-pressed="true">{nameTag}</button><button type="button" aria-pressed="true">{kinds.find(k=>k[0]===snapKind)?.[1]}</button></div>}
     <p className="whFieldLabel">Where?</p>
    <div className="whChips">{places.map(p=><button key={p} aria-pressed={snapPlace===p&&!customPlace} onClick={()=>{pulse(7);setSnapPlace(p);setCustomPlace('');setPlaceTag('');setSaved(null)}}>{p}</button>)}</div>
     <input className="whInput" value={customPlace} onChange={e=>{setCustomPlace(e.target.value);setPlaceTag('')}} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();const place=customPlace.trim();if(place){setPlaceTag(place);setSnapPlace(place);setToast('Place tag added · '+place);doPulse(8)}}}} placeholder="Type a place · press Enter to add tag" aria-label="Place. Press Enter to add as a tag"/>
     {placeTag&&<div className="whTagChoice" aria-label="Confirmed place tag"><span>PLACE ADDED</span><button type="button" aria-pressed="true">{placeTag}</button></div>}
     <label className="whExpiryLabel" htmlFor="wh-expiry">Remind me on a date</label><input id="wh-expiry" className="whInput" type="date" value={expiryDate} onChange={e=>setExpiryDate(e.target.value)}/>
     <button className="whShutter" onClick={snap} aria-label="Take the photo and save it"><span/></button>
     <p className="whNote">{saved?'Saved — '+saved+'. Find it under Find, or search its name.':'Choose a photo or keep the illustration, then tap once to save it with a place and time. Re-snapping an item updates its place and counts as a move.'}<br/>Saved on this device only.</p>
    </div>
   :tab==='timeline'?<div>
     <p className="whKicker">TIMELINE</p><h3>Put down,<br/>in order.</h3>
     <div className="whTimeline">{[...items].sort((a,b)=>a.days-b.days).map(x=><button key={x.id} className="whTimeRow" onClick={()=>look(x)}>
       <span className="whDot" aria-hidden="true"/><span className="whRowText"><b>{x.name}</b><small>{x.place}</small></span><small className="whTimeWhen">{x.when}</small></button>)}</div>
    </div>
   :tab==='stats'?<div>
     <p className="whKicker">STATS</p><h3>What you<br/>keep losing.</h3>
     {items.length===0?<div className="whEmpty"><p>No saved items yet. Snap something first and its lookup and move counts will appear here.</p><button type="button" onClick={()=>setTab('snap')}>Go to Snap <span aria-hidden="true">↗</span></button></div>:<>
     <p className="whFieldLabel">Most looked for</p>
     {byLooked.map(x=><div className="whBar" key={x.id}><span>{x.name}</span><i><em style={{width:(x.looked/maxLooked*100)+'%'}}/></i><b>{x.looked}×</b></div>)}
     <p className="whFieldLabel">Most moved</p>
     {byMoved.map(x=><div className="whBar" key={x.id}><span>{x.name}</span><i><em style={{width:(x.moved/maxMoved*100)+'%'}}/></i><b>{x.moved}×</b></div>)}
     <p className="whFieldLabel">Places that hold the most</p>
     {placeCounts.map(([p,n])=><div className="whBar" key={p}><span>{p}</span><i><em style={{width:(n/maxPlace*100)+'%'}}/></i><b>{n}</b></div>)}
     <p className="whFieldLabel">Saved tags · tap to find</p>{tagCounts.map(([tag,n])=><button className="whTagStat" key={tag} onClick={()=>{setTab('find');setQuery(tag);setOpenId(null)}}><span>{tag}</span><i><em style={{width:(n/Math.max(...tagCounts.map(x=>x[1]),1)*100)+'%'}}/></i><b>{n}</b></button>)}
     <p className="whNote">Counts start from the demo data above. Opening an item adds one “looked for”; snapping it again adds one “moved” — try it and watch the bars change.</p>
     <div className="whDataAction"><span><b>Activity counts</b><small>Reset lookups and moves. Your saved items stay.</small></span><button type="button" onClick={()=>setConfirmAction('stats')}>Clear counts</button></div>
     {confirmAction==='stats'&&<div className="whConfirm" role="alertdialog" aria-label="Confirm clearing activity counts"><p>Clear lookup and move counts for all saved items?</p><div><button type="button" onClick={()=>setConfirmAction('')}>Cancel</button><button type="button" className="danger" onClick={resetActivity}>Clear counts</button></div></div>}
     <section className="whChecklist"><p className="whKicker">BEFORE YOU GO</p><h3>Got the essentials?</h3><p className="whNote">Your most looked for items, ready to check.</p>{[...items].sort((a,b)=>b.looked-a.looked).slice(0,5).map(item=><label key={item.id}><input type="checkbox" checked={Boolean(checkout[item.id])} onChange={e=>setCheckout(c=>({...c,[item.id]:e.target.checked}))}/><span>{item.name}</span><small>{item.place}</small></label>)}</section>
     {items.some(x=>x.loan?.active)&&<section className="whChecklist"><p className="whKicker">LENT ITEMS</p>{items.filter(x=>x.loan?.active).map(x=><button className="whTimeRow" key={x.id} onClick={()=>look(x)}><span className="whRowText"><b>{x.name}</b><small>With {x.loan.to}</small></span><small>Since {new Date(x.loan.since).toLocaleDateString()}</small></button>)}</section>}
     {items.some(x=>x.expiresAt)&&<section className="whChecklist"><p className="whKicker">REMINDERS</p>{items.filter(x=>x.expiresAt).map(x=><button className="whTimeRow" key={x.id} onClick={()=>look(x)}><span className="whRowText"><b>{x.name}</b><small>Reminder date</small></span><small>{new Date(x.expiresAt+'T12:00:00').toLocaleDateString()}</small></button>)}</section>}
     </>}
    </div>:<div className="whSettings">
     <p className="whKicker">SETTINGS</p><h3>Your memory,<br/>your way.</h3>
     <div className="whSettingRow"><span><b>Keep photos on this device</b><small>Saved images stay in this browser.</small></span><i>ON</i></div>
     <button className="whSettingRow whSettingButton" aria-pressed={haptics} onClick={()=>setHaptics(x=>!x)}><span><b>Haptic feedback</b><small>Short taps confirm your actions.</small></span><i>{haptics?'ON':'OFF'}</i></button>
     <section className="whDataTools"><p className="whKicker">YOUR DATA</p><h4>Stored on this device.</h4><p className="whNote">{items.length} saved {items.length===1?'item':'items'} · photos and locations stay in this browser.</p><button className="whDangerButton" type="button" disabled={!items.length} onClick={()=>setConfirmAction('items')}>Clear all saved items</button>
      {confirmAction==='items'&&<div className="whConfirm" role="alertdialog" aria-label="Confirm deleting saved items"><p>This removes all {items.length} saved items, locations, photos, reminders and checklist progress from this browser.</p><div><button type="button" onClick={()=>setConfirmAction('')}>Cancel</button><button type="button" className="danger" onClick={clearSavedItems}>Delete everything</button></div></div>}
     </section>
     <p className="whNote">Whereabouts is a local concept prototype. It does not sync between devices.</p>
    </div>}
   {toast&&<div className="whToast" role="status"><span aria-hidden="true">✓</span>{toast}</div>}
  </div>
  <nav className="whTabs" aria-label="App sections">
  {[['find','⌕','Find'],['snap','◎','Snap'],['timeline','◷','Timeline'],['stats','▥','Stats'],['settings','⚙','Settings']].map(([id,icon,label])=>
    <button key={id} aria-pressed={tab===id&&!open} onClick={()=>{if(tab!==id||open)pulse(7);setTab(id);setOpenId(null)}}><span aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round"><path d={{find:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',snap:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 1 1 8 0',timeline:'M12 3a9 9 0 1 1 0 18 9 9 0 1 1 0-18M12 7v5l3 2',stats:'M4 20v-7h3v7z M11 20V4h3v16z M18 20V9h3v11z',settings:'M3 7h4m4 0h10M3 17h10m4 0h4M11 7a2 2 0 1 1-4 0 2 2 0 1 1 4 0M17 17a2 2 0 1 1-4 0 2 2 0 1 1 4 0'}[id]}/></svg></span>{label}</button>)}
  </nav>
 </div>
}

export function WhereCover(){
 return <div className="whCover" aria-hidden="true">
  <div className="whCoverPhone">
   <p className="whKicker">WHEREABOUTS</p>
   <div className="whCoverSearch">⌕&nbsp; passport</div>
   <Scene kind="passport" hue="#1f3350" label=""/>
   <b>Passport</b><small>Desk drawer, second layer</small><small>3 months ago</small>
  </div>
 </div>
}

export default function WhereStudy(){
 React.useEffect(()=>{document.title="Whereabouts — Case Study · Jane Lou"},[])
 return <main className="study whStudy">
  <header><a className="jlHome" href="./">✳ Jane Lou</a><nav><a href="./#work">← Selected work</a></nav></header>
  <article>
   <div className="whHero" id="where-story">
    <div><div className="label">WHEREABOUTS　 /　 MOBILE APP CONCEPT</div>
     <h1>Where did<br/>I put it<i>?</i></h1>
     <p>Snap a photo today. Find your passport weeks later, right down to the drawer.</p><p className="whContribution">Role · Product design and implementation<br/>Tools · React, browser storage and on-device recognition demo</p><div className="jlLinks"><a href="#app">Try the app ↓</a><a href="#film">Watch the film ↓</a></div>
    <p className="disclaimer">Concept prototype · Demo data stays in this browser</p>
    </div>
   <div id="app"><Phone/></div>
   </div>
   <section className="studyFacts whStudyFacts" aria-label="Project overview">
    <div><small>ROLE</small><b>Product and interaction design</b></div>
    <div><small>CORE FLOW</small><b>Save · Find · Update</b></div>
    <div><small>PLATFORM</small><b>Mobile web · Demo below</b></div>
    <div><small>TOOLS</small><b>React · Browser storage · ML demo</b></div>
    <div><small>DATA</small><b>Stored in this browser</b></div>
   </section>
   <section className="whFeatureIntro" aria-labelledby="wh-features-title">
    <div className="whFeatureHeader"><span>ONE SMALL MEMORY</span><h2 id="wh-features-title">Right where<br/>you left it.</h2><p>Save a photo and a place. Find it later by item, location or voice.</p></div>
    <div className="whFeatureGrid">
     <article className="whFeatureCard whFeatureFind"><span>01 / FIND</span><h3>Find it<br/>by name.</h3><p>Type “passport” to see where and when you last saved it.</p><div className="whFeatureSearch">⌕ &nbsp; passport <i>Desk drawer</i></div></article>
     <article className="whFeatureCard whFeatureSnap"><span>02 / SNAP</span><h3>Snap now.<br/>Name it later.</h3><p>Take a photo or choose one. Keep the suggested name or add your own.</p><div className="whFeatureFrame"><Scene kind="keys" hue="#3b4037" label="Illustrated keys preview"/><i>✓</i></div></article>
     <article className="whFeatureCard whFeatureDetail"><span>03 / ITEM DETAIL</span><h3>Remember the<br/>exact spot.</h3><p>See the last location, the time you saved it and how often it moved.</p><div className="whFeaturePlace"><small>LAST SAVED PLACE</small><b>Entryway bowl</b><em>Put down yesterday · 6:42 PM</em></div></article>
     <article className="whFeatureCard whFeatureStats"><span>04 / STATS</span><h3>Notice what<br/>keeps moving.</h3><p>See what you look for most and where it tends to land.</p><div className="whFeatureBars"><i style={{'--w':'84%'}}/><i style={{'--w':'62%'}}/><i style={{'--w':'43%'}}/></div></article>
    </div>
    <p className="whFeatureFootnote">Recognition runs in your browser. No account or cloud sync.</p>
   </section>
   <section id="film" className="whFilm" aria-label="Whereabouts product film">
    <div className="whFilmHeading"><span>WHEREABOUTS / PRODUCT FILM</span><h2>A little less looking.<br/>A little more living.</h2></div>
    <video className="whFilmVideo" controls playsInline preload="none" poster={filmPoster} aria-label="Whereabouts product film" src={filmUrl}/>
    <p className="whFilmCaption">Whereabouts in 30 seconds.</p>
    <div className="whFilmHeading whFilmLoopHeading"><span>PRODUCT FLOW / LOOP</span><h3>Find · Snap · Remember</h3></div>
    <div className="whFilmStage"><div className="whFilmPhone"><div className="whFilmScreen"><div className="whFilmStatus">9:41 <i>●●● ▰</i></div><div className="whFilmShot shotFind"><small>WHEREABOUTS</small><b>Find</b><div className="whFilmSearch">⌕ &nbsp; passport</div><div className="whFilmRow"><i>▱</i><span><b>Keys</b><small>Entryway bowl · Just now</small></span></div><div className="whFilmRow"><i>◉</i><span><b>Glasses</b><small>Bedside table · Yesterday</small></span></div></div><div className="whFilmShot shotSnap"><small>02 / SNAP</small><b>Put it down.<br/>Keep the place.</b><div className="whFilmCamera"><Scene kind="keys" hue="#3b4037" label="Keys in the camera preview"/><i/></div><span>Saved · Entryway bowl</span></div><div className="whFilmShot shotStats"><small>04 / STATS</small><b>Patterns,<br/>remembered.</b><div className="whFilmBars"><i/><i/><i/></div><span>Keys are looked for most.</span></div><div className="whFilmNav"><i>⌕</i><i>◎</i><i>▥</i><i>⚙</i></div></div></div><p>FIND&nbsp; → &nbsp;SNAP&nbsp; → &nbsp;REMEMBER</p></div>
   </section>
   <div className="chapter"><div className="label">01　 /　 THE PROBLEM</div><div>
    <h2>Two seconds at the door.</h2>
    <p>You walk in with your hands full. The keys go in a bowl. By the time you think to make a note, you’re already in the kitchen.</p>
    <p>That gave me a design constraint. Someone standing in the hallway should be able to save a location without typing a full description.</p>
   </div></div>
   <div className="chapter"><div className="label">02　 /　 KEY DECISIONS</div><div>
    <h2>Photo first, words second.</h2>
    <p><b>One tap to save.</b> The shutter saves the photo, place and time together. You can add a name later.</p>
    <p><b>Search like you think.</b> Try saying “keys” in Snap. A match opens the saved location. If voice recognition is unavailable, tap a sample phrase.</p>
    <p><b>What counts as a lookup?</b> Opening a record counts once, even if you were just browsing. Stats uses those counts to suggest five things to check before leaving.</p>
    <p><b>When a friend borrows it.</b> Mark an item as lent and enter a name. Stats shows who has it and since when. Mark it returned to take it off the list.</p>
   </div></div>
   <section className="whereEvidence"><div className="label">CORE FLOW / IMPLEMENTED IN THE PROTOTYPE</div><h2>Capture once. Find it in the way you remember.</h2><div className="whereFlow"><article><small>01 / SNAP</small><b>Photo + place</b><p>Save an image, location and time together.</p></article><i>→</i><article><small>02 / SAVE</small><b>Keep it here</b><p>Demo records persist in this browser.</p></article><i>→</i><article><small>03 / FIND</small><b>Name, place or voice</b><p>Search the saved record and reopen its details.</p></article></div><p className="whereEvidenceNote">Prototype behavior shown above the fold. Voice and recognition depend on browser support and user confirmation.</p></section>
   <div className="chapter"><div className="label">03　 /　 WHAT I’D TEST NEXT</div><div>
    <h2>Would anyone snap twice?</h2>
    <p>I’d ask five people to try Whereabouts for a week. Do they take a second photo on a busy day? When they need something, do they search by name or place?</p>
    <p>I’d also ask them to find a borrowed item. Do they notice who has it before walking to its last saved location? These are open questions for the first study.</p>
   </div></div>
  </article>
  <nav className="jlNext"><a href="./#work">← Selected work</a><a href="?project=luma">Next project · Luma ↗</a></nav>
 </main>
}
