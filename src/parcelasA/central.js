// Chornet / Querol / Peris i Segarra. The BU is split into two pieces
// with one storey each. Both belong to the same tall machine hall.
// The window band, sill and coping use a common roof datum, so that a
// change in street level does not turn the strip into a staircase.
const cream='#ffffea',concrete='#c0aa7d',rail='#777b7a',dark='#343436'
export function hall({panel,slab,repeat,quad},a,f,low,far){
 const {point,height:y,length:w,at,bottom}=a
 const {ribs=[],main,canopy,mast}=f.hall
 const lower=y-3.74,upper=y-2.37
 panel(cream,0,low,0,w,y-low)
 if(!far){
   repeat(cream,0,-.8,.019,w,lower+.8,'ladrillo',1.65)
   repeat(cream,0,upper,.019,w,y-upper,'ladrillo',1.65)
   panel('#cdb797',0,-.63,.023,w,.544)
 }
 panel('#48433c',0,main?-1:lower,.023,w,main?upper+1:upper-lower)
 if(!far){
   repeat(dark,0,main?-.385:lower,.053,w,main?upper+.385:upper-lower,'barras',1.43)
   if(!main)slab(cream,0,lower-.131,w+.015,.153,.135)
   for(const t of ribs)slab(concrete,at(t),-.653,.309,y+.639,.152,-.071)
   const guard=Math.ceil(w/2.7)
   for(let j=0;j<guard;j++)slab(rail,at((j+.5)/guard),y,.038,.754,.042,-.018)
 }
 slab(cream,0,upper,w+.036,.157,canopy?1.171:.146)
 slab(cream,0,y-.131,w+.016,.135,.119,-.128)
 for(const h of [.73,.26])panel(rail,0,y+h,.01,w,.047)
 if(!main&&f.ground?.length){
   const [[t,width]]=f.ground
   panel(dark,at(t),f.floors[0]-bottom,.076,width,2.185)
   slab('#9a998f',at(t)+.323,1.076,.13,.041,.134)
 }
 if(mast)antenna(quad,bottom+y,far)
}

// Only the silhouette is modelled. No equipment layout is inferred.
function antenna(quad,roof,far){
 const x=-842.43,z=-28.43,rust='#985d51',white='#e1ddce'
 const H=13.93
 const at=(u,h,v)=>[x+u,roof+h,z+v]
 const nth=(j,y,r=.747-y*.019)=>at(r*Math.sin(j*Math.PI/2),y,r*Math.cos(j*Math.PI/2))
 const pole=(a,b,c,w,side=false)=>{
   const p=(a,d)=>[a[0]+(side?0:d),a[1],a[2]+(side?d:0)]
   quad(c,p(a,-w),p(a,w),p(b,w),p(b,-w))
 }
 for(let j=0;j<4;j++){
   const k=j+1,r=j%2===1
   const post=(a,b,c,w)=>{
     pole(a,b,c,w);pole(a,b,c,w,true)
   }
   post(nth(j,0),nth(j,H),j%2?rust:rail,.071)
   for(let m=0;m<10;m++){
     const y=m*H/10,t=y+H/10
     const tri=(a,b,w)=>{pole(a,b,m%3?rust:rail,w,r);if(!far)pole(a,b,rail,w,!r)}
     tri(nth(j,y),nth(k,t),.042)
     if(!far)tri(nth(k,y),nth(j,t),.026)
     if(m%2===0)quad(rail,nth(j,y),nth(k,y),nth(k,y+.071),nth(j,y+.071))
   }
   for(const h of [8.681,11.629]){
     const p=(n,y)=>nth(j+n,y,.886)
     quad(white,p(-.092,h-1),p(.092,h-1),p(.092,h+.659),p(-.092,h+.659))
     quad('#b9aea0',p(.092,h-1),nth(j+.086,h-1,.71),nth(j+.086,h+.659,.71),p(.092,h+.659))
   }
   post(nth(j,H-.45,.2),nth(j,H-.45,1.385),rail,.043)
   post(nth(j,H-.66,1.364),nth(j,H+1.314,1.364),rail,.019)
   if(!far)post(nth(j,8.483),nth(j,0,7.901),rail,.012)
 }
}
