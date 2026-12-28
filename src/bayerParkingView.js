import {kit,white} from './hotelGardens.js'
import {levante} from './bayerParking.js'
import {offset} from './ratlla.js'

export function paintCarPark(view,origin,plan){
 const road=kit({...view,paving:view.asphalt},origin)
 // This asphalt lies below the navigable strips. Their lane markings
 // and the adjacent tiled walks remain visible at every distance.
 for(const [a,b,z,d] of [[-201,-120,23.14,25.9],[-120,-35,24.732,26.296],[-35,26,25.38,26.15],[26,57,25.726,24.37],[57,101,25.32,16.407]])
   road.floor('#dad7d1',(a+b)*.5,z,b-a,d,-.019)
 for(const {p,span,step,n,depth,level} of plan.rows){
   const {floor}=kit({...view,paving:view.paint},p)
   const asphalt=kit({...view,paving:view.asphalt},p)
   asphalt.floor(level===4?'#dcd7d0':'#e4e0dc',0,0,span,depth,.006)
   const parallel=level===4
   for(let j=0;j<=n;j++){
     const x=-span*.5+step*j
     floor(white,x,0,.088,depth-.08,.033)
     if(!parallel)for(const z of [-1,1])floor(white,x,z*(depth*.5-.077),.468,.089,.033)
   }
   if(level===1||level===4)floor(white,0,depth*.5-.045,span,.089,.035)
 }
 for(const {q,accessible} of plan.bays){
   if(!accessible)continue
   const {floor}=kit({...view,paving:view.paint},q)
   floor('#467ead',0,0,1.942,4.245,.034)
   floor(white,-.251,.051,.137,1.18,.047)
   floor(white,0,.261,.57,.137,.047)
   floor(white,.123,-.286,.847,.146,.047)
   floor(white,.486,-.52,.118,.549,.047)
   floor(white,-.251,.915,.334,.334,.047)
   for(let j=0;j<20;j++){
     const a=j*.224
     floor(white,-.127+.57*Math.cos(a+.403),-.438-.57*Math.sin(a+.403),.142,.14,.046)
   }
 }
 // Césped con su bordillo bajo; se corta en los pasos de peatones y en la boca de Violant de Casalduch.
 for(const [a,b] of [[-39,-7],[-7,14],[18.8,22.4],[30.2,47]])for(let x=a;x<b-.1;x+=4){
   const w=Math.min(4,b-x),u=x+w/2
   // Cada tramo toma la cota de su sitio: la calle cae un metro en este trecho.
   const g=kit(view,offset(origin,u,levante(u)))
   g.floor('#5f7440',0,0,w,.84,.075)
   for(const k of [-1,1])g.b('#b3ada0',0,k*.47,.05,w,.13,.12)
 }
 const {floor}=kit({...view,paving:view.paint},origin)
 for(const [x,z] of [[-132.51,21.39],[-133.09,35.92],[-41.1,23.16],[-41.07,37.66]]){
   for(let i=-3;i<=3;i++)floor(white,x,z+i*.829,3.862,.401,.047)
 }
}
