import React from "react"
import {createRoot} from "react-dom/client"
import "./style.css"

const projects = [
 ["Wayfind","Travel planning","Compare routes without losing your place.","Keep the map visible while a bottom sheet shows travel time and transfers. Test whether riders can compare two routes and return to their first choice."],
 ["Tempo","Focus timer","Start a focus session in one tap.","Open directly to the last timer duration. Keep pause within reach and separate it from ending a session to prevent accidental resets."]
]
function App(){
 const dialog=React.useRef(null)
 const [i,select]=React.useState(0)
 const p=projects[i]
 return <main>
  <header><b>✳ &nbsp; Portfolio</b><a href="#work">Selected work ↓</a></header>
  <h1>UI/UX <em>Design.</em></h1>
  <section id="work">{projects.map(([name,type],n)=>
   <button key={name} onClick={()=>{select(n);dialog.current.showModal()}}>
    <div className={'cover c'+n}>
     <div className="phone">
      <small>9:41　　　　 ● ▰</small>
      {n ? <><strong>Focus</strong><div className="timer">25:00</div><span>Start session</span></> :
      <><strong>Good morning.</strong><div className="map"><svg viewBox="0 0 200 150"><path d="M28 120V65H108V28H175" fill="none" stroke="#254fff" strokeWidth="6" strokeLinejoin="round"/><circle cx="28" cy="120" r="9"/><circle cx="175" cy="28" r="10" fill="#254fff"/></svg></div><span>City Center　 18 min</span></>}
     </div>
    </div>
    <h2>{name} ↗</h2>{type} · Concept {n+1}
   </button>)}</section>
  <dialog ref={dialog}><button autoFocus onClick={()=>dialog.current.close()}>Close ×</button><p>Concept / {p[0]}</p><h2>{p[2]}</h2>{p[3]}</dialog>
 </main>
}
createRoot(document.getElementById('root')).render(<App/>)
