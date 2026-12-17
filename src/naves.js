import {offset,footprint} from './ratlla.js'

// Axes along the street, then towards the gates or the channel.
// The service buildings are set back a further sixteen metres.
export const desert=[-1388.7,391.8,Math.atan2(82.8,79.5)]
export const peral=[-1381.8,448.9,Math.atan2(18.3,163.9)]
export const streetSide=(p,x,z,a=0)=>{
 const q=offset(p,x,z)
 q[2]+=a
 return q
}
export const quay=[12.4,16.58,20.76,24.94,29.12,33.3,37.48,41.66,45.84,50.02,54.2,58.38]
export const diagonal=x=>streetSide(peral,x,4.81,-.842)
export const loading=[[80.6,6.42],[110.2,6.42],[130.4,6.42],[147.8,6.42]]
export const cierva=[[-1231.5,286.5],[-1230.8,332.7],[-1227,381.2],[-1217.9,430.6]]
export const sections=cierva.slice(1).map(([x,z],i)=>{
 const [u,v]=cierva[i]
 return {p:[u,v,Math.atan2(v-z,x-u)],length:Math.hypot(x-u,z-v)}
})
export const roofs=[
 // centre along the frontage, depth into the yard, span, run, height
 [54.98,14.16,8.94,14.84,4.33],
 [99.68,15.92,5.63,9.96,3.54],
 [115.53,16.19,5.66,10.03,3.86]
]
export const yardGates=[
 ['classic',19.12,34.41],['classic',41.58,49.94],
 ['depot',50.19,59.45],['depot',66.45,72.05],['depot',73.73,75.09],
 ['blue',75.38,78.62],['blue',85.21,96.02],
 ['wood',96.27,102.74],['wood',109.66,115.34],['wood',117.01,119.03],
 ['blue',119.26,140.39],['blue',144.68,154.84],['blue',162.1,165.17]
]
export const gateLine=x=>5.84+x*.0031
export const yardWalks={
 'morales-air-cooled':[38.17,6.72],'almacen-municipal':[65.84,11.44],
 reformamos:[106.87,8.81],fobesa:[142.18,9.87]
}

export function navesPlan(map,obstacles,parked){
 if(!map.roads?.some(r=>r.id===586081323))return
 const items=[]
 const put=(type,p,w,d,j=0)=>{
   const obj={p:footprint(p,w,d),naves:type}
   if(type==='car')obj.parked=true
   else items.push({type,p,w,d,j})
   obstacles.push(obj)
 }
 function car(p,seed){
   parked.push({p:p.slice(0,2),a:-Math.PI/2-p[2],seed,v:0,parked:true,naves:true})
   put('car',p,4.29,1.88)
 }
 const yard=(type,x,z,w,d,a=0,j=0)=>put(type,streetSide(desert,x,z,a),w,d,j)
 for(const [kind,x0,x1] of yardGates)
   yard(kind,(x0+x1)/2,gateLine((x0+x1)/2),x1-x0,.249,-.0031)
 for(const x of [19,50.06,75.24,96.14,119.14])
   yard('partition',x,13.89,14.97,.196,-Math.PI/2)
 for(const [i,[x,z,w,d]] of roofs.entries()){
   for(const s of [-1,1])for(const a of [-1,0,1])
     yard('post',x+s*(w/2-.157),z+a*(d/2-.21),.142,.142,0,i)
 }
 for(const x of [34.78,41.22])yard('stripe',x,gateLine(x),.534,.55)
 for(const x of [103.03,109.38])yard('pillar',x,gateLine(x),.327,.36)
 // The fold-up gate has two leaves facing into the plot.
 for(const x of [103.11,109.28])yard('leaf',x,7.978,3.016,.134,-Math.PI/2,x<105?0:1)
 for(const [x,z] of [[21.75,14.73],[26.24,15.98],[46.37,14.44],[82.19,15.19],[88.64,16.11]])
   yard('van',x,z,5.44,2.127,-Math.PI/2,x<24?1:x>80?2:0)
 yard('lorry',30.82,13.21,6.53,2.31,-Math.PI/2)
 yard('lorry',54.35,12.27,6.53,2.31,-Math.PI/2,1)
 yard('skip',69.06,12.31,4.32,2.04,-Math.PI/2)
 yard('skip',72.23,17.42,4.32,2.04,-Math.PI/2,1)
 for(let j=0;j<3;j++)yard('cone',67.31+j*.654,9.34,.33,.33)
 for(let j=0;j<4;j++)yard('stock',j%2?115.47:99.52,j<2?13.63:18.22,4.17,3.04,0,j)
 for(const [x,z,type] of [
   [16.82,4.21,'pine'],[24.64,4.61,'plane'],[48.12,4.38,'pine'],[52.67,4.74,'plane'],
   [70.34,4.62,'plane'],[94.22,4.51,'pine'],[117.82,4.77,'pine'],[154.06,4.94,'plane'],
   [124.65,19.24,'palm'],[132.94,19.49,'palm'],[149.99,19.58,'palm'],[162.84,19.36,'palm']
 ])yard(type,x,z,.431,.436,0,Math.floor(x))
 for(const x of [29.46,57.04,83.96,112.33,136.75,164.31])yard('lamp',x,4.289,.196,.196,Math.PI)
 yard('bin',71.39,4.75,.492,.462)
 // Each playable vehicle can leave its yard in a straight line.
 for(const [x,z,seed] of [[39.31,17.79,.16],[80.04,10.91,.37],[157.03,16.86,.24],[160.16,16.86,.52]])
   car(streetSide(desert,x,z,-Math.PI/2),seed)

 // Isaac Peral. Turn the front axles towards the road from the row
 // along the low wall. Leave a gap between the two catering vans.
 for(let j=0;j<quay.length;j++){
   const p=diagonal(quay[j])
   if(j===8||j===10)put('van',streetSide(peral,quay[j],5.035,-.842),4.97,2.057,3)
   else if(j!==1&&j!==6&&j!==9)car(p,[.06,0,.26,.49,.79,.43,0,.56,0,0,0,.34][j])
 }
 for(const [i,[x]] of loading.entries())if(i!==2)
   car(streetSide(peral,x,3.625),[.11,.69,0,.47][i])
 for(let i=0;i<42;i++)put('rail',streetSide(peral,6.95+i*3.71,7.825),3.707,.31)
 for(const x of [20.41,41.08,66.84,93.71,109.5,151.66])
   put('lamp',streetSide(peral,x,-6.564),.21,.211)
 for(let i=0;i<11;i++)put('poplar',streetSide(peral,12.84+i*12.69,9.47+(i%3)*1.346),.32,.32,i)

 for(const [i,x] of [[0,17.92],[0,35.87],[1,17.66],[1,39.17],[2,3.79],[2,24.42],[2,41.12]])
   put('lamp',streetSide(sections[i].p,x,4.256,Math.PI),.19,.19)
 for(const [i,x,seed] of [[0,21.32,.64],[0,31.43,.18],[1,6.83,.12],[1,31.72,.47],[2,26.83,.76],[2,37.65,.05]])
   car(streetSide(sections[i].p,x,-4.78),seed)
 // Beyond the parallel bays a low pale wall separates the pavement
 // and the line of olive trees from the through carriageway.
 for(const [i,{p,length}] of sections.entries()){
   const start=i?1.31:2.06,run=length-start-(i===2?3.84:1.31)
   const n=Math.ceil(run/3.18)
   for(let j=0;j<n;j++)
     put('verge',streetSide(p,start+run*(j+.5)/n,-9.484),run/n-.012,.258)
   for(let x=start+2.18;x<length-3.78;x+=6.742)
     put('olive',streetSide(p,x,-11.241),.357,.358,i*5+Math.floor(x))
 }
 put('palm',[-1237.73,281.84,0],.48,.48,10)
 put('olive',[-1235.93,283.31,0],.57,.57)
 put('mast',[-1236.42,280.85,0],.317,.31)
 // Mask the original generic patio walls only in the rebuilt plots.
 function reserved(x,z){
   if(x< -1392||x> -1208||z<260||z>465)return false
   const c=Math.cos(desert[2]),s=Math.sin(desert[2])
   const u=(x-desert[0])*c-(z-desert[1])*s,d=(x-desert[0])*s+(z-desert[1])*c
   return u>3&&u<170&&d>2.87&&d<23.2||x>=-1242&&x<=-1212&&z>=279&&z<=433||
     x>=-1381&&x< -1218&&z>423-(x+1218)*.111&&z<448-(x+1218)*.111
 }
 return {items,reserved}
}
