import {stick,pedals,fromSticks} from './motion.js'
import {dist,move} from './geo.js'
import {atPlane} from './flight.js'
import {planeStand} from './airfield.js'
import {bikeThumb} from './bikeControls.js'

// Return the projected bounds of each nearby target. Coordinates are CSS
// pixels, independent of the canvas resolution and the adaptive Eco scale.
export function pickAction(s,x,y,project){
 if(!s.foot||s.underpass||s.dialog||s.flight||s.tour||s.race||s.photos.active())return
 let best,score=Infinity
 function hit(points,low,high,pad,action){
   let l=Infinity,r=-Infinity,t=Infinity,b=-Infinity
   for(const p of points)for(const h of [low,high]){
     const q=project(p,h)
     if(!q)continue
     l=Math.min(l,q[0]);r=Math.max(r,q[0])
     t=Math.min(t,q[1]);b=Math.max(b,q[1])
   }
   if(x<l-pad||x>r+pad||y<t-pad||y>b+pad)return
   const gap=Math.hypot((x-(l+r)*.5)/(r-l+pad),(y-(t+b)*.5)/(b-t+pad))
   if(gap<score){score=gap;best=action}
 }
 const spot=s.culture.nearby()
 if(spot)hit([spot[2]],.14,spot[0]==='enter'?3.3:2.24,52,{key:'KeyQ'})
 if(s.room)return best
 if(atPlane(s))hit([planeStand],0,3.8,96,{key:'KeyE'})
 if(best)return best
 for(const list of [s.people,s.extras])for(const w of list){
   if(dist(w.p,s.foot)>5||!s.canHear(w))continue
   hit([w.p],.04,1.88,27,{person:w})
 }
 for(const {model,p,a,target} of s.rides()){
   const [length,width]=model.size
   const points=[p]
   for(const f of [-1,1])for(const side of [-1,1])points.push(move(p,a,f*length,side*width))
   hit(points,.14,model.roof,16,{key:'KeyE',target})
 }
 return best
}

// A successful tap consumes the second tap. In particular, boarding with
// a double tap cannot turn into an immediate exit on the next pointerup.
export function tapSequence(){
 let last
 return {
   clear(){last=null},
   tap(x,y,time,hit,near){
     const twice=last&&time-last.time<=365&&time>=last.time&&Math.hypot(last.x-x,last.y-y)<=38
     if(twice){
       const consumed=last.consumed
       last=null
       if(!consumed)return near()
       return
     }
     const action=hit()
     last={x,y,time,consumed:!!action}
     return action
   }
 }
}

export function touchControls(get,{active,context,look,action,depart,cycling=()=>false,entrada}){
 const pointers=new Map(),buttons={},sticks={},taps=tapSequence()
 const thumb=bikeThumb(get('thumb'))
 let drag,press
 function hold(el,fn,release){
   let owner=null
   el.onpointerdown=e=>{
     if(!active()||owner!=null||e.button!==0)return
     e.preventDefault()
     owner=e.pointerId
     el.setPointerCapture(owner);pointers.set(owner,el)
     el.classList.add('on')
     fn(e,true)
   }
   el.onpointermove=e=>{if(e.pointerId===owner)fn(e,false)}
   function end(e){
     if(owner==null||e.pointerId!==owner)return
     pointers.delete(owner);owner=null;el.classList.remove('on')
     release(e)
   }
   el.onpointerup=el.onlostpointercapture=el.onpointercancel=end
   return end
 }
 const ends=new Map()
 for(const name of ['move','look']){
   const el=get(name+'Stick'),thumb=el.querySelector('.knob')
   let cx,cy,r,ox,oy
   const finish=hold(el,(e,start)=>{
     if(start){
       // The pad is centred under the thumb, so the first contact never
       // moves the player. Touches beyond the ring keep an outward tilt.
       const rect=el.getBoundingClientRect(),half=rect.width/2
       r=Math.min(64,Math.max(40,rect.width*.46))
       ox=e.clientX-rect.x-half;oy=e.clientY-rect.y-half
       const far=Math.hypot(ox,oy),limit=half*.55
       if(far>limit){ox*=limit/far;oy*=limit/far}
       cx=rect.x+half+ox;cy=rect.y+half+oy
     }
     const dx=e.clientX-cx,dy=cy-e.clientY
     const scale=Math.max(1,Math.hypot(dx,dy)/r)
     const axis=stick(dx/r,dy/r)
     sticks[name]=axis
     if(name==='move'){
       sticks.wheel=pedals(dx/r,dy/r)
       if(axis.value||sticks.wheel.value)entrada?.(e.timeStamp)
       if(axis.y>.43)depart()
     }
     thumb.style.transform='translate('+(ox+dx/scale)+'px,'+(oy-dy/scale)+'px)'
   },()=>{
     thumb.style.transform=''
     sticks[name]=null
     if(name==='move')sticks.wheel=null
   })
   ends.set(el,finish)
 }
 for(const el of get('touch').querySelectorAll('[data-key]')){
   const key=el.dataset.key
   ends.set(el,hold(el,e=>{buttons[key]=true;entrada?.(e.timeStamp)},()=>delete buttons[key]))
 }
 for(const canvas of [get('view'),get('aerial')]){
   canvas.onpointerdown=e=>{
     if(!active()||e.button!==0)return
     // En bici el primer dedo conduce y el segundo mira.
     if(cycling()&&e.pointerType!=='mouse'&&thumb.id==null){
       canvas.setPointerCapture(e.pointerId);thumb.start(e);entrada?.(e.timeStamp)
       press={x:e.clientX,y:e.clientY,time:e.timeStamp,moved:false}
       return
     }
     if(drag){drag.moved=true;taps.clear();return}
     canvas.setPointerCapture(e.pointerId)
     drag={id:e.pointerId,x:e.clientX,y:e.clientY,time:e.timeStamp,moved:false}
   }
   canvas.onpointermove=e=>{
     if(thumb.id===e.pointerId){
       entrada?.(e.timeStamp)
       if(Math.hypot(e.clientX-press.x,e.clientY-press.y)>9)press.moved=true
       return thumb.move(e)
     }
     if(!drag||drag.id!==e.pointerId)return
     const dx=e.clientX-drag.x,dy=e.clientY-drag.y
     if(!drag.moved&&Math.hypot(dx,dy)<(e.pointerType==='mouse'?3:9))return
     drag.moved=true;drag.x=e.clientX;drag.y=e.clientY;taps.clear()
     if(active())look(-dx*.008,dy*.016)
   }
   canvas.onpointerup=e=>{
     const driving=thumb.id===e.pointerId
     if(!driving&&(!drag||drag.id!==e.pointerId))return
     const start=driving?press:drag
     if(driving)thumb.end()
     else drag=null
     if(!active()||start.moved||e.timeStamp-start.time>395||
        Math.hypot(e.clientX-start.x,e.clientY-start.y)>10)return
     const x=e.clientX,y=e.clientY
     const hit=taps.tap(x,y,e.timeStamp,()=>context(x,y),()=>context())
     if(hit)action(hit)
   }
   canvas.onlostpointercapture=canvas.onpointercancel=e=>{
     if(thumb.id===e.pointerId)thumb.end()
     if(drag?.id===e.pointerId){drag=null;taps.clear()}
   }
   canvas.oncontextmenu=e=>e.preventDefault()
 }
 function clear(keepTap=false){
   drag=null;thumb.end()
   if(!keepTap)taps.clear()
   for(const [id,el] of pointers){
     ends.get(el)({pointerId:id})
     if(el.hasPointerCapture(id))el.releasePointerCapture(id)
   }
 }
 return {
   get looking(){return !!(drag||sticks.look?.value)},
   // Sideways tilt of the walking stick, used to bring the camera round.
   get turn(){return sticks.move?.x||0},
   clear,
   input(keys,onFoot){
     if(cycling())return {...keys,...buttons,...thumb.input()}
     if(!pointers.size)return keys
     return fromSticks({...keys,...buttons},sticks.move,sticks.look,onFoot,sticks.wheel)
   }
 }
}
