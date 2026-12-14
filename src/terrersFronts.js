import {box,tube,ball} from './art.js'
import {dist} from './geo.js'
import {offset} from './ratlla.js'
import {beds,palmeralTree} from './terrers.js'
const white='#fbf6e5',navy='#225483',stone='#d1b695',clay='#b65130',green='#327569',blue='#257792',ink='#213e50'

// Endpoints lie on the low shopfronts in the building extract. The local
// X axis faces the pavement. Shop names and window displays are fictional.
const faces=[
 [[-227.6,1913.1],[-225.1,1926.3],['El Garbí','Les Ones'],clay],
 [[-216.5,1930.1],[-214.8,1937.5],['Mirall'],green],
 [[-186.9,1977.4],[-191.4,1956.3],['Cafè de la Punta','El Llaüt','Espurna'],green],
 [[-180.7,1988.7],[-182,1982.9],['Gelats'],clay],
 [[-175.4,2020.9],[-177.4,2011.4],['Cinc','Al Vent'],blue],
 [[-173.4,2028.9],[-174.7,2024.2],['Duna'],navy],
 [[-164.5,2059.6],[-170.7,2033.7],['La Perla','Palmeral','Blau','L’Estiu'],navy],
 [[-162.7,2067],[-164.5,2059.6],['Sal i Sucre'],blue],
 [[-129.9,2255.5],[-133,2270.1],['L’Escuma','Mestral'],navy],
 [[-124.3,2273.8],[-122.5,2280.6],['La Marea'],blue]
]
function gallery({local,letter},a,b,names,color){
 const angle=Math.atan2(b[0]-a[0],b[1]-a[1])
 const start=[...a,angle],w=dist(a,b)/names.length
 for(let j=0;j<names.length;j++){
   const base=offset(start,0,(j+.5)*w)
   const slab=(...args)=>local(base,box,...args)
   const accent=j%2?'#347588':color
   slab('#dfd8bf',.068,0,1.66,.196,3.3,w)
   slab('#274558',.186,0,1.31,.119,2.44,w-.36)
   for(let i=0;i<4;i++){
     const l=(w-.44)/4,z=l*(i-1.5)
     slab(i%2?'#476f7b':'#426573',.254,z,1.632,.046,1.49,l-.045)
     slab('#abc8c0',.281,z,1.714,.015,.045,l-.045)
     slab(white,.284,z+l*.5,1.309,.047,2.408,.055)
     if(i===2){
       slab(white,.306,z+l*.32,1.172,.057,.59,.049)
       slab('#c5dcd5',.287,z,.293,.083,.32,l-.045)
     }else{
       slab(stone,.302,z,.477,.121,.677,l-.065)
       slab(white,.393,z,.839,.287,.083,l-.045)
       if(i!==1){
         slab('#bf754d',.419,z,.983,.18,.232,.373)
         local(base,ball,'#79904b',.451,z,1.172,.19,.175,.369)
       }
     }
   }
   for(const k of [-1,1])slab(white,.274,k*(w*.5-.125),1.566,.44,3.139,.25)
   const strips=Math.ceil(w/.399)
   for(let k=0;k<strips;k++){
     const z=((k+.5)/strips-.5)*(w-.32),c=k%2?white:accent
     slab(c,.856,z,2.633,1.48,.057,(w-.32)/strips+.003,0,0,-.335)
     slab(c,1.54,z,2.297,.043,.202,(w-.32)/strips+.004)
   }
   slab(accent,.256,0,3.101,.175,.489,w-.06)
   letter(names[j],offset(base,.355,0),3.12,Math.min(w-.41,3.6),.471,Math.PI/2,accent)
   slab(white,.349,0,3.391,.86,.124,w)
 }
}

function rail(view,a,b,d,c){
 const {at,height,batch}=view,n=Math.ceil((b-a)/1.39)
 for(let i=0;i<=n;i++){
   const z=a+(b-a)*i/n,[x,v]=at(z,d),y=height(x,v)
   batch.add(tube,c,x,y+.714,v,.041,1.151,.041)
   if(!i)continue
   const [u,t]=at(z-(b-a)/n,d)
   const l=Math.hypot(u-x,t-v),angle=Math.atan2(x-u,v-t)
   for(const h of [.46,.88,1.26])
     batch.block(c,(x+u)/2,y+h,(v+t)/2,.069,.069,l+.029,angle)
 }
}
export function frontage(view){
 const {at,local,letter,place,pole,height,paving,spot,palm,plants,props}=view
 for(const [a,b,names,color] of faces)gallery(view,a,b,names,color)
 rail(view,1912,1925,-8.81,white)
 rail(view,2249,2267,-6.27,navy)
 rail(view,1979,1996,8.52,white)
 const b=(...args)=>place(box,...args)
 const vertex=(z,d,y)=>{const [x,v]=at(z,d);return [x,height(x,v)+y,v]}
 for(const [a,end,d] of [[1910,1926,-15.86],[2247,2268,-13.1]]){
   for(let z=a;z<end;z++){
     paving.quad(vertex(z,d,.154),vertex(z+1,d,.154),vertex(z+1,-6,.154),vertex(z,-6,.154),'#e1c4a4')
   }
 }
 // The triangle is bounded by the two branches of Carrer del Palmeral.
 // Keep the planted area behind the painted nose of the island.
 const verge=[[2050,-3.18],[2054,-7.12],[2058,-10.67],[2062,-6.58],[2065,-3.51]]
 for(let i=1;i<verge.length;i++){
   const [z,d]=verge[i-1],[t,e]=verge[i]
   const q=(s,r)=>vertex(s,r,.132)
   paving.quad(q(z,d),q(t,e),q(t,-2.83),q(z,-2.83),'#d9b793')
   paving.quad(q(z,-2.84),q(t,-2.84),q(t,-2.55),q(z,-2.55),white)
 }
 for(const [z,d] of beds){
   place(tube,'#c59b75',z,d,.301,.798,.413,.798)
   place(plants.Seto,'#909e4b',z,d,.767,1.41,.7,1.39)
 }
 spot(palm,...palmeralTree,7.92)
 pole(2063.24,-3.614,2.381,.046,'#9b9b93')
 const base=at(2063.24,-3.614)
 local(base,tube,white,0,0,2.15,.403,.043,.403,0,Math.PI/2)
 local(base,tube,navy,0,.033,2.15,.366,.04,.366,0,Math.PI/2)
 local(base,box,white,0,.059,2.15,.494,.031,.087,0,0,-.79)
 for(const k of [-1,1])local(base,box,white,.164-.108*(k<0),.059,1.983+.108*(k>0),
   k<0?.246:.078,.047,k<0?.078:.246)
 // A fingerpost marks the two directions of the beach at Eurosol.
 const sign=at(1883.72,9.67)
 local(sign,tube,ink,0,0,1.645,.068,3.29,.068)
 local(sign,ball,stone,0,0,3.31,.109,.109,.109)
 for(const [name,y,c] of [['‹  Els Terrers',2.93,blue],['Heliòpolis  ›',2.37,green]]){
   local(sign,box,c,-.096,0,y,.102,.473,2.451)
   letter(name,offset(sign,-.157,0),y,2.43,.451,-Math.PI/2,c)
 }
 for(const z of [1902,1920,2003,2034,2147,2254,2326,2579,2630,2724]){
   const d=z<2036?-6.942:-5.68
   place(props.Papelera,0xffffff,z,d,.115,1,1,1)
 }
 for(const z of [1931.7,1989,2079.6,2258,2608.1]){
   const d=z<2036?-6.91:-5.39
   const name=z<1950?'La Punta':z<2010?'Eurosol':z<2110?'Palmeral':z<2290?'Sénia Sevilla':'Sigalero'
   pole(z,d,3.372,.044,'#a4a59e')
   b(ink,z,d,3.02,1.95,.347,.072)
   letter(name,offset(at(z,d),0,.049),3.016,1.91,.331,0,ink)
 }
}
