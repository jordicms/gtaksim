// The survey is indexed by the original cadastral polygons. Never apply
// entries to a reordered import, a replacement shop volume or scenery.
export function planSignature(buildings){
 let key=2166136261
 function add(n){key=Math.imul(key^Math.round(n*100),16777619)}
 for(const {p,h,holes=[]} of buildings){
   add(h);add(p.length);add(holes.length)
   for(const ring of [p,...holes])for(const [x,z] of ring){add(x);add(z)}
 }
 return (key>>>0).toString(16)
}
export const roofPalette=[
 null,'#f3efdf','#e3ded2','#c9c4ba','#b1aca4','#aaa9a7','#d6d3d5','#e7d2b9',
 '#e8b99a','#d7a387','#c5856d','#bf7860','#ac624e','#c36a49','#aa5036','#e09d6e',
 '#d29669','#9f725c','#cdb799','#b5987e','#958d88','#819099','#a48b83','#b8a19a'
]
export const roofSheet=2048,sampleStep=.88,padding=2

export function roofAxis(p){
 let x=1,z=0,best=0
 for(let i=0;i<p.length;i++){
   const a=p[i],b=p[(i+1)%p.length]
   const dx=b[0]-a[0],dz=b[1]-a[1],d=dx*dx+dz*dz
   if(d<=best)continue
   const scale=(dx<0||!dx&&dz<0?-1:1)/Math.sqrt(d)
   x=dx*scale;z=dz*scale;best=d
 }
 return [x,z]
}
export function roofFrame(p){
 const [x,z]=roofAxis(p)
 let left=Infinity,top=Infinity,right=-Infinity,bottom=-Infinity
 for(const [a,b] of p){
   const u=a*x+b*z,v=b*x-a*z
   left=Math.min(left,u);right=Math.max(right,u)
   top=Math.min(top,v);bottom=Math.max(bottom,v)
 }
 return {x,z,left,top,w:right-left,d:bottom-top}
}
export const worldPoint=({x,z,left,top},u,v)=>[(left+u)*x-(top+v)*z,(left+u)*z+(top+v)*x]
export const floorPoint=({x,z,left,top},a,b)=>[a*x+b*z-left,b*x-a*z-top]
export function roofRecord(colour,x=0,y=0,hip=false,stair=0){
 return colour+x*32+y*65536+(hip?134217728:0)+stair*268435456
}
export function installSurvey(buildings,data){
 if(buildings.length!==data.rows.length||planSignature(buildings)!==data.signature)return false
 for(let i=0;i<buildings.length;i++)if(data.rows[i])buildings[i].roofRecord=data.rows[i]
 return true
}
