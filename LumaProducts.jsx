import React from 'react'
import {useSpin} from './useSpin.jsx'

export const finishes=[
 ['Glacier','#cee2f5','#586f94'],
 ['Apricot','#ffcdad','#ad563c'],
 ['Graphite','#696974','#191922']
]

function Camera({model=0,studio=false}){
 const triple=model===1||model===3
 return <div aria-hidden="true" className={'opticsPack'+(triple?' triple':'')}>
  {Array.from({length:triple?3:2},(_,i)=><div key={i} className="barrel">
   {studio&&<><div className="opticPart sensor"/><div className="opticPart iris"/><div className="opticPart convex"/><div className="opticPart coated"/></>}
   <div className="glass"/>
   {studio&&<><div className="opticPart bezel"/><div className="opticPart shield"/></>}
  </div>)}
  <div className="led"/><div className="micPort"/>
 </div>
}

export function Device({id=0,interactive=false,model=0,studio=false,turning=false}){
 const [,light,dark]=finishes[id]
 const {resetSpin,...spin}=useSpin()
 const back=<div className="rear"><Camera model={model} studio={studio}/><div className="logo">◒</div></div>
 const front=<div className="screen"><div className="island"/></div>
 return <div {...(studio?{}:spin)} className={studio?'device':'device turnPhone'} style={{'--light':light,'--dark':dark}}>
  {!studio||turning?['left','right'].map(side=><div className={'handset '+side+(interactive?' flipPhone':'')} key={side}>
   <div className="rotor">{back}{front}<div className="rim rim-l"/><div className="rim rim-r"/></div>
  </div>):<>{back}{front}</>}
 </div>
}
