import {offset,footprint} from './ratlla.js'
import {porchPlan} from './voramarSteps.js'
import {gardenPlan} from './gardenPlan.js'
import {buildingIndex} from './geo.js'

export const nordSites={
 sofia:[-65.91,-528,Math.PI/2],
 davalos:[-71.6,-659.55,1.6120101],
 jimena:[-67.36,-672.72,Math.PI-1.604],
 bar:[-48.36,-665.85,Math.PI+1.537],
 prensa:[-47.2,-879.16,Math.PI+1.461],
 gelats:[-47.76,-873.92,Math.PI+1.461],
 azahar:[-130.55,-1842.9,3.0943837],
 barAzahar:[-150.5,-1856.5,6.1951779],
 club:[179.3,-1869.3,3.5003633],
 hotel:[125.05,-1928.3,.0512372],
 natural:[155.95,-1913.3,2.1530075],
 clinica:[142.25,-1893.45,.1517652],
 entrada:[176,-1877,.223],
 via:[9.12,-1784.29,.408],
 camping:[-104.1,-1845.94,1.545],
 voramar:[4,-1713,-.294],
 ana:[-95.1,-827.9,1.46]
}
export const nordDoors={
 jimena:['jimena',7.77,1.074,12.023],
 'jota-s':['bar',5.98,2.671,7.54],
 'kiosco-pizarro-playa':['prensa',4.1,-.509,7.74],
 'gelats-villa-maria':['gelats',4.07,-.239,7.357],
 'camping-azahar':['azahar',10.98,-.544,5.608],
 'club-palasiet':['club',5.03,-1.55,7.341],
 'el-palasiet':['hotel',6.84,.85,6.113],
 natural:['natural',11.84,-1.46,10.717],
 'clinica-estetica':['clinica',9.76,1.87,9.688]
}
export function approachNord(id){
 const row=nordDoors[id]
 return row&&offset(nordSites[row[0]],row[2],row[3]).slice(0,2)
}

// El paso central, las salidas a la playa, el acceso a la recepción y los
// pasos inferiores conservan espacio para dos personas en sentido opuesto.
export function nordPlan(map,obstacles,parked,height){
 if(map.buildings[1590]?.p[0][0]!==-77.6)return
 const {focus,meal,props,dining,shades,areas,guests}=gardenPlan(nordSites,obstacles,'nord')
 const fibra=['#ca9d65','#785239','#f6e5cd'],salvia=['#81927b','#5b7667','#f7edd1']
 const blanco=['#ede6d7','#fcfaf2','#c99866'],azul=['#477885','#faf7e9','#d3c4ae']
 const serve=(id,name,xs,zs,colors,y=.08)=>{
   for(const z of zs)for(const x of xs)meal(id,nordSites[name],x,z,y,colors)
 }
 {
   const {area,element,palm,hedge,sun}=focus('sofia')
   area(0,10.36,26.326,23.124)
   const seats=['#584f46','#363330','#9b6b48']
   for(const z of [9.708,19.675]){
     for(const x of [-9.189,-4.259,.783,2.822,9.149]){
       for(const dz of [-2.034,2.034]){
         if(z<10&&dz<0&&x===.783)continue
         element('pole',x,z+dz,.088,.088,2.96)
       }
     }
     serve('villa-sofia','sofia',[-8.093,-6.296,-3.244,-1.192,3.951,5.888,7.99],[z],seats,.122)
     for(const x of [-8.794,-4.319,3.233,8.874])element('plume',x,z+(z>12?-1:1)*1.768,.474,.496,.793)
   }
   for(const x of [-5.064,5.91])element('timber',x,21.918,x<0?8.621:6.413,.134,1.26)
   for(const x of [-9.271,-5.015,5.812,9.421])element('oleander',x,3.901,1.317,1.132,1.811)
   for(const x of [-11.722,-7.428])element('box',x,6.816,.951,.735,.517)
   element('pine',-10.129,1.245,.699,.641,6.459)
   palm(3.43,4.688,9.335)
   palm(6.947,3.004,8.797)
   hedge(-7.281,4.663,5.681,.877,1.864)
   element('cream',-9.687,5.277,5.257,.346,.615)
   sun(-4.133,5.276,1.942,'canvas')
   for(const x of [-2.624,8.038])element('cream',x,2.886,.449,5.376,1.28)
   serve('villa-sofia','sofia',[.058,4.952,6.818],[2.102],seats,.111)
 }
 {
   const {area,element,palm,hedge}=focus('davalos')
   area(3.43,5.51,33.832,16.217)
   serve('jimena','davalos',[3.774,5.995,8.273],[4.342,8.149],salvia)
   serve('jimena','davalos',[10.034,14.265],[8.997],fibra)
   for(const x of [2.523,7.355,11.154,15.039])for(const z of [1.71,10.597]){
     if(z<2&&x>8)continue
     element('pier',x,z,.126,.126,2.944)
   }
   for(const [x,w] of [[-6.38,8.841],[6.281,8.088]]){
     element('wine',x,10.516,w,.216,1.52)
     element('oleander',x,9.862,w*.378,.749,1.363)
   }
   for(const x of [-10.72,-1.913,1.913,10.39,15.143])element('gateLamp',x,10.538,.412,.434,1.714)
   for(const x of [-6.404,-2.015])hedge(x,5.382,.942,7.493,.783)
   palm(-8.749,4.496,8.711)
   element('pine',-5.844,-1.284,.842,.846,7.29)
   for(const x of [-3.88,-9.285])element('oleander',x,7.314,1.829,1.773,1.944)
   element('box',16.781,9.864,1.12,.893,1.282)
 }
 {
   const {area,element}=focus('bar')
   area(0,-.153,20.72,7.813)
   for(const s of [-1,1]){
     for(const z of [-3.359,2.692])
       for(const x of [3.136,8.97])element('pier',s*x,z,.128,.128,2.95)
     element('rail',s*8.944,-.302,.08,5.788,.897)
     serve('jota-s','bar',[s*4.454,s*6.266,s*7.792],[-1.956,1.042],blanco)
   }
 }
 {
   const {area,element,sun}=focus('prensa')
   area(2.784,-.072,15.928,10.391)
   // Expositor y juguetes. La pasarela pasa por el lado norte de la caseta.
   element('papers',-2.389,.381,.472,1.411,1.565,.397)
   element('balls',2.639,.122,.668,1.309,1.693)
   element('freezer',7.828,.424,1.121,.74,.92)
   sun(8.92,1.97,1.894,'canvas')
   sun(-2.356,1.603,1.873,'canvas')
   for(const x of [9.958,11.651])element('seat',x,-.391,.52,.52,.69)
   for(const x of [-2.596,7.974])element('cream',x,-2.866,1.013,.338,.588)
   element('cream',2.676,-3.123,9.773,.281,.644)
   element('rail',2.657,-3.16,9.772,.082,1.173)
 }
 {
   const {area,element}=focus('ana')
   area(0,12.213,13.4,8.326)
   for(const x of [-4.748,4.748])element('books',x,9.276,1.214,.421,2.697)
   for(const z of [15.466,18.614])element('reading',2.388,z,2.188,1.724,1.67)
 }
 {
   const {area,element,palm,sun}=focus('voramar')
   area(-.939,5.711,40,52)
   for(const x of [-14.632,17.356]){
     element('box',x,11.221,.973,.876,.744)
     if(x>0)element('box',x,20.741,1.066,.965,.721)
   }
   for(const z of [-14.21,-6.197,-.524])palm(11.401,z,8.146)
   palm(-12.795,14.748,9.993)
   for(const x of [-6.623,-2.588,9.078,13.917]){
     sun(x,23.013,1.901,'canvas')
   }
   serve('terraza-voramar','voramar',[-7.632,-5.64,-3.545,-1.621,8.118,10.013,12.944,14.856],[22.989],azul)
   serve('terraza-voramar','voramar',[14.358,16.224],[6.317,9.587,14.45,17.775],blanco)
   for(const z of [3.441,19.442])element('rail',15.173,z,4.733,.072,.91)
   for(const z of [3.389,6.419,9.71,12.911,16.103,19.38])element('pier',17.578,z,.112,.112,2.83)
   element('steps',-12.323,7.328,4.514,9.636,1.124)
   element('oleander',-14.972,6.221,.753,6.534,1.343)
   for(const z of [-6.032,-11.854,-18.518])element('oleander',-12.439,z,1.182,2.697,1.332)
 }
 {
   const {area,element,palm,hedge}=focus('camping')
   area(-1.528,-19.364,32.429,49.163)
   area(5.667,-108.3,67.876,120.49)
   for(const s of [-1,1]){
     element('pier',5.053*s,0,.834,.925,4.657)
     element('stone',7.336*s,-.113,3.911,.546,.877)
     palm(8.264*s,-1.47,6.415)
     hedge(5.046*s,-9.518,1.151,13.964,1.191)
     element('oleander',6.163*s,-1.631,1.633,1.442,1.318)
     for(const z of [-17.938,-35.582,-52.767]){
       if(s===1&&z< -32)continue
       element('pine',s*(s>0?6.857:5.358),z,.852,.821,8.917)
     }
   }
   for(let j=0;j<5;j++)element('flag',4.483,-3.3-j*2.159,.083,.086,6.813)
   for(const z of [-14.467,-39.42,-62.793,-98.257,-123.433])element('globe',z< -87?.796:-4.467,z,.172,.181,3.698)
   // El contorno de la piscina ya es sólido. Las dos aberturas del
   // cerramiento dejan sitio para la escalera y la bajada al camino.
   element('rail',20.493,-92.561,.12,22.949,1.154,-.335)
   element('rail',30.981,-90.985,.12,22.877,1.154,-.335)
   element('rail',30.175,-103.448,10.951,.11,1.154,-.335)
   hedge(18.001,-76.56,6.389,1.224,1.536)
   for(const z of [-80.274,-88.211,-98.287]){
     const x=12.803-(z+80.274)*.331
     element('pine',x,z,.662,.691,9.812)
     element('lounger',x+1.702,z-1.397,1.922,.752,.376,-.326)
   }
   for(const [x,z] of [[-5.181,-66.55],[-3.908,-75.5],[-.621,-86.91],[3.324,-98.677],[7.066,-109.38]]){
     element('pine',x,z,.749,.763,8.72)
     for(let i=0;i<2;i++){
       const q=offset(nordSites.camping,x-.938+i*.967,z-2.013-i*2.812)
       obstacles.push({p:footprint([q[0],q[1],q[2]+1.871],1.91,4.52),nord:'parking',parked:true})
       parked.push({p:q.slice(0,2),a:-q[2]-1.871,seed:Math.abs(z+i*1.41)%1,v:0,parked:true,camping:true})
     }
   }
   for(const [x,z] of [[-19,-50],[-17,-64],[-15,-76],[-16,-89],[-11,-103],[-6,-116],[-14,-128],
     [-5,-128],[5,-126],[31,-117],[33,-126],[38,-135],[1,-151],[11,-151],[40,-158]]){
     element('pine',x+3.872,z-1.163,.667,.731,7.956+Math.abs(z)%3)
     if((x+z)%4)element('camper',x,z,2.391,5.517,2.886,x>25?4.544:1.324)
     else element('tent',x,z,4.387,3.462,2.312,.226)
   }
   hedge(21.564,-142.53,1.084,4.441,.842)
   element('globe',21.732,-137.854,.164,.174,4.731)
 }
 {
   const {area,element}=focus('azahar')
   area(0,1.22,17.92,5.314)
   for(const x of [-5.625,5.625])element('pier',x,.713,.238,.238,2.992)
   element('bikes',-8.431,.324,2.267,1.471,1.375)
 }
 {
   const {area,element,sun}=focus('barAzahar')
   area(1.69,3.921,27.23,9.524)
   serve('restaurante-azahar','barAzahar',[-8.597,-6.914,2.394,4.511,6.364,8.347,10.644,12.42],[3.474],fibra)
   for(const x of [3.556,7.524,11.551])sun(x,3.44,1.877,'square')
   for(const [x,w] of [[-7.582,4.732],[6.281,14.479]])element('cream',x,5.798,w,.246,.539)
   for(const x of [-10.152,-5.188,-.961,13.637])element('gateLamp',x,5.748,.421,.416,1.461)
   element('pine',13.613,1.981,.751,.741,9.738)
 }
 {
   const {area,element,palm,hedge}=focus('entrada')
   area(-21.457,-8.661,69.768,37.835)
   area(-30.271,-42.971,55.324,40.131)
   for(const [x,w] of [[-50.71,12.891],[-28.486,25.64],[-8.142,9.419],[11.27,5.686]]){
     element('stone',x,-5.663,w,.531,1.322)
     hedge(x,-6.549,w*.985,1.263,2.646)
   }
   for(const x of [-44.266,-41.412,-15.683,-12.921,-3.408,8.382,14.168])
     element('pier',x,-5.658,.468,.62,2.228)
   element('gate',-42.826,-5.702,2.49,.112,2.044)
   for(const x of [-37.232,-31.718,-8.848,-4.915,9.818])element('oleander',x,-5.927,1.416,.92,2.426)
   for(const x of [-10.616,8.909])palm(x,-10.511,8.566)
   for(const x of [-27.236,-22.631,-17.214])palm(x,-9.424,8.599)
   element('hotelName',.276,-5.683,5.544,.683,1.956)
   for(const x of [3.439,7.795])element('gateLamp',x,-5.781,.634,.592,2.362)
   element('gate',7.739,-7.993,.122,3.777,2.098)
   element('gate',3.505,-7.993,.122,3.777,2.098)
   element('timber',6.657,8.172,4.717,.114,1.973,.141)
   for(const x of [4.532,9.033])element('pier',x,8.111-(x-6.657)*.14,.427,.527,2.141)
   element('oleander',8.967,6.795,1.013,1.223,1.642)
   for(const x of [-4.284,5.853])for(const z of [-21.79,-30.653,-42.381])element('pine',x,z< -36?z-4.76:z,.816,.811,9.34)
   for(const x of [-23.567,-13.754])element('box',x,-20.47,1.139,.942,.852)
   for(const [x,z] of [[-11.762,-55.036],[-45.782,-53.951],[-20.489,-54.339]])palm(x,z,8.178)
 }
 {
   const {area,element,sun}=focus('natural')
   area(-1.082,3.713,23.676,8.558)
   serve('natural','natural',[-8.542,-6.76,-4.68,3.604,5.74,7.728],[3.467],salvia)
   for(const x of [-7.624,4.653])sun(x,3.432,1.816,'canvas')
   for(const x of [-10.043,9.48])element('oleander',x,3.315,1.141,1.134,1.821)
   for(const x of [-5.457,5.816])element('cream',x,5.349,7.581,.294,.512)
 }
 {
   const {element}=focus('hotel')
   for(const x of [-2.594,2.612])element('box',x,2.962,.913,.769,.829)
 }
 {
   const {area,element}=focus('via')
   area(1.548,0,66.488,8.234)
   for(const s of [-1,1]){
     element('abutment',s*13.046,0,2.733,5.426,5.59)
     element('buttress',s*19.778,.27,10.937,5.757,4.969)
     element('hedge',s*23.864,3.466,8.521,.973,1.396)
     element('pine',s*27.352,2.126,.775,.812,9.4)
   }
 }
 const inCourt=buildingIndex(areas)
 const porch=porchPlan(nordSites,height,obstacles)
 const sites=nordSites,cafe=height(...sites.sofia.slice(0,2))+.127
 const bar=nordSites.bar,seaLevel=height(bar[0],bar[1])+.114
 function pavement(x,z){
   if(z< -1673)return porch.pavement(x,z)
   if(z> -537.273&&z< -518.737){
     const u=x-sites.sofia[0]
     if(Math.abs(u-9.708)<2.211||Math.abs(u-19.675)<2.211)return cafe-height(x,z)
     if(u>.196&&u<7.542&&z> -535.765&&z< -525.567)return cafe-height(x,z)
   }
   if(z> -679&&z< -654&&x> -52&&x< -44){
     const u=(x-bar[0])*Math.cos(bar[2])-(z-bar[1])*Math.sin(bar[2])
     const v=(z-bar[1])*Math.cos(bar[2])+(x-bar[0])*Math.sin(bar[2])
     if(Math.abs(u)<9.26&&Math.abs(v+.29)<3.221)return seaLevel-height(x,z)
   }
   return 0
 }
 return {props,dining,shades,guests,porch,pavement,reserved:(x,z)=>inCourt(x,z,.715)}
}
