import {footprint,offset} from './ratlla.js'
import {buildingIndex} from './geo.js'
import {diners} from './diners.js'

// Seaward faces and garden gates. Positive local Z points out into the
// garden. Viewpoint, paving and collision objects use the same local axes.
export const ribaltaSites={
 montemar:[-227.7,2121.35,1.364805],
 azulmar:[-71.7,2553.9,1.8559141],
 lucuma:[-128.95,2355.1,1.3623311],
 thelma:[-127.25,2346.65,1.3734008],
 trinimar:[5.75,2779.05,2.6102023],
 tele:[-34.2,2684.75,1.4029004],
 autoservicio:[-1.6,2721.95,3.6052403],
 florida:[-400.55,2505.15,6.0399766]
}
export const ribaltaDoors={
 coaliment:['montemar',6.84,-0.23,9.76],
 'farmacia-azulmar':['azulmar',12.1,0.38,12.05],
 'lucuma-beach':['lucuma',5.32,1.49,7.36],
 thelma:['thelma',5.61,0.14,7.49],
 'servigroup-trinimar':['trinimar',15.2,3.8,13.49],
 'tele-y-salva':['tele',5.98,0.51,8.96],
 'autoservicio-heliopolis':['autoservicio',4.25,0.25,6.17],
 'camping-florida':['florida',13.7,-2.61,11.67]
}
export function approachRibalta(id){
 const row=ribaltaDoors[id]
 return row&&offset(ribaltaSites[row[0]],row[2],row[3]).slice(0,2)
}

// OSM way 37561594 gives the four corners. Pitches are a scenic
// arrangement inside that boundary, kept clear of the service building.
export const floridaBoundary=[[-402.3,2375.4],[-338.5,2394.6],[-382,2511.3],[-444.6,2496.2]]
function camping(focus){
 const {area,element,palm,hedge}=focus('florida')
 area(-6,-62,61,123)
 for(const x of [-35.119,-30.168,-25.365,-19.792])element('pine',x,-12.779,.63,.63,9.127+Math.abs(x)%4)
 for(const [x,z] of [[-37.1,-3.69],[-16.678,-2.62],[-37.483,-14.116],[-11.814,-14.281],[8.839,-17.811]])palm(x,z,9.317)
 for(const [x,d] of [[-36.5,-5.623],[-17.863,-5.911]])for(let j=0;j<3;j++)
   element('poolChair',x,d+j*1.336,1.923,.715,.338,.036)
 for(const z of [-17.2,-26.91,-37.22,-47.81,-59.13,-71.513,-81.891,-93.841,-105.331,-117.84]){
   const left=-43.84-z*.092,right=19.17-z*.107
   element('pine',left+1.173,z,.592,.592,8.243+Math.abs(z)%4)
   if(z<-68||z>-21)element('pine',right-1.153,z,.592,.592,9.351+Math.abs(z)%3)
 }
 for(let i=0;i<8;i++){
   const z=-23.76-i*12.388
   for(const x of [-31.264,-19.086,2.1,20.751]){
     if((x===2.1||x>18)&&z<-49&&z>-69||x>18&&i<4||x===2.1&&i===0)continue
     const kind=x===-31.264&&i<5||x>0&&i>4?'bungalow':(i+Math.round(x))%3?'camper':'tent'
     if(kind==='bungalow')element(kind,x,z,7.782,3.874,2.967)
     if(kind==='camper')element(kind,x,z,2.391,5.517,2.886,x<0?1.39:4.71)
     if(kind==='tent')element(kind,x,z,4.387,3.462,2.312,.122)
     element('pine',Math.max(x-3.623,-33.738),z+4.704,.652,.652,8.336+(.04*x+i*2.967)%3)
     if(i!==3)hedge(x+.54,z-4.477,8.836,.747,.863)
   }
 }
 for(const x of [-21.314,-15.08,-7.617,2.512,8.363])element('pine',x,-75.841,.516,.516,10.421-x*.095)
}

export function ribaltaPlan(map,obstacles,eurosol){
 if(map.buildings[15096]?.p[0][0]!==-252.2||!eurosol?.annex)return
 const props=[],dining=[],shades=[],areas=[]
 const {join,guests}=diners()
 function focus(name){
   const o=ribaltaSites[name]
   const q=(x,z,a=0)=>{const r=offset(o,x,z);r[2]+=a;return r}
   const area=(x,z,w,d)=>areas.push({p:footprint(q(x,z),w,d)})
   const solid=(p,kind)=>obstacles.push({p,ribalta:kind})
   const element=(kind,x,z,w,d,h,a=0)=>{
     const p=q(x,z,a)
     props.push({name,kind,p,w,d,h,x,z,a})
     solid(footprint(p,w,d),kind)
   }
   const palm=(x,z,h)=>element('palm',x,z,.56,.56,h)
   const hedge=(x,z,w,d,h)=>element('hedge',x,z,w,d,h)
   const sun=(x,z,size,kind)=>{
     shades.push({name,x,z,size,kind})
     solid(footprint(q(x,z),.12,.12),'parasol')
   }
   return {area,element,palm,hedge,sun}
 }
 function meal(venue,origin,x,z,y,palette){
   const q=offset(origin,x,z),i=dining.length
   dining.push({venue,origin,x,z,y,palette,q})
   // A table on the deck must not block the walkway beneath.
   if(y<1)obstacles.push({p:footprint(q,1.04,2.067),ribalta:'table'})
   if(i%3!==1)join(venue,origin,q,y+.51,.747,9.23,12.09,false,i%4===0?-1:0)
   if(i%5!==2)join(venue,origin,q,y+.51,.747,12.49,16.28)
   if(i%3!==0)join(venue,origin,q,y+.51,.747,19.74,23.21)
 }
 camping(focus)
 const garage=eurosol.annex[1].origin
 for(const [x,z,w,l] of [[-5.684,4.25,11.34,.238],[-5.684,8.769,11.34,.238],[-12.14,6.51,2.054,4.743]])
   obstacles.push({p:footprint(offset(garage,x,z),w,l),ribalta:'garage'})
 areas.push({p:footprint(offset(garage,-5.864,6.535),13.566,5.313)})
 const white='#fbfaf3',bark='#875738',ink='#303237',slat='#b67a46'
 const straw=[bark,'#70513b',white],dark=[ink,ink,slat],silver=[white,'#8e8f82',white]
 const {origin,deck}=eurosol.annex[0]
 for(const z of [-10.886,-7.13,-4.25,-1.23])meal('hula-hula-bar',origin,-7.391,z,deck,dark)
 for(const z of [2.993,5.79,8.48,11.331,16.836])meal('casa-sergio',origin,-7.286,z,deck,straw)
 {
   const {area,palm,element,hedge}=focus('montemar')
   area(0,11.5,23,27)
   for(const k of [-1,1]){
     palm(k*5.49,7.49,11.01+k*1.08)
     hedge(k*4.45,12.103,1.13,16.516,.915)
     hedge(k*8.46,7.55,3.18,7.71,1.34)
     for(const z of [5.478,12.511,19.56])element('globe',k*3.387,z,.11,.11,2.885)
     element('rail',k*2.569,4.379,.092,8.586,.887)
   }
   element('shopsign',-3.59,21.21,.183,.193,3.338)
 }
 {
   const {area,element,palm,hedge,sun}=focus('lucuma')
   area(4.55,12.03,29.03,28.28)
   const zList=[4.273,8.544,12.815]
   for(const z of zList){
     sun(-3.941,z,1.973,'reed')
     for(const x of [-5.112,-2.733])meal('lucuma-beach',ribaltaSites.lucuma,x,z,.074,straw)
   }
   element('timber',-3.823,15.383,6.142,.103,.974)
   element('timber',-6.913,8.781,.112,13.27,.974)
   for(const z of [3.272,7.644,11.839])element('timber',-.771,z,.111,3.116,.954)
   hedge(-8.069,8.77,1.597,17.4,1.821)
   hedge(-4.171,16.326,8.3,1.13,.792)
   palm(3.876,5.47,8.71)
   hedge(4.229,10.664,1.308,5.91,.714)
   hedge(12.59,6.13,1.685,10.15,.84)
   for(let i=0;i<6;i++)element('plume',-.82-i*1.39,17.128,.48,.483,1.43+.06*(i%3))
   for(const k of [-1,1])element('stone',8.393+k*2.993,17.607,.439,8.722,.777)
   element('sign158',11.514,21.709,.41,.42,1.716)
   palm(14.989,15.563,10.37)
 }
 {
   const {area,element,hedge,palm}=focus('azulmar')
   area(0,11.15,32,25.24)
   for(const k of [-1,1]){
     element('cream',k*8.992,21.189,12.164,.432,.731)
     element('cream',k*14.943,10.658,.406,20.86,.763)
     element('pier',k*2.836,21.269,.644,.716,1.195)
     element('box',k*10.389,6.398,3.911,1.183,.397)
     palm(k*10.464,13.887,8.963)
     hedge(k*13.438,12.86,1.48,15.41,1.2)
   }
   element('pharmacy',-9.553,21.042,.193,.183,4.62)
 }
 {
   const {area,element,palm,hedge}=focus('tele')
   area(.63,9.61,24,20.5)
   for(const x of [-5.167,-2.691,2.789,5.055])
     for(const z of [3.868,7.127])meal('tele-y-salva',ribaltaSites.tele,x,z,.065,silver)
   for(const k of [-1,1]){
     for(const z of [1.32,5.514,9.795])element('arbour',k*6.489,z,.149,.153,3.19)
     element('lattice',k*4.217,10.141,4.389,.177,2.316)
     element('box',k*4.267,11.037,4.41,1.187,.414)
     hedge(k*7.557,6.722,1.282,13.223,1.38)
     element('box',k*5.907,16.93,6.364,.871,.523)
     hedge(k*8.783,14.755,.86,4.496,1.17)
   }
   palm(-5.116,14.195,11.826)
   element('placard',2.241,16.474,.81,.548,1.424,-.27)
 }
 {
   const {area,element,hedge}=focus('autoservicio')
   area(1.11,4.487,14.17,11.92)
   for(const k of [-1,1]){
     hedge(k*3.274,3.559,1.093,5.81,.831)
     element('oleander',k*3.272,6.665,1.452,1.434,2.623)
     element('timber',k*4.46,7.31,4.72,.132,1.317)
     element('pier',k*2.171,7.267,.373,.435,1.735)
   }
 }
 {
   const {area,element,palm,hedge}=focus('florida')
   area(-2.87,-6,57,24)
   for(const [x,z,h] of [[-11.921,-.277,12.427],[10.322,-2.144,10.312],[19.457,-3.19,9.858]])palm(x,z,h)
   for(const [l,r] of [[-44.27,-15.983],[-10.731,-7.033],[7.126,12.162],[18.329,19.299]]){
     element('latticeWall',(l+r)*.5,.345,r-l,.291,1.817)
     for(const u of [l,r])element('gateLamp',u,.345,.479,.537,2.487)
   }
   for(const k of [-1,1])hedge(15.278+3.611*k,-9.41,1.187,17.347,1.239)
   element('barrier',15.242,-2.733,6.102,.184,.959)
   element('gate',-14.155,.271,3.503,.184,2.033)
   for(let j=0;j<3;j++)meal('camping-florida',ribaltaSites.florida,-8.612+j*2.44,-23.953,.047,silver)
 }
 {
   const {area,element,palm,sun}=focus('trinimar')
   area(3.955,14.282,31.642,32.45)
   for(const x of [-6.514,-3.99,-1.439,1.034,6.561,9.026])
     for(const z of [2.515,5.931])meal('servigroup-trinimar',ribaltaSites.trinimar,x,z,.087,silver)
   for(const x of [-5.279,-.202,7.81])sun(x,4.154,2.286,'square')
   for(const x of [-6.117,-2.943,.408,7.836])element('box',x,8.176,2.504,.665,.517)
   for(const [x,z,a] of [[-7.529,9.047,.18],[-3.013,8.99,.117],[.274,11.38,-1.45],[.513,14.212,-1.519],[1.489,17.146,-1.111],[-6.691,26.101,2.919],[-2.613,26.722,2.99],[1.206,25.75,-2.63]]){
     element('lounger',x,z,1.95,.731,.313,a)
   }
   for(const [x,z] of [[.865,12.679],[-4.562,26.556]])sun(x,z,1.436,'pale')
   for(const [x,z] of [[5.965,10.921],[5.791,20.492],[6.269,26.382]])element('pair',x,z,.167,.167,3.131)
   for(const [x,z] of [[-7.185,28.73],[4.973,31.12]])palm(x,z,10.3)
   element('glass',2.693,17.514,.089,15.428,1.067)
   element('glass',-1.742,28.517,10.783,.092,1.067)
 }
 const green=buildingIndex(areas)
 const reserved=(x,z)=>z>2060&&z<2874&&x> -458&&x<80&&green(x,z,.715)
 return {props,dining,shades,guests,reserved,annex:eurosol.annex}
}
