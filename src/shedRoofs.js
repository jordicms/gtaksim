// Each row is an estimated span in metres. The runs over the offices
// taper towards the interior corner, leaving the glass stairwell open.
const north=[-1388.7,391.8,Math.atan2(82.8,79.5)]
const row=(u,v,n,m)=>Array.from({length:m},(_,i)=>[u,v+i*2.236,n])
const arrays={
 'fo-west':[north,[[119.42,23.59,5],[117.56,25.79,5],[115.7,27.92,4],[116.5,30.15,2]]],
 'fo-east':[north,[
   [128.36,23.86,7],[147.46,23.86,13],[128.94,26.41,27],[131.65,28.76,23],[134.39,31.11,18],
   [137.27,33.46,14],[140.11,35.81,10],[143.07,38.16,5],[146.25,40.51,2]
 ]],
 polar:[[-1354.9,437.2,.111],row(1.37,-27.42,8,7)],
 coop:[[-1278.4,428.8,.111],[...row(2.11,-17.72,16,6),...row(28.55,-17.72,16,6)]],
 garage:[[-1354.9,437.2,.111],row(-16.64,-23.25,11,6)]
}
export function serviceRoof(surface,kind,top,far){
 const sheet=(base,u,v,l,w,y,fall,color)=>{
   const [x,z,a]=base,co=Math.cos(a),si=Math.sin(a)
   const pt=(t,s)=>[x+co*t+si*s,top+y-(s-v)*fall,z-si*t+co*s]
   const left=pt(u,v-w/2),right=pt(u+l,v-w/2)
   surface.tri(left,pt(u,v+w/2),right,color)
   surface.tri(right,pt(u,v+w/2),pt(u+l,v+w/2),color)
 }
 if(kind==='red'){
   const base=[-1230.6,403.2,.111]
   for(let j=0;j<7;j++)sheet(base,-28.3+4.19*j,-10.26,.773,19.86,.073,0,'#e1d3be')
   return
 }
 const [base,runs]=arrays[kind]
 for(const [x,z,n] of runs){
   const width=n*1.155
   if(far){
     sheet(base,x,z,width,1.77,.239,.099,'#3a526a')
     continue
   }
   sheet(base,x,z,width,1.829,.206,.11,'#b7bfc3')
   for(let k=0;k<n;k++){
     const u=x+.027+k*1.155
     sheet(base,u,z,1.103,1.718,.23,.11,k%3?'#344b63':'#39516a')
   }
   sheet(base,x,z,width,.021,.242,.11,'#8e9ba8')
 }
}
