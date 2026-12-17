import {porchCatalog} from './porchRows.js'
import {pitched} from './patioRows.js'

const wall={turina:'#fffbee',machado:'#faf7eb',cajal:'#fcf8f0',ferro:'#ebbe8e'}
const clay={turina:'#bc6544',machado:'#bd684a',cajal:'#ecdfce',ferro:'#bd805e'}
const local=([x,z,a],[u,v])=>[(u-x)*Math.cos(a)-(v-z)*Math.sin(a),(v-z)*Math.cos(a)+(u-x)*Math.sin(a)]

// Segment indices stay local to each footprint. The upper floor of a
// porch may be part of the main body, or a second polygon of its own.
function spans({index,site,mirror,parts},p,i){
 const result={}
 const main=i===index
 for(let k=0;k<p.length;k++){
   const [[x,z],[u,v]]=[p[k],p[(k+1)%p.length]]
   if(x-u<1.155||x-u<4*Math.abs(z-v))continue
   const middle=(z+v)/2
   if(middle<({turina:-12,machado:-9.65,ferro:-10.82,cajal:-7.9})[site])continue
   if(site==='cajal'){
     if(k!==(main?3:1))continue
     result[k]=main===(mirror<0)?'ramp':'steps'
   }else if(site==='ferro'){
     if(main&&middle> -8.7)result[k]='bay'
     if(parts[0]===i)result[k]='window'
     if(parts[1]===i)result[k]='door'
     if(main&&middle< -8.7)result[k]='upper'
   }else if(main)result[k]='upper'
   else if(site==='turina')result[k]=x-u>3?'arches':'portico'
   else if(i===8630||i===8639&&middle> -4)result[k]='shutter'
   else result[k]=i===8663?'upper':'lattice'
 }
 return result
}

export function verandaFinishes(map,buildings,fronts){
 const records=fronts.verandas=new Map()
 for(const home of porchCatalog(map).values()){
   const {site,index,order,mirror,frame,parts}=home
   const body=wall[site],roof=clay[site]
   for(const i of [index,...parts]){
     const b=buildings[i],front=fronts.get(b)
     if(!b||Object.values(front||{}).some(f=>!f.module||f.plate!=null||f.stores))continue
     const p=b.p.map(q=>local(frame,q))
     const links=spans(home,p,i)
     const cover={body,roof}
     if(i===index&&(site==='turina'||site==='machado')){
       const ridge=pitched(p,site,order)
       if(ridge)cover.ridges=[ridge]
     }
     records.set(b,{site,order,mirror,main:i===index,links,cover})
   }
 }
}
