import {ball,cone} from './art.js'
import {random} from './geo.js'
import {kit} from './hotelGardens.js'
import {streetFrame} from './coastProps.js'
import {bikeRack} from './nordHotel.js'
import {planeTree} from './estacioView.js'
import {evian,stalls,waterEdge,byBlock,spaces} from './torres.js'

const white='#fbfaf3',cream='#e6d7bd',stone='#b3aaa2',pink='#c88875',pale='#d1c9bb',
 slate='#34373c',steel='#858981',silver='#a2a3a2',black='#282c2e',yellow='#e5b542'
function paving(view){
 const {strip,paint}=view
 const {floor,q}=kit(view,evian)
 for(const s of [-1,1]){
   const z=s*3.326
   floor('#86847c',0,z,46.42,2.185,.018)
   const end=s>0?6:5
   for(let j=0;j<=end;j++){
     const x=stalls[j]-3.318
     strip(paint,q(x,z-s*.885),q(x,z+s*.965),.074,0,.052,white)
     strip(paint,q(x+.564,z-s*.953),q(x+6.142,z-s*.953),.085,0,.052,white)
   }
   floor(pale,-.69,s*5.96,53.174,3.126,.029)
   floor(stone,-.69,s*4.429,53.09,.176,.059)
   floor(pink,-.69,s*5.469,53.12,.277,.051)
   for(let j=0;j<20;j++)floor(stone,-26.964+2.704*j,s*6.034,.071,3.046,.043)
 }
 corners(view)
}
const amarillo='#d9a93a'
const mix=([x,z],[u,v],a)=>[x+(u-x)*a,z+(v-z)*a]
// Between a kerb and a changing building line, interpolate both sides.
// Sampling each row on the road's elevation prevents a long sloping
// triangle from hiding the zebra crossing at the next corner.
function apron({height,paving},edges,esplanade=false){
 const length=([x,z],[u,v])=>Math.hypot(u-x,v-z)
 let row=0
 for(let i=1;i<edges.length;i++){
   const [a,b]=edges[i-1],[c,d]=edges[i]
   const n=Math.max(1,Math.round((length(a,c)+length(b,d))/(esplanade?2.54:4.89)))
   for(let j=0;j<n;j++,row++){
     const pt=(u,s)=>{
       const t=(j+u)/n
       const [x,z]=mix(mix(a,c,t),mix(b,d,t),s)
       return [x,height(x,z)+.027,z]
     }
     const band=(l,r,col)=>paving.quad(pt(0,l),pt(0,r),pt(1,r),pt(1,l),col)
     band(0,.044,'#ebe2cc')
     if(esplanade){
       // Loseta roja con un paño crema cada tres filas, entre las dos líneas verdes.
       const rojo=row%2?'#d09a8c':'#c98f80'
       band(.044,.18,rojo)
       band(.18,.194,'#72846e')
       band(.194,.86,row%3===2?cream:rojo)
       band(.86,.874,'#778769')
       band(.874,.972,rojo)
       band(.972,1,cream)
     }else{
       band(.044,.21,pale)
       band(.21,.272,pink)
       band(.272,1,row%3?cream:'#e3d3b9')
     }
   }
 }
}
function corners(view){
 // The two junctions on Évian and the pair of chamfers at Les Torres.
 apron(view,[
   [[-889.97,348.77],[-884.54,348.61]],[[-889.27,340.49],[-884.58,346.34]],
   [[-887.41,337.36],[-878.91,341.21]],[[-879.06,336.17],[-876.55,341.14]]
 ])
 apron(view,[
   [[-879.46,331.87],[-877.48,326.84]],[[-886.12,332.37],[-882.25,322.07]],
   [[-888.26,329.59],[-886.17,319.1]]
 ])
 apron(view,[
   [[-825.69,327.17],[-828.28,322.17]],[[-821.68,326.19],[-824.9,318.62]],
   [[-818.53,321.52],[-823.76,316.51]],[[-818.13,307.35],[-824.51,307.22]]
 ])
 apron(view,[
   [[-825.31,331.46],[-828.91,336.67]],[[-819.26,330.61],[-826.86,336.66]],
   [[-814.93,327.62],[-821.61,341.18]],[[-813.23,328.22],[-821.45,341.47]],
   [[-811.96,345.86],[-820.91,345.64]],[[-816.89,355.13],[-820.99,349.07]],
   [[-824.44,361.02],[-825.29,355.85]],[[-825.79,361.65],[-828.96,357.21]]
 ])
 // The pavement narrows to the two zebra crossings. Start the parking
 // strip beyond the lines and leave a safe landing on the path side.
 const {strip,paint}=view
 for(const [i,{start,length}] of byBlock.entries()){
   const k=kit(view,start)
   const left=i===0?1.52:0,right=i===3?1.37:0
   k.floor('#938e84',(length+left-right)/2,-3.266,length-left-right+.09,2.127,.017+i*.002)
   k.floor(cream,length/2,-6.197,length+.61,3.737,.024+i*.003)
   k.floor(pink,length/2,-5.534,length+.27,.302,.043+i*.003)
   k.floor(stone,length/2,-4.405,length+.29,.178,.057+i*.002)
 }
 for(const [i,x] of spaces){
   const {q}=kit(view,byBlock[i].start)
   strip(paint,q(x-2.59,-2.337),q(x+2.59,-2.337),.083,0,.052,white)
   for(const u of [x-3.15,x+3.15])strip(paint,q(u,-4.18),q(u,-2.35),.086,0,.053,white)
 }
 // La fila empieza con un zigzag amarillo, que el primer coche pisa en parte.
 {
   const {q}=kit(view,byBlock[0].start),picos=[[1.7,-2.42],[2.9,-4.1],[4.6,-2.42],[5.8,-4.1],[7.5,-2.42]]
   for(let j=1;j<picos.length;j++)strip(paint,q(...picos[j-1]),q(...picos[j]),.13,0,.054,amarillo)
 }
 // Esquina con Évian: los contenedores están sobre una zona verde con el canto a
 // bloques blancos y negros. El sitio sale de la foto; el tamaño es estimado.
 strip(paint,[-814.5,337.35],[-814.9,343.9],3.1,0,.056,'#5f9c74')
 for(let j=0;j<8;j++){
   const [a,b]=[j,j+1].map(n=>[-816.05+n*.4,337.2])
   strip(paint,a,b,.3,0,.062,j%2?'#2b2d2c':white)
 }
 // Same cross section on both sides of the elbow. Pin one side to
 // the rail so the border never wanders into the channel.
 apron(view,[
   [[-809.21,322.74],waterEdge[0]],[[-807.45,346.59],waterEdge[1]],
   [[-810.96,353.56],waterEdge[2]],[[-813.47,357.97],waterEdge[3]],
   [[-822.11,364.57],[-818.45,368.71]],[[-836.25,371.35],[-834.26,378.53]],
   [[-850.49,378.61],waterEdge[4]],[[-860.88,385.39],[-859.01,395.29]],
   [[-865.71,389.32],waterEdge[5]],[[-879.26,399.72],waterEdge[6]]
 ],true)
}
function rack(view,p,j){
 const k=kit(view,p),{b,o}=k
 bikeRack(k)
 view.local(p,view.stamp,0xffffff,0,0,.047,2.69,1,1.938)
 // Vary the seats, baskets, paint on the mudguards and frame colours
 // over the same three rental bikes as the rack at the hotel.
 for(let i=0;i<3;i++){
   const x=(i-1)*.774
   const color=[yellow,'#a43527','#194878'][(j+i)%3]
   b(color,x,.116,.874,.064,.043,.762)
   b(color,x,-.511,.744,.137,.041,.404)
   if((j+i)%4===1){
     b(slate,x,-.533,1.024,.383,.442,.316)
     b(black,x,-.613,1.339,.426,.499,.107,0,-.268)
     o('#d7aa41',x,-.539,1.238,.187,.062,.167)
     for(const s of [-1,1])b(slate,x+s*.185,-.479,1.243,.053,.182,.284)
   }else if(j===0||i===2){
     b('#b69764',x,.632,.958,.418,.247,.322)
     b('#68503b',x,.632,1.086,.366,.022,.298)
     for(let k=0;k<4;k++)b('#715337',x,.632,.877+.056*k,.445,.017,.333)
   }
 }
}
export function curvedLight(view,p){
 const {t,b,o,point}=kit(view,p)
 t(steel,0,0,2.14,.074,4.32,.074)
 t(slate,0,0,.537,.109,1.182,.109)
 for(let j=0;j<6;j++){
   const a=(j+.5)*Math.PI/12
   t(steel,0,.896*(1-Math.cos(a)),4.291+.896*Math.sin(a),.059,.275,.059,0,a)
 }
 b(slate,0,1.114,5.18,.311,.143,.874)
 o('#fff2d6',0,1.18,5.107,.145,.081,.423)
 view.lights.push(point(0,1.14,5.059,true))
}
// The dry, pale bed follows the same bank as the balustrade. The ground
// pass supplies its colour in the distance. Small clusters of river stone
// and grasses give a sense of scale when looking over the rail.
function farcha(view){
 const rng=random(7301)
 const opposite=[[-790.9,334.9],[-793.78,353.93],[-794.5,359.1],[-800.4,368.7],
   [-843.8,395.2],[-859.9,407.4],[-869.9,417]]
 for(let j=1;j<waterEdge.length;j++){
   const a=waterEdge[j-1],b=waterEdge[j],c=opposite[j-1],d=opposite[j]
   const n=Math.ceil(Math.hypot(a[0]-b[0],a[1]-b[1])/1.657)
   for(let i=0;i<n;i++){
     const t=(i+rng())/n
     const edge=mix(a,b,t),far=mix(c,d,t)
     const [x,z]=mix(edge,far,.114+rng()*.819)
     const r=.079+rng()*.262
     const color=['#ab9e8d','#978472','#d3c4ad','#b9ac9d'][i%4]
     view.batch.add(ball,color,x,view.height(x,z)-.201,z,r,r*.49,r*.86,t*7)
     if(i%3!==2){
       const [u,v]=mix(edge,far,rng()<.54?.746+rng()*.238:.1+rng()*.234)
       view.batch.add(view.plants.Seto,i%2?'#b4b785':'#938960',u,view.height(u,v)-.22,v,
         .761+rng()*.881,.301+rng()*.419,.873+rng()*.816,rng()*Math.PI)
     }
     if(i%4===2&&rng()>.219||i===0&&n<3){
       const [u,v]=mix(edge,far,1.213+rng()*.526)
       const local=kit(view,[u,v,rng()*4])
       const h=1.44+.626*rng()
       local.t('#735c46',0,0,h*.444,.17,h+.41,.16)
       for(let j=0;j<4;j++){
         const a=j*1.571+rng()*.4,f=Math.sin(a),g=Math.cos(a)
         local.t('#856851',f*.44,g*.44,h,.09,1.49,.082,a,1.047)
         local.seto(j%2?'#92a875':'#b2b08b',f*.985,g*.985,h+.411+rng()*.622,
           2.384+rng()*.58,1.927+rng()*.648,2.964,a)
       }
     }
   }
 }
}
function globe(view,p){
 const {t,o,instance,point}=kit(view,p)
 t(steel,0,0,1.829,.054,3.664,.054)
 t(slate,0,0,.358,.102,.724,.102)
 t(slate,0,0,3.418,.139,.161,.139)
 o('#fff5d8',0,0,3.702,.249,.256,.249)
 t(slate,0,0,3.883,.314,.048,.314)
 instance(cone,steel,0,0,3.982,.302,.145,.302)
 o(slate,0,0,4.068,.047,.058,.047)
 view.lights.push(point(0,0,3.69,true))
}
function balusters(view,{p,w}){
 const {b,t}=kit(view,p)
 b('#bda282',0,0,.197,w+.025,.657,.327)
 b(cream,0,0,.549,w+.035,.147,.395)
 b('#caa985',0,0,1.189,w+.056,.139,.318)
 b(cream,0,0,1.281,w+.067,.102,.362)
 const n=Math.ceil(w/.399)
 b(cream,-w*.5,0,.865,.239,.562,.266)
 for(let j=1;j<n;j++){
   const x=(j/n-.5)*w
   t('#eee4d0',x,0,.872,.063,.527,.067)
   t('#ddc5a5',x,0,.776,.111,.145,.113)
   t(cream,x,0,.866,.089,.073,.089)
   t(cream,x,0,1.064,.083,.061,.084)
   b(cream,x,0,.657,.201,.084,.201)
 }
}
export function torresView(input,items){
 const view=streetFrame(input)
 paving(view)
 farcha(view)
 for(const item of items){
   const {p,type,j}=item
   if(type==='rail')balusters(view,item)
   if(type==='rental')rack(view,p,j)
   if(type==='lamp')curvedLight(view,p)
   if(type==='globe')globe(view,p)
   if(type==='tree'||type==='sapling'){
     // Use the trees from the station square at a smaller scale on
     // the narrow pavement, leaving the full crowns on the corner.
     const scale=type==='sapling'?.505:j===4||j===2?1.062:.753+Math.abs(j%4)*.04
     planeTree((shape,c,x,z,y,w,h,d,a,rx,rz)=>view.local(p,shape,c,x*scale,z*scale,y*scale,
       w*scale,h*scale,d*scale,a,rx,rz),view.stamp,view.plants,j,.066)
     if(type==='sapling'){
       const {t,b}=kit(view,p)
       for(const k of [-1,1])t('#827452',k*.184,0,.818,.029,1.682,.029)
       for(const y of [.729,1.41])b('#544f42',0,0,y,.401,.053,.048)
     }
   }
   if(type==='bench'||type==='bin'){
     const bench=type==='bench'
     view.local(p,view.stamp,0xffffff,0,0,.052,bench?2.387:.931,1,1.025)
     view.local(p,bench?view.props.Banco:view.props.Papelera,0xffffff,0,0,.049,1,1,1,Math.PI)
   }
   if(type==='container'){
     const {b,o}=kit(view,p)
     b('#62755b',0,0,.591,1.41,1.104,1.132)
     o('#546952',0,0,1.121,.714,.384,.572)
     b([yellow,'#427e91','#8ead58'][j],0,.44,1.272,.761,.244,.066,0,-.334)
     b(slate,0,.477,1.273,.611,.121,.043,0,-.334)
     b(silver,0,.574,.773,.344,.363,.025)
     b(slate,0,.611,.128,.923,.057,.086)
   }
 }
}
