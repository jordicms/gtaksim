import {gardenTile} from '../parcelasA/jardin.js'

// Low and high shoulders in the same piece of stone. Only the free edge
// has a cap. Fill the space above each notch with the existing points strip.
// The back, the front and the edge share the same two surveyed heights.
export function steppedStone({profile,wall:[high,depth,paint,finish],length},{grade,face,at},sheet){
 const {points,iron,top}=profile
 const unit=length/Math.round(length/1.26),course=(high+.167)/2
 for(let j=1;j<points.length;j++){
   const [l,h]=points[j-1],[r,k]=points[j],a=grade(l),b=grade(r)
   const f=(t,d,y)=>(t?at(r,b+y,d):at(l,a+y,d))
   const slope=(d,u,v,material,tint)=>face(tint,material,f(0,d,u),f(1,d,u),f(1,d,k+v),f(0,d,h+v))
   // Stagger the two courses. A shoulder clips only the upper one.
   for(const [z,shift]of [[-.167,.391],[course-.167,0]]){
    for(let index=Math.floor(l/unit+shift);(index-shift)*unit<r-.00001;index++){
     const origin=index-shift
     const x=Math.max(origin*unit,l),w=Math.min((origin+1)*unit,r)
     if(w-x<.00001)continue
     const limit=u=>h+(k-h)*(u-l)/(r-l)
     const p=(u,v)=>at(u,a+(b-a)*(u-l)/(r-l)+v,0)
     const t=u=>Math.min(z+course,limit(u))
     gardenTile(sheet,finish,p(x,z),p(w,z),p(w,t(w)),p(x,t(x)),paint,
       [x/unit-origin,w/unit-origin,(t(x)-z)/course,(t(w)-z)/course])
    }
   }
   slope(depth,-.43,0,null,'#d7c3ad')
   const coping=(d,dy)=>[f(0,d,h+dy),f(1,d,k+dy)]
   face('#fff0d9',null,...coping(-.019,.05),...coping(depth+.021,.05).reverse())
   face('#a5896e',null,...coping(-.019,-.02),...coping(-.019,.05).reverse())
   const t=depth*.43
   face(iron,'puntas',f(0,t,h+.044),f(1,t,k+.044),f(1,t,top),f(0,t,top))
   if(j===1)face(paint,finish,f(0,depth,-.43),f(0,0,-.43),f(0,0,high),f(0,depth,high))
   if(j===points.length-1)face(paint,finish,f(1,0,-.43),f(1,depth,-.43),f(1,depth,high),f(1,0,high))
 }
}

// The low strip of six linked rings is sampled from the top of 'aros'.
// A whole row of circles fits on two triangles per repeat, also in Eco.
export function rings({u,w,h,recess:d,rings:[tone,rows]},{grade,plane}){
 const y=grade(u,d),l=u-w/2,r=u+w/2
 for(const [lo,hi,amount,n]of rows)for(let i=0;i<amount;i++){
   const base=y+lo+(hi-lo)*i/amount
   plane(tone,'anillasB4',l+.036,r-.036,base,Math.min(y+h,base+(hi-lo)/amount),d-.009,0,n)
 }
}
