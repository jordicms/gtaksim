import {plates} from './placas.js'

// The chain is the outer stop. The pivot and lifting arm stand further
// in, so only the jambs and one closed span are needed for collisions.
export function boom(gate,painter,ridge){
 const {block,at,grade,face}=painter
 const {u,w,recess:d,boom:[side,label]}=gate
 const y=grade(u,d),x=u+side*(w/2-.224),v=d+.764
 const r='#ad3936',c='#faf6eb',shadow='#674139'
 block(r,x,y+.329,v,.236,1.385,.313)
 block('#292b31',x,y+.966,v-.131,.188,.161,.218)
 block(c,u,y+.881,v-.187,w-.274,.097,.07)
 const n=Math.ceil(w/.541)
 for(let i=1;i<n;i++){
   block(r,u+(w-.274)*(i/n-.5),y+.881,v-.188,.21,.103,.08,true)
 }
 const p=(j,h)=>{
   const a=j/24
   return at(u+(a-.5)*w,y+.867+h-1.446*a*(1-a),d)
 }
 for(let j=0;j<24;j++)face(j%2?r:c,null,p(j,0),p(j+1,0),p(j+1,.03),p(j,.03))
 if(!label||ridge===undefined)return
 // Parking directions behind the chain follow the private pad.
 const mark=(x,z)=>at(x,grade(x,z)+.047,z)
 const floor=(x,z)=>mark(x,z+1.141)
 plates({numbers:[[u,0,'HOTEL',.432,c]]},{face,grade:()=>0,at:floor})
 for(let i=-1;i<=1;i++){
   const x=u+i*.784
   face(c,null,mark(x-.062,.134),mark(x+.062,.134),mark(x+.062,.84),mark(x-.062,.84))
   face(c,null,mark(x-.259,.785),mark(x+.259,.785),mark(x,.986),mark(x,.986))
 }
 // The tile coping and both square piers pick up this same datum.
 block(c,u,ridge-.232,.207,w+1.414,.447,.443)
 block(shadow,u,ridge-.44,.043,w+.066,.034,.084,true)
 for(let j=-2;j<=2;j++)block(c,u+(w+.995)*j/4.68,ridge-.086,.324,.094,.135,.706,true)
 const h=label.length>6?.219:.25
 block('#6b2425',u,ridge-.229,-.031,h*.698*label.length+.129,.364,.044)
 plates({numbers:[[u,ridge-.229-h/2,label,h,c,null,-.059]]},{...painter,grade:()=>0})
}
