import React from 'react'
export function useSpin(onTurn){
 const state=React.useRef({angle:0,down:false,moved:false})
 const s=state.current
 function turn(el,deg){
  s.angle=deg
  el.style.setProperty('--spin',deg+'deg')
  el.dataset.angle=String(Math.round((deg%360+360)%360)%360)
  onTurn?.(deg)
 }
 return {
  resetSpin:el=>turn(el,0),
  onPointerDown(e){
   if(e.button!==0)return
   s.down=true;s.start=e.clientX;s.base=s.angle;s.moved=false
  },
  onPointerMove(e){
   if(!s.down)return
   const dx=e.clientX-s.start,el=e.currentTarget
   if(!s.moved&&Math.abs(dx)<5)return
   if(!s.moved){el.setPointerCapture(e.pointerId);s.moved=true;el.dataset.turning='true'}
   turn(el,s.base+dx*360/Math.max(120,el.clientWidth*.82))
  },
  onPointerUp(e){if(s.down&&s.moved)turn(e.currentTarget,s.base+(e.clientX-s.start)*360/Math.max(120,e.currentTarget.clientWidth*.82));s.down=false;delete e.currentTarget.dataset.turning},
  onPointerCancel(e){s.down=false;delete e.currentTarget.dataset.turning},
  onPointerLeave(){if(!s.moved)s.down=false},
  onLostPointerCapture(e){s.down=false;delete e.currentTarget.dataset.turning},
  onClickCapture(e){if(s.moved&&e.detail){e.preventDefault();e.stopPropagation();s.moved=false}},
  onKeyDown(e){
   if(!['ArrowRight','ArrowLeft','Home'].includes(e.key))return
   e.preventDefault();e.stopPropagation()
   turn(e.currentTarget,e.key==='Home'?0:s.angle+(e.key==='ArrowRight'?30:-30))
  }
 }
}

