import {bed} from './huecos.js'

// CP 5721. The game has the patio but no BU here. The footprint follows
// the IGN roof, corrected for the projecting porches. These rectangles
// define both the visible piers and the closed parts of the pedestrian map.
// Coordinates are along the Peris elevation, positive depth into the plot.
const house=[0,14.723,0,9.182]
const terrace=[8.624,14.723,6.158,9.182]
const porch=[9.33,14.723,-2.015,0]
const foot=(x,z)=>[x-.116,x+.116,z-.116,z+.116]
export const villaAzul={
 id:'villa-azul',source:'41c',plot:5721,a:[-779.82,45.21],b:[-778.49,59.873],wall:[0,.16],
 reserve:[[-787.8,39.1],[-758.6,36.5],[-756.2,66.2],[-789.7,69.2]],
 solids:[[0,terrace[0],0,house[3]],[terrace[0],house[1],0,terrace[2]],
   foot(9.59,-1.737),foot(14.435,-1.737),foot(14.457,8.872),foot(8.884,8.872)],
 beds:[bed('#929050',-.77,16.3,-7.381,9.189),bed('#d2b09a',9.01,15.224,-2.423,0),
   bed('#d8b89e',8.414,15.223,5.82,9.75),bed('#b4957c',6.024,7.526,-6.32,.293)],
 blueVilla:true
}
export function azotea({solids},{grade,at,face,plane}){
 const white='#fbfaf5',blue='#25609a',cornice='#e4d7bf',tile='#d58055'
 const y=grade(6.182,4.54)+.124,roof=y+4.067
 const wall=(c,l,r,d,h,bottom=y-1.42)=>plane(c,null,l,r,bottom,h,d)
 const side=(c,u,d,t,h,bottom=y-1.42)=>face(c,null,at(u,bottom,d),at(u,bottom,t),at(u,h,t),at(u,h,d))
 const deck=(c,l,r,d,t,h)=>face(c,null,at(l,h,d),at(r,h,d),at(r,h,t),at(l,h,t))
 const [l,r,d,t]=house,[s,,w,v]=terrace
 wall(white,l,r,d,roof)
 wall(white,l,s,t,roof)
 wall('#e1e2d9',s,r,w,roof)
 side(white,l,d,t,roof)
 side(white,r,d,w,roof)
 side(white,s,w,v,roof)
 deck('#deab84',l,r,d,t,roof)
 const p=5.269,q=8.734
 const light=(x,width,z,lo,hi,name='mallorquina')=>{
   const sign=z<1||z===p?-1:1
   plane(cornice,null,x-width/2-.078,x+width/2+.078,y+lo-.068,y+hi+.084,z+sign*.026)
   plane(blue,name,x-width/2,x+width/2,y+lo,y+hi,z+sign*.047)
 }
 for(const u of [1.341,3.546,5.294,12.784])light(u,1.04,0,1.167,2.52)
 light(7.352,1.296,0,.036,2.604,'portal')
 light(10.73,1.274,0,.069,2.514,'portal')
 light(7.28,1.358,t,.028,2.619,'portal')
 light(4.391,1.023,t,1.17,2.512)
 light(10.894,1.68,w,.094,2.628,'galeria')
 // Porches are open at the sides. No bottom or internal faces on posts.
 for(const [a,b,p,q]of solids.slice(2)){
   const h=p<0?y+2.807:y+3.16
   for(const z of [p,q])wall(white,a,b,z,h)
   for(const x of [a,b])side(white,x,p,q,h)
 }
 wall(white,s,r,t,roof,y+3.011)
 side(white,r,w,t,roof,y+3.011)
 deck('#ddd6c8',s,r,w,t,y+3.011)
 // Single tile skins with a real fascia at the eave.
 for(const [a,b,z,back,h]of [[porch[0]-.121,r+.166,-2.282,.063,2.766],[6.282,8.387,-.744,.044,2.843],[6.097,8.44,t+.75,t-.04,2.871]]){
   const n=Math.ceil((b-a)/1.815),edge=y+h
   for(let j=0;j<n;j++){
     const u=a+(b-a)*j/n,x=u+(b-a)/n
     face('#f4ba8a','tejas',at(u,edge,z),at(x,edge,z),at(x,edge+Math.abs(z-back)*.284,back),at(u,edge+Math.abs(z-back)*.284,back))
   }
   wall(tile,a,b,z,edge+.016,edge-.124)
 }
 for(const z of [d-.047,t+.047])wall(cornice,l-.041,r+.041,z,roof+.097,roof-.084)
 // The second level is a lantern, not another full floor. Four tile
 // slopes close at one apex. Its window faces the blue gates on Elíes.
 const a=4.773,b=8.318,high=roof+2.538
 for(const z of [p,q])wall(white,a,b,z,high+.075,roof)
 for(const x of [a,b])side(white,x,p,q,high+.075,roof)
 light(6.513,1.125,q,4.547,6.109,'media')
 light(6.516,1.089,p,4.556,6.118,'media')
 const peak=at((a+b)/2,high+.921,(p+q)/2)
 const eaves=[[a-.218,p-.21],[b+.218,p-.21],[b+.218,q+.21],[a-.218,q+.21]]
 for(let j=0;j<4;j++){
   const [x,z]=eaves[j],[u,v]=eaves[(j+1)%4]
   const A=at(x,high+.074,z),B=at(u,high+.074,v)
   face('#b36742',null,at(x,high-.034,z),at(u,high-.034,v),B,A)
   face('#ffca96','tejas',A,B,peak,null)
 }
}
