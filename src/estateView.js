import {ball,box,tube} from './art.js'
import {offset} from './ratlla.js'

const white='#fbfaf4',sand='#e9cfab',blue='#164986',clay='#b56243'
const iron='#46514b',bronze='#7e5440',green='#558343'
const half=Math.PI/2

function screens(v,g){
 const {local,letter,plants}=v
 const rocas=g.number===206
 for(const {origin:q,w,edge} of g.sides){
   const b=(...args)=>local(q,box,...args)
   const n=Math.ceil(w/2.95)
   b(rocas?clay:'#c4b197',0,0,.273,.322,.665,w)
   b(white,0,0,.591,.352,.106,w)
   if(rocas){
     // Open square lattice on top of the red base.
     for(let j=0;j<=5;j++)b(white,0,0,.722+j*.182,.129,.072,w)
     const cols=Math.floor(w/.177)
     for(let i=1;i<cols;i++)b(white,0,(i/cols-.5)*w,1.148,.127,.912,.052)
   }else{
     for(let j=0;j<3;j++)b(bronze,0,0,.864+.266*j,.096,.073,w)
   }
   for(let j=0;j<n;j++){
     const z=((j+.5)/n-.5)*w
     const count=rocas?2:3
     for(let i=0;i<count;i++){
       const t=z+((i+.5)/count-.5)*w/n
       local(q,plants.Seto,rocas?'#648746':(j+i)%2?'#497a3c':'#55824a',rocas?-.741:-.58,t,rocas?1.066:1.312,rocas?1.14:1.359,rocas?1.754:2.289,w/n/count*1.268,.091*i)
     }
     if(!rocas)continue
     const u=(-.5+j/n)*w
     b(white,0,u,.879,.308,1.882,.227)
     b(white,0,u,1.829,.374,.108,.323)
   }
   const pos=-edge*(w/2-2.633)
   const title=rocas?(edge<0?'LAS  ROCAS':'206'):edge<0?'VISTAMAR  I':'VISTAMAR  II'
   const holder=rocas?.202:.279
   b(rocas?white:sand,holder,pos,1.274,.116,1.153,3.8)
   b(bronze,holder+.01,pos,1.843,.16,.101,3.946)
   letter(title,offset(q,holder+.077,pos),1.344,rocas&&edge>0?1.138:3.521,.71,half,rocas?white:sand,rocas?blue:'#853728')
 }
}

export function estateView(v){
 const {plan:{gardens},local,palm,shadow,plants}=v
 for(const g of gardens.courts){
   const {number,walk,door,depth,half:clear}=g
   const rocas=number===206,vista=number===226
   if(g.panels)screens(v,g)
   for(const {origin:q,w} of g.sides){
     const turf=offset(q,-depth*.5-.2,0)
     local(turf,box,rocas?'#839a48':vista?'#739347':'#8fa755',0,0,-.139,depth+.32,.317,w-.05,0,0,-.011)
     local(q,box,sand,-.632,0,.063,.149,.158,w)
   }
   // The stone approach goes between the clipped shrubs, behind the gate.
   local(walk,box,rocas?'#d18b66':'#e0cba9',0,0,-.069,depth+.226,.292,clear*1.97,0,0,-.01)
   for(let i=0;i<depth;i+=.635)local(walk,box,rocas?'#ba7154':'#c3ac94',i-depth/2,0,.079+(depth*.5-i)*.01,.018,.012,clear*1.979)
   for(const k of [-1,1])local(walk,box,white,0,k*clear,.118,depth,.115,.132,0,0,-.01)
   for(const q of g.lamps){
     if(g.panels){
       local(q,box,rocas?white:clay,0,0,1.129,.56,2.278,.538)
       local(q,box,white,0,0,2.282,.66,.129,.607)
     }else local(q,tube,iron,0,0,1.145,.064,2.242,.064)
     local(q,tube,iron,0,0,2.411,.057,.322,.057)
     if(vista)local(q,box,bronze,0,0,2.547,.067,.11,1.11)
     for(const z of vista?[-.507,.507]:[0]){
       local(q,tube,iron,0,z,2.618,.139,.091,.139)
       local(q,ball,white,0,z,2.894,.252,.252,.252)
     }
   }
   for(const [q,h] of g.palms){
     palm(q[0],q[1],h)
     local(q,box,'#927552',0,0,.074,1.324,.168,1.326)
     local(q,shadow,0xffffff,0,0,.178,4.78,1,4.78)
   }
   for(const [i,q] of g.shrubs.entries()){
     const size=rocas?.749:i%3===0?.767:.546
     local(q,tube,'#604532',0,0,.575,.073,1.115,.073)
     local(q,ball,i%2?green:'#6a934c',0,0,1.166,size,size*.891,size)
     local(q,plants.Seto,'#699039',0,0,.219,.924,.424,.936,.41)
     local(q,shadow,0xffffff,0,0,.174,1.96,1,2.11)
   }
   if(!g.panels)continue
   for(const k of [-1,1]){
     const at=offset(door,-.804,k*(clear-.47))
     local(at,box,iron,0,0,1.011,.088,1.918,.102)
     for(const y of [.288,1.86])local(at,box,iron,-.59,0,y,1.261,.069,.083)
     for(let i=0;i<9;i++)local(at,box,iron,-i*.143,0,1.061,.044,1.55,.046)
   }
 }
}
