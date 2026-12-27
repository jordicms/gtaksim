import {buildingIndex} from './geo.js'
import {diners} from './diners.js'
import {footprint,offset} from './ratlla.js'

// A local frame follows each public face. Positive Z points out of the
// building, towards its approach. Angles are in the renderer convention.
export const sites={
 barraques:[-405.1,1567.95,4.4666729],montreal:[-301.35,1579.9,2.917246],
 bersoca:[-412.9,1605.8,4.4674103],opera:[-476.25,1307.55,6.1325973],
 forn:[-222.6,1026.35,.0068492],guimera:[-180.3,1298.75,1.4887889],
 serviverd:[-447.25,1589.7,1.3300237],orange:[-558.8,1700.8,2.6224465],
 orangeAla:[-528.5,1706.35,3.1742913],bonaire:[-360.45,1797.7,2.8071693],
 consum:[-435.3,1753.8,2.8798792],azahar:[-469.8,1480.6,6.1637564],
 senia:[-527.35,2145.15,2.8657868],pistas:[-560.8,1011.4,2.4237245],
 box:[-592.69,1104.61,Math.PI+2.37]
}

// Aperture width and first-person viewpoint are independent. In
// particular an avenue entrance can give on to a garden or a drive.
export const lodgings={
 'les-barraques':['barraques',15.6,5.58,14.57],
 'hotel-montreal':['montreal',15.25,-3.15,8.52],
 'hotel-bersoca':['bersoca',4.12,-.72,12.34],
 'intelier-bonaire':['bonaire',13.92,14.67,22.58],
 'intelier-orange':['orange',8.04,1.23,18.16],
 'lopera':['opera',26,5.64,8.483],
 'consum-gimeno-tomas':['consum',16,6.75,18.61],
 'mas-dels-frares':['pistas',10.26,-11.11,13.4],
 'gorilla-box-benicassim':['box',9,-.35,7.56],
 'forn-garcia':['forn',14.58,-1.42,8.52],
 'farmacia-m-luz-guimera':['guimera',7.31,1.32,9.33],
 'art-on-you':['azahar',5.04,2.566,11.12],
 'dinamedia':['senia',5.51,.833,15.77],
 'serviverd':['serviverd',14.86,-1.96,9.12]
}
export function approachHotel(id){
 const row=lodgings[id]
 return row&&offset(sites[row[0]],row[2],row[3]).slice(0,2)
}

// Short walls, trees, pergola posts and seats share the same coordinates
// in the simulation and the visible street. Nothing blocks the aisles.
export function lodgingPlan(map,obstacles=[],parked=[]){
 if(!map.buildings[15687]||map.buildings[15687].p[0][0]!==-378.2)return
 const props=[],tables=[],reservedAreas=[]
 const {guests,join}=diners()
 function fixture(name,kind,x,z,w,l,top=0,a=0){
   const q=offset(sites[name],x,z);q[2]+=a
   const thing={name,kind,x,z,q,w,l,top}
   props.push(thing)
   obstacles.push({p:footprint(q,w,l),hotel:kind,parked:kind==='parking'})
   return thing
 }
 function rail(name,z,spans,type='rail',h=.95){
   for(const [a,b] of spans)fixture(name,type,(a+b)*.5,z,b-a,.217,h)
 }
 function trees(name,kind,coords){
   for(const [x,z,height=7] of coords)fixture(name,kind,x,z,.36,.36,height)
 }
 function pot(name,x,z,r=.37){
   fixture(name,'boxwood',x,z,r*1.43,r*1.43,r)
 }
 function seat(name,id,x,z,y,palette){
   const {q}=fixture(name,'table',x,z,1.81,.897,0,Math.PI/2)
   tables.push({name,x,z,y,q,palette})
   join(id,sites[name],q,y+.51,.747,name==='forn'?7.51:12.04,name==='forn'?14.78:16.48)
   if(name!=='forn')join(id,sites[name],q,y+.51,.747,19.65,23.36)
 }
 function area(name,x,z,w,d){
   reservedAreas.push({p:footprint(offset(sites[name],x,z),w,d)})
 }

 area('barraques',2,5,39,19)
 rail('barraques',11.55,[[-10.5,4.59],[9.61,18.54]],'barraques',1.24)
 rail('barraques',6.25,[[-2.65,-2.36],[16.36,16.56]],'post')
 for(const x of [-2.46,2.26,6.99,11.73,16.46]){
   fixture('barraques','post',x,9.96,.144,.144)
   if(x!==6.99)fixture('barraques','post',x,.48,.144,.144)
 }
 for(const x of [-.21,2.54,5.23,8.95,11.71,14.48]){
   for(const z of [3.51,6.63,8.81])seat('barraques','les-barraques',x,z,.139,'red')
 }
 trees('barraques','palm',[[-4.34,4.15,5.93],[-7.55,7.88,7.53],[18.16,7.49,6.5]])
 // El falso pimentero que cuelga sobre la esquina.
 trees('barraques','lloron',[[-9.35,10.2,5.4]])
 for(const x of [1.71,12.41])pot('barraques',x,1.11,.48)
 for(const x of [-6.91,17.13])pot('barraques',x,9.64,.52)
 area('forn',0,.76,17,3.8)
 for(const x of [.94,3.17,5.39])seat('forn','forn-garcia',x,1.26,.072,'wicker')

 area('bersoca',1.3,6,30,18)
 rail('bersoca',11.31,[[-13.73,-3.66],[3.16,15.72]],'white',.95)
 trees('bersoca','palm',[[-5.28,7.92,7.75],[-4.06,5.98,5.55],[4.92,4.15,7.56],[7.28,9.92,9.05]])
 trees('bersoca','pine',[[5.71,8.84,8.16]])
 for(const k of [-1,1])pot('bersoca',2.088*k,3.65,.42)
 area('montreal',8.4,4,50,12)
 rail('montreal',7.72,[[-9.64,-5.85],[.37,30.23]],'oleander',1.58)
 trees('montreal','palm',[[-7.25,4.75,6.62],[-5.353,6.91,4.7],[1.461,6.687,5.91],[4.64,5.36,6.94],[17.71,3.83,6.12]])
 for(const x of [-4.03,1.551])pot('montreal',x,2.36)
 fixture('montreal','fountain',-4.77,3.836,1.294,1.294)

 area('guimera',-.44,5.6,20,16)
 rail('guimera',11.95,[[-10.65,1.93],[4.56,14.46]],'stone',1.49)
 rail('guimera',4.72,[[-2.1,1.49],[3.56,9.51]],'whitePicket',.85)
 fixture('guimera','cross',-7.12,12.03,.185,.185)
 area('serviverd',0,5.45,25,15)
 rail('serviverd',9.83,[[-11.375,-3.53],[3.54,11.51]],'green',.69)
 for(const k of [-1,1]){
   for(const z of [3.46,7.51])fixture('serviverd','olive',k*4.518,z,1.056,1.056)
   for(let j=0;j<4;j++)pot('serviverd',k*(5.72+1.51*j),8.65,.29)
 }
 area('opera',0,5.75,55,18)
 rail('opera',10.02,[[-25.93,-13.6],[-9.34,4.02],[6.4,25.79]],'grey',1.96)
 trees('opera','palm',[[-22,3.47,6.76],[10.23,6.04,7.27],[-8.23,6.32,7.62],[19.17,4.36,6.51]])
 area('azahar',0,2.74,16,6.46)
 area('senia',0,4.957,16,8.56)
 rail('azahar',4.13,[[-7.2,-4.75],[3.54,7.75]],'hedge',1.74)
 rail('senia',7.75,[[-9.15,-3.36],[3.43,8.78]],'hedge',2.47)

 area('bonaire',10.47,18,64,57)
 rail('bonaire',43.43,[[-.95,7.64],[16.54,27.71]],'russet',.85)
 for(let i=0;i<5;i++){
   for(const k of [-1,1]){
     pot('bonaire',12.018+k*3.282,5.35+8.02*i,.391)
     trees('bonaire',i%2?'palm':'pine',[[12.01+k*(7.54+i%3),8.22+6.61*i,8.82+i*.696]])
   }
 }
 trees('bonaire','pine',[[-12.483,8.49,8.22],[-13.7,30.85,9.82],[26.37,15.84,7.92],[21.21,39.526,8.5]])
 for(const x of [9.56,14.49])fixture('bonaire','post',x,2.48,.346,.349)
 area('orange',0,11.31,55,23)
 for(const k of [-1,1]){
   fixture('orange','post',k*3.4,3.261,.214,.214)
   fixture('orange','lamp',k*5.56,8.69,.13,.13,3.53)
   pot('orange',k*2.761,5.531,.381)
 }
 trees('orange','palm',[[-7.684,8.068,9.48],[-4.62,6.263,7.62],[4.246,7.04,8.46],[7.573,8.13,9.21]])
 // Datileras altas tras el murete de la avenida, según la vista aérea.
 trees('orange','datilera',[[35.5,18.18,9.6],[8.73,18.51,10.4],[-0.67,20.19,9.9],[-15.89,23.59,8.8]])
 for(const x of [-8.75,9.956])fixture('orange','cypress',x,5.91,.73,.75,6.667)
 area('consum',6.85,20.54,64,44)
 for(const [i,x] of [-14.124,-11.514,-8.904,-6.294,-3.684,10.61,19.666,22.276,24.886].entries()){
   const {q}=fixture('consum','parking',x,14.238,1.88,4.52)
   parked.push({p:q.slice(0,2),a:-q[2]+(i%3===0?Math.PI:0),seed:((i*37+13)%101)/101,v:0,parked:true})
 }
 for(const x of [-15.022,-2.786,18.607,25.945])fixture('consum','post',x,11.78,.128,.128)
 trees('consum','pine',[[-10,40.68,6.06],[6.18,39.535,5.668],[12.68,40.3,5.894],[23.97,40.375,6.127]])
 const isGarden=buildingIndex(reservedAreas)
 const reserved=(x,z)=>z>910&&z<2190&&x> -655&&x< -140&&isGarden(x,z,.56)
 return {props,tables,guests,reserved}
}
