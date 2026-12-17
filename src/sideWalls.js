import {patioTrim,patioBand,patioTile} from './patioTrim.js'

export function sideTile(front,j,floor){
 const {seed,module:{timber,balcony,trim,blocked,wing,bays,patio}}=front
 if(front.module.starts&&floor<front.module.starts[j]||!floor&&(blocked&(1<<j)))return -1
 if(patio)return patioTile(front,j,floor)
 const open=((seed>>>8)+j*3+floor*2)%5<2?1:0
 if(wing===1){
   const full=(seed>>>5)%4===0||j===((seed>>>7)%bays)
   return (full?timber?36:42:timber?32:34)+open
 }
 if(floor&&balcony)return (timber?36:42)+open
 if(timber)return 32+open
 return (trim===1?30:trim===2?34:22)+open
}


// A nonzero start moves the zero of the window shader up to the
// first exposed storey. Neighbours of equal height share one quad.
export function raisedWindows(surface,face,a,b,foot,top,paint,outside){
 const {side,levels,bottom,module:{starts,bays}}=face
 const level=(top-bottom)/levels
 const cut=j=>starts[side>0?j:bays-j-1]
 const pt=(j,y)=>[a[0]+(b[0]-a[0])*j/bays,y,a[1]+(b[1]-a[1])*j/bays]
 for(let i=0;i<bays;){
   const start=cut(i)
   let j=i+1
   while(j<bays&&cut(j)===start)j++
   outside(surface,pt(i,foot),pt(j,foot),pt(j,top),pt(i,top),paint,j-i,
     (top-foot)/level,(foot-bottom)/level-start,i)
   i=j
 }
}

const cream='#f7edda',reveal='#b9a38d'
const frames=['#724d39','#44545a','#eeeadc','#64796b']
const shades=['#c8a576','#5f8874','#a48069','#829aa5']

// A projecting slab and an opaque parapet share the existing roof
// buffer. They survive removal of the small details and still cast a
// silhouette at the next level. Zero UVs keep windows off their faces.
export function gardenBands(surface,face,a,b,far){
 const {bottom,lintel,levels,side,module:{balcony,timber}}=face
 if(!balcony&&face.module.loggia==null)return
 const dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz)
 const pt=(x,y,v)=>{
   const u=side>0?x/w:1-x/w
   return [a[0]+u*dx-side*dz*v/w,y,a[1]+u*dz+side*dx*v/w]
 }
 const quad=(c,p,q,r,s)=>surface.quad(p,q,r,s,c,0,0)
 if(face.module.loggia!=null)return patioBand(quad,pt,face,w,far)
 const level=(lintel-bottom)/levels,u=.292,v=w-u,d=.741
 const tint=timber?'#d3bd9e':'#f8efd9'
 for(let k=1;k<levels;k++){
   const y=bottom+k*level,low=y-.138,top=y+(timber?.44:.722)
   quad(tint,pt(u,low,d),pt(v,low,d),pt(v,top,d),pt(u,top,d))
   for(const x of [u,v])quad(tint,pt(x,low,0),pt(x,low,d),pt(x,top,d),pt(x,top,0))
   if(far)continue
   quad(cream,pt(u,y,d),pt(v,y,d),pt(v,y,0),pt(u,y,0))
   quad(reveal,pt(u,low,0),pt(v,low,0),pt(v,low,d),pt(u,low,d))
 }
}

// A covered patio keeps full-height sliding shutters and the same
// tile rhythm on a whole row. A short return gets flush shutters.
function porchTrim(slab,front,w,h){
 const {seed,module:{timber,trim,bays}}=front
 const reach=Math.min(front.reach,.672)
 const roof=timber||trim===2?'#b76443':'#e5d7ba'
 slab(cream,0,h-.238,reach*.48,w-.054,.241,reach)
 slab(roof,0,h-.071,reach*.5,w-.069,.126,reach+.046,.126)
 for(let j=0;j<bays;j++){
   const tile=sideTile(front,j,0)
   if(tile===32||tile===33||tile===34||tile===35)slab(cream,w*((j+.5)/bays-.5),h*.284,.07,w/bays*.611,.085,.136)
 }
 if(reach<.35)return
 for(const sign of [-1,1])slab(cream,sign*(w*.5-.186),h*.462,reach-.148,.182,h-.202,.203)
 if(w<3.31||(seed>>>7)%3!==1)return
 const x=(seed%2?1:-1)*w*(.5-.5/bays),fabric=shades[trim],width=w/bays*.895
 slab(fabric,x,h-.578,.365,width,.077,.798,.532)
 slab(fabric,x,h-.818,.699,width,.152,.057)
}

// Downstairs windows blocked by a garage have neither a sill nor a
// shutter. The first sill above it is higher than a single-storey roof.
export function sideTrim(slab,front,w,h){
 const {seed,levels,module:{bays,trim,timber,balcony}}=front,bay=w/bays,level=h/levels
 if(front.module.patio)return patioTrim(slab,front,w,h)
 if(front.module.wing&&levels===1)return porchTrim(slab,front,w,h)
 const iron=timber?frames[0]:frames[trim]
 const depth=Math.min(front.reach,.204)
 slab(cream,0,h-.106,depth*.5,w-.172,.134,depth)
 for(let k=0;k<levels;k++){
   const y=k*level
   if(!balcony||!k){
     for(let j=0;j<bays;j++){
       const tile=sideTile(front,j,k)
       if(tile<0)continue
       const x=bay*(j+.5)-w*.5
       const wide=tile===30||tile===31
       slab(cream,x,y+level*(wide?.335:.286),.072,bay*(wide?.817:.602),.081,.148)
     }
     continue
   }
   const z=.744
   for(const end of [-1,1])slab(iron,end*(w/2-.292),y+1.01,z*.5,.039,.046,z)
   slab(iron,0,y+1.01,z,w-.556,.048,.045)
   if(timber)slab(iron,0,y+.713,z,w-.556,.076,.044)
   const count=timber?bays*2:bays+1
   for(let j=0;j<=count;j++)slab(iron,(w-.584)*(j/count-.5),y+(timber?.724:.862),z,.037,timber?.602:.343,.047)
   if(((seed>>>5)+k)%3===1){
     const x=bay*((seed%2?bays-1:0)+.5)-w*.5
     slab('#b76a48',x,y+1.022,z+.027,.86,.206,.191)
     slab('#658344',x,y+1.154,z+.036,.896,.147,.194)
     slab(seed%2?'#c96371':'#db9377',x+.066,y+1.237,z+.056,.419,.068,.142)
   }
   if((seed+k*2)%5===0){
     const x=bay*((seed>>>5)%bays+.5)-w*.5
     slab(shades[trim],x,y+level*.816,.392,bay*.831,.073,.81,.298)
     slab(cream,x,y+level*.816-.177,.777,bay*.832,.128,.043)
   }
 }
}
