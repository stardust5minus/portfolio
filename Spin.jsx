import React from 'react'
import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {RectAreaLightUniformsLib} from 'three/addons/lights/RectAreaLightUniformsLib.js'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

import {useSpin} from './useSpin.jsx'
const budsUrl=()=>import('./buds-model.jsx')
const haloUrl=()=>import('./halo-model.jsx')
const sources=new Map()
function loadAsset(url){
 if(!sources.has(url)){
  const request=url().then(module=>new GLTFLoader().loadAsync(module.default)).catch(err=>{sources.delete(url);throw err})
  sources.set(url,request)
 }
 return sources.get(url)
}
let renderer,environment,failed=false
function setup(){
 if(renderer||failed)return
 try{
  renderer=new T.WebGLRenderer({alpha:true,antialias:true})
  renderer.outputColorSpace=T.SRGBColorSpace
  renderer.toneMapping=T.ACESFilmicToneMapping
  renderer.toneMappingExposure=1.0
  RectAreaLightUniformsLib.init()
  const gen=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
  environment=gen.fromScene(room,.04).texture
  room.dispose();gen.dispose()
 }catch{failed=true;renderer=null}
}
function model(category,index,light,dark){
 const root=new T.Group(),parts=[]
 function group(parent=root){const g=new T.Group();parent.add(g);return g}
 const mat=(color,m=.15,r=.32)=>new T.MeshPhysicalMaterial({color,metalness:m,roughness:r,clearcoat:.55,clearcoatRoughness:.28,envMapIntensity:1.15})
 const shell=mat(light,.32,.27),rubber=mat(dark,.04,.62),metal=mat('#bec5cf',.91,.22),ink=mat('#16171c',.32,.4),glass=mat('#06080e',.22,.13)
 function put(parent,geometry,material,x,y,z){
  const obj=new T.Mesh(geometry,material);obj.position.set(x,y,z);parent.add(obj);return obj
 }
 const box=(g,m,x,y,z,w,h,d,r)=>put(g,new RoundedBoxGeometry(w,h,d,3,r),m,x,y,z)
 function ball(g,m,x,y,z,w,h,d){const a=put(g,new T.SphereGeometry(1,36,24),m,x,y,z);a.scale.set(w,h,d);return a}
 function disc(g,m,x,y,z,r,d){const a=put(g,new T.CylinderGeometry(r,r,d,56),m,x,y,z);a.rotation.x=Math.PI/2;return a}
 function ring(g,m,x,y,z,r,t,arc=6.283){
  return put(g,new T.TorusGeometry(r,t,12,80,arc),m,x,y,z)
 }
 function tube(g,m,pts,r){return put(g,new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>new T.Vector3(...a))),72,r,16),m,0,0,0)}
 const sides=[-1,1]
 const animate=(obj,axis,to)=>parts.push([obj,axis,obj.position[axis],to])
 const glb=(url,target,recolor,onReady)=>{
  parts.loading=true
  loadAsset(url).then(g=>{
   if(parts.cancelled)return
   const obj=g.scene.clone(true)
   const bounds=new T.Box3().setFromObject(obj)
   const size=bounds.getSize(new T.Vector3()),center=bounds.getCenter(new T.Vector3())
   const k=target/Math.max(size.x,size.y,size.z)
   obj.scale.setScalar(k);obj.position.copy(center).multiplyScalar(-k)
   obj.traverse(o=>{
    if(!o.isMesh)return
    o.userData.sharedGeometry=true
    const m=o.material=o.material.clone()
        if(recolor[m.name]){
     m.color.set(recolor[m.name]);if(m.name==='Sand')m.color.multiplyScalar(.71)
     if(m.map){
      // Use the original dark albedo as a fine grain mask over the selected finish.
      m.onBeforeCompile=shader=>{
       shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
         vec3 grain = texture2D(map,vMapUv).rgb;
         float detail = dot(grain, vec3(.2126,.7152,.0722));
         diffuseColor.rgb *= clamp(.64 + 2.0 * sqrt(detail), .64, 1.18);
       `)
      }
      m.customProgramCacheKey=()=>'luma-tinted-grain'
     }
    }
    if(m.name==='Bronze'){m.color.set(index?'#e0ba86':'#c5ccda');m.metalness=.9;m.roughness=.24}
    if(m.name==='Leather'||m.name==='Foam'){m.roughness=.76;m.metalness=0}
    if(m.name==='Sand'||m.name==='Black'){m.roughness=index?.26:.38;m.metalness=index?.38:.13}
    m.envMapIntensity=.92
   })
   root.add(obj);onReady(obj)
   parts.loading=false;parts.ready?.()
  }).catch(err=>{if(!parts.cancelled){console.warn('3D product model failed to load',err);parts.loading=false;parts.failed=true;parts.ready?.(err)}})
 }
 const band=category==='Accessories'&&index===3
 if(category==='SmartWatch'||band){
  const body=group();body.rotation.z=-.18
  box(body,rubber,0,0,-.18,1.29,3.87,.22,.105)
  for(let j=-8;j<=8;j++)if(Math.abs(j)>5)ball(body,ink,0,j*.215,-.066,.103,.048,.015)
  for(let j=0;j<2;j++)box(body,shell,0,1.51+j*.19,-.18,1.37,.14,.32,.057)
  if(!band){
   box(body,metal,0,0,0,2.08,2.35,.54,index?.16:.265)
   box(body,glass,0,0,.21,1.98,2.25,.26,.129)
   const crown=disc(body,metal,1.07,.47,0,.206,.16);crown.rotation.set(0,0,Math.PI/2)
   for(let j=0;j<16;j++){const a=j/16*6.283;box(body,ink,1.07,.47+.2*Math.cos(a),.2*Math.sin(a),.17,.035,.035,.012)}
   box(body,ink,1.04,-.37,0,.084,.62,.14,.04)
   disc(body,ink,0,0,-.29,.78,.1)
   ring(body,metal,0,0,-.355,.69,.018)
   disc(body,glass,0,0,-.36,.47,.08)
   for(let j=0;j<8;j++)disc(body,j%2?mat('#224134'):metal,.33*Math.cos(j*.785),.33*Math.sin(j*.785),-.408,.074,.02)
   const dial=group(body)
   const canvas=document.createElement('canvas');canvas.width=512;canvas.height=576
   const ctx=canvas.getContext('2d'),texture=new T.CanvasTexture(canvas)
   texture.colorSpace=T.SRGBColorSpace;texture.anisotropy=8
   put(dial,new T.PlaneGeometry(1.85,2.08),new T.MeshBasicMaterial({map:texture,transparent:true}),0,0,.346)
   let previous=-1
   parts.paint=t=>{
    const step=Math.round(t*20);if(step===previous)return;previous=step
    ctx.clearRect(0,0,512,576);ctx.save();ctx.translate(256,288)
    if(t<.5){
     ctx.fillStyle='white';ctx.font='bold 68px system-ui, sans-serif';ctx.textAlign='center';ctx.fillText('10:09',0,-178)
     ctx.lineCap='round';ctx.lineWidth=36
     ;['#ff3e70','#afff33','#39ddff'].forEach((c,i)=>{
      for(const bg of [true,false]){
       ctx.strokeStyle=c;ctx.globalAlpha=bg?.2:1;ctx.beginPath();ctx.arc(0,39,181-i*48,-1.57,-1.57+(bg?6.28:[5.35,4.34,5.7][i])*(1-t));ctx.stroke()
      }
     })
    }else{
     ctx.rotate((1-t)*2)
     for(let j=0;j<60;j++){ctx.rotate(Math.PI/30);ctx.fillStyle=j%5?'#697588':light;ctx.fillRect(-3,-222,6,j%5?12:30)}
     ctx.lineCap='round';ctx.strokeStyle='white';ctx.lineWidth=19;ctx.beginPath();ctx.moveTo(-97, -89);ctx.lineTo(0,0);ctx.lineTo(136,-100);ctx.stroke()
     ctx.strokeStyle='#ff6644';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(110,168);ctx.stroke()
    }
    ctx.restore();texture.needsUpdate=true
   }
  }else{
   box(body,metal,0,.2,-.18,1.48,.9,.39,.14)
   box(body,rubber,0,.2,.03,1.16,.62,.1,.04)
   box(body,metal,0,.42,.1,.12,.65,.08,.03)
  }
 }else if(category==='Earphones'){
  glb(budsUrl,3.72,{Sand:light,Case_In:dark,Slate:dark},obj=>{
   const lid=obj.getObjectByName('Lid')
   const buds=['Bud_Left','Bud_Right'].map(n=>obj.getObjectByName(n))
   const smooth=x=>{const u=T.MathUtils.clamp(x,0,1);return u*u*(3-2*u)}
   parts.pose=t=>{
    lid.rotation.x=-1.97*smooth(t/.5)
    buds.forEach((bud,i)=>{
     const u=smooth((t-.3-i*.065)/.635),side=i?-1:1
     bud.position.set(side*(.0152+.011*u),.0223+.026*u,.003*u)
     bud.rotation.set(.22*u,side*(.14+.46*u),-side*.28*u)
    })
    obj.position.y=-.015*3.72/.067-1.02*t
   }
  })
 }else if(category==='Headphones'){
  glb(haloUrl,3.92,{Black:light,Leather:dark,Black_Soft:dark},obj=>{
   const cups=['Cup_Left','Cup_Right'].map(n=>obj.getObjectByName(n))
   parts.pose=t=>cups.forEach((cup,i)=>{
    cup.rotation.y=(i?-1:1)*t*.91
    cup.rotation.z=(i?-1:1)*t*.12
   })
  })
 }else if(index===0){
  const c=group();c.rotation.z=-.22
  const shape=new T.Shape()
  function rounded(path,x,y,w,h,r){
   path.moveTo(x+r,y);path.lineTo(x+w-r,y);path.quadraticCurveTo(x+w,y,x+w,y+r);path.lineTo(x+w,y+h-r);path.quadraticCurveTo(x+w,y+h,x+w-r,y+h);path.lineTo(x+r,y+h);path.quadraticCurveTo(x,y+h,x,y+h-r);path.lineTo(x,y+r);path.quadraticCurveTo(x,y,x+r,y)
  }
  rounded(shape,-.9,-1.75,1.8,3.5,.39)
  const hole=new T.Path();rounded(hole,-.77,.44,.64,1.15,.3);shape.holes.push(hole)
  put(c,new T.ExtrudeGeometry(shape,{depth:.17,bevelThickness:.043,bevelSize:.043,bevelSegments:4}),shell,0,0,-.09)
  ring(c,mat('#f6f4ed'),0,-.29,.13,.59,.05);box(c,mat('#f6f4ed'),0,-1.19,.13,.095,.32,.04,.02)
  for(const d of sides)box(c,rubber,.95*d,.26,0,.067,.44,.12,.028)
 }else if(index===1){
  root.rotation.z=.24
  box(root,shell,0,-.23,0,2.07,2.22,1.68,.32)
  for(const d of sides){
   box(root,metal,d*.46,1.2,0,.135,1,.53,.047)
   box(root,ink,d*.44,-.51,.848,.59,.22,.068,.03)
   box(root,metal,d*.44,-.51,.89,.396,.035,.018,.008)
  }
   const lc=document.createElement('canvas');lc.width=256;lc.height=128
  const lx=lc.getContext('2d');lx.fillStyle='rgba(20,22,28,.72)';lx.font='600 54px system-ui, sans-serif';lx.textAlign='center';lx.fillText('65W',128,58);lx.font='24px system-ui, sans-serif';lx.fillText('LUMA GaN',128,96)
  const lt=new T.CanvasTexture(lc);lt.colorSpace=T.SRGBColorSpace;lt.anisotropy=8
  put(root,new T.PlaneGeometry(1.15,.58),new T.MeshBasicMaterial({map:lt,transparent:true}),0,.28,.846)
 }else{
  for(let n=0;n<3;n++)ring(root,shell,0,0,0,.91+n*.253,.122)
  for(const d of sides){
   const tip=group();tip.rotation.z=d===1?.22:Math.PI+.22
   tube(tip,shell,[[0,-.95,0],[.43,-.72,0],[.35,0,0]],.104)
   box(tip,rubber,.35,.235,0,.35,.68,.26,.12)
   box(tip,metal,.35,.66,0,.267,.27,.14,.065)
   box(tip,ink,.35,.8,0,.19,.025,.088,.01)
  }
 }
 return {root,get loading(){return parts.loading},cancel(){parts.cancelled=true},set onReady(fn){parts.ready=fn},animate(t){
  parts.forEach(([obj,k,a,b])=>obj.position[k]=a+(b-a)*t)
  parts.paint?.(t)
  parts.pose?.(t)
  root.rotation.x=category==='Earphones'?.39-.15*t:.14
  root.rotation.y=(category==='Accessories'?t*1.12:category==='Headphones'?-.36+.46*t:0)-.22
 }}
}
export function Viewer({category,index,light,dark,open=false,children,fallback,tap}){
 const canvas=React.useRef(null),paint=React.useRef(null),angle=React.useRef(0),progress=React.useRef(0)
 const [modelError,setModelError]=React.useState(false)
 const {resetSpin,...spin}=useSpin(deg=>{angle.current=deg;paint.current?.()})
 React.useLayoutEffect(()=>{
  setModelError(false)
  setup()
  if(!renderer){setModelError(true);return}
  const c=canvas.current,ctx=c.getContext('2d'),scene=new T.Scene(),cam=new T.PerspectiveCamera(29,1,.1,50)
  cam.position.z=9.55
  scene.environment=environment;scene.environmentIntensity=.63
  const key=new T.DirectionalLight(0xffffff,1.05);key.position.set(3,6,5);scene.add(key)
  const rim=new T.DirectionalLight(0xcceaff,1.3);rim.position.set(-4,1,-3);scene.add(rim)
  const softbox=new T.RectAreaLight(0xffffff,3.2,5,7);softbox.position.set(-3.4,2.6,4.6);softbox.lookAt(0,0,0);scene.add(softbox)
  const strip=new T.RectAreaLight(0xbfe0ff,2.1,1.1,7);strip.position.set(3.8,.6,3.4);strip.lookAt(0,0,0);scene.add(strip)
  const sc=document.createElement('canvas');sc.width=sc.height=256
  const sg=sc.getContext('2d'),grad=sg.createRadialGradient(128,128,8,128,128,126)
  grad.addColorStop(0,'rgba(0,0,0,.52)');grad.addColorStop(.55,'rgba(0,0,0,.28)');grad.addColorStop(1,'rgba(0,0,0,0)')
  sg.fillStyle=grad;sg.fillRect(0,0,256,256)
  const shadow=new T.Mesh(new T.PlaneGeometry(4.6,1.7),new T.MeshBasicMaterial({map:new T.CanvasTexture(sc),transparent:true,depthWrite:false}))
  shadow.position.set(0,-2.28,-.4);scene.add(shadow)
  const product=model(category,index,light,dark),pivot=new T.Group()
  product.onReady=error=>{setModelError(!!error);if(!error)paint.current?.()}
  scene.add(pivot);pivot.add(product.root)
  const draw=()=>{
   if(!c.clientWidth||product.loading||product.failed)return
   const w=Math.min(940,Math.ceil(c.clientWidth*Math.max(1.6,devicePixelRatio)))
   if(c.width!==w||c.height!==w)c.width=c.height=w
   if(renderer.domElement.width<w)renderer.setSize(w,w,false)
   renderer.setViewport(0,0,w,w)
   pivot.rotation.y=angle.current*Math.PI/180
   product.animate(progress.current)
   renderer.render(scene,cam)
   ctx.clearRect(0,0,w,w);ctx.drawImage(renderer.domElement,0,renderer.domElement.height-w,w,w,0,0,w,w)
   c.parentElement.dataset.ready='true'
  }
  if(product.loading)delete c.parentElement.dataset.ready
  paint.current=draw
  const ro=new ResizeObserver(draw);ro.observe(c);draw()
  return ()=>{product.cancel();ro.disconnect();paint.current=null;scene.traverse(o=>{if(o.isMesh){if(!o.userData.sharedGeometry){o.geometry.dispose();o.material.map?.dispose()}o.material.dispose()}})}
 },[category,index,light,dark])
 React.useEffect(()=>{
  let frame,start=performance.now(),from=progress.current,to=open?1:0
  if(from===to)return
  const tick=now=>{
   const t=matchMedia('(prefers-reduced-motion:reduce)').matches?1:Math.min(1,Math.max(0,(now-start)/720))
   progress.current=from+(to-from)*t*t*(3-2*t);paint.current?.()
   if(t<1)frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick);return ()=>cancelAnimationFrame(frame)
 },[open])
 return <div className="turnView" {...spin} tabIndex={0} aria-label="Drag to rotate 360 degrees" onClick={tap}>
  <canvas ref={canvas} aria-hidden="true"/>{modelError?fallback:children}
 </div>
}
