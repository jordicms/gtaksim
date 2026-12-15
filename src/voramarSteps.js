import {offset,footprint} from './ratlla.js'

// El mismo cálculo da la cota de cada huella a la malla, los peatones, las
// suelas del personaje y la cámara. Las dos escaleras llegan al mismo porche.
export function porchPlan(sites,height,obstacles){
 const p=sites.voramar,datum=height(p[0],p[1])
 const deck=1.347,front=19.382,run=3.568,n=8,edge=front-run
 const stairs=[{x:-15.091,w:1.955},{x:-10.142,w:2.782}]
 const wall=(x,z,w,d,a=0)=>obstacles.push({p:footprint([ ...offset(p,x,z).slice(0,2),p[2]+a],w,d),nord:'porch'})
 for(const stair of stairs){
   const {x,w}=stair
   const bottom=height(...offset(p,x,front).slice(0,2))+.033-datum
   stair.rise=j=>bottom+(deck-bottom)*j/n
   for(const k of [-1,1])wall(x+k*.448*w,front-run/2,.196,run+.156)
 }
 wall(-16.024,14.021,.151,3.966)
 wall(-10.925,12.119,10.168,.246)
 wall(-5.964,14.864,.129,5.854)
 wall(-7.329,17.716,2.786,.246)
 wall(-8.825,16.743,.196,2.254)
 wall(-12.795,14.917,2.342,1.828)
 wall(-12.795,15.913,2.485,.254)
 for(let i=0;i<3;i++)wall(-10.729+2.251*i,14.995,.193,.193)
 const cos=Math.cos(p[2]),sin=Math.sin(p[2])
 function pavement(x,z){
   if(x< -22||x> -1||z> -1694||z< -1711)return 0
   const u=(x-p[0])*cos-(z-p[1])*sin,t=(z-p[1])*cos+(x-p[0])*sin
   if(u< -16.077||u> -5.873||t<12.033||t>front)return u> -17.45&&u< -6.21&&t>8.283&&t<21.693?.033:0
   if(t<=edge||t<=17.756&&u>=-8.843)return datum+deck-height(x,z)
   const stair=stairs.find(s=>Math.abs(u-s.x)<=s.w/2)
   if(!stair)return 0
   const j=Math.min(n,Math.floor((front-t)*n/run)+1)
   return datum+stair.rise(j)-height(x,z)
 }
 return {stairs,datum,front,edge,run,deck,n,pavement}
}
