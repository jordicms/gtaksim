import {courtyardLand,shoppingCourts,ribaltaGalleries,senillarCourt} from './arcades.js'
import {diners} from './diners.js'
import {footprint,offset} from './ratlla.js'
import {collides} from './geo.js'

// The centre at 135 has been demolished. Leave room both for the
// north-west diagonal path and the link behind the works to Villalmar.
export const siteBoundary=[[1886.1,9.78],[1953.2,9.78],[1953.2,25.58],[1901.66,37.53]]

// Align the terrace walls with the restaurants, not with the bend in
// the avenue at the two branches of Carrer del Palmeral. X points out to
// sea, Z to the south. The same coordinates drive rendering and contacts.
export const frontages={
 villalmar:[-186.36,1977.43,.217],belumar:[-174.03,2026.55,.222],
 sanLuis:[-215.65,1933.8,.2258117],market:[-226.35,1919.7,.18717694],
 onAir:[-238.2,1889.8,-.3456],pinguins:[-203.15,2074.6,-.289271],
 bocaPez:[-201.2,1840.2,.26212]
}
function terraces(courts,fixture){
 const {guests,join}=diners()
 for(const {origin,seats,number,floor} of courts){
   for(const [j,q] of seats.entries()){
     const venue=number===124?(j===2?'tacos-3-mexicanos':'el-punto'):
       number===138?(j<2?'angelo-eurosol':'los-jijonencos-ferrandis-salvador'):
       j===0?'stivan':j>7?'iberian-kebab':'la-goldonera'
     if(number===140&&[0,1,6].includes(j))continue
     const cold=number===138
     join(venue,origin,q,floor+.576,.747,cold?15.73:j===0?8.23:11.82,cold?22.67:j===0?13.27:16.48)
     if(!cold&&j>0&&j%3!==0)join(venue,origin,q,floor+.576,.747,19.58,23.44)
   }
 }
 const rails=[],floors=[],tables=[],arches=[],trees=[],posts=[]
 function rail(name,x,a,b,type){
   const q=offset(frontages[name],x,(a+b)/2)
   rails.push({q,l:b-a,type})
   fixture('rail',q,.25,b-a)
 }
 function slab(name,start,end,x,width){
   const q=offset(frontages[name],x+width/2,(start+end)/2)
   floors.push({q,w:width,l:end-start,p:footprint(q,width,end-start),name})
 }
 function table(name,x,z){
   const q=offset(frontages[name],x,z),i=tables.length
   fixture('table',q,1.05,1.97)
   tables.push({q,name})
   const venue=name==='pinguins'?'pinguin-s':name
   if(i%4!==1)join(venue,q,q,.72,.747,i%3===0?10.88:12.48,16.56)
   if(i%3!==2)join(venue,q,q,.72,.747,19.65,23.13)
 }
 function postsAt(name,x,line,kind){
   for(const z of line){
     const q=offset(frontages[name],x,z)
     posts.push({q,kind})
     fixture('post',q,.147,.147)
   }
 }
 function tree(name,x,z,h,kind){
   const q=offset(frontages[name],x,z)
   trees.push({q,h,kind})
   fixture('tree',q,.54,.54)
 }
 slab('villalmar',-21.64,6.26,-.04,5.83)
 slab('villalmar',6.26,19.86,-.04,3.18)
 rail('villalmar',0,-21.59,1.47,'stone')
 rail('villalmar',0,4.76,19.87,'stone')
 for(const z of [1.52,4.72]){
   const q=offset(frontages.villalmar,0,z)
   arches.push(q)
   fixture('arch',q,.55,.497)
 }
 postsAt('villalmar',.375,[-21.45,-16.13,-10.81,-5.49,-.17],'villa')
 for(const z of [-19.68,-16.73,-13.78,-10.83,-7.88,-4.93,-1.98])table('villalmar',2.52,z)
 tree('villalmar',1.81,15.92,5.47,'pine')
 tree('villalmar',2.13,18.86,7.92,'palm')
 slab('belumar',-15.35,-8.81,.94,3.77)
 slab('belumar',-8.81,7.75,.94,6.84)
 slab('belumar',7.75,31.43,1.916,8.52)
 rail('belumar',.957,-15.47,-1.36,'wave')
 rail('belumar',.957,1.36,8.36,'wave')
 rail('belumar',1.96,11.27,31.39,'slat')
 postsAt('belumar',1.147,[-15.17,-10.72,-6.27,-1.82,1.88,5.02,8.16],'blue')
 postsAt('belumar',2.18,[11.61,16.48,21.35,26.22,31.09],'white')
 postsAt('belumar',10.063,[11.61,21.35,31.09],'white')
 for(const z of [-13.84,-10.95,-7.73,-4.75,6.96])table('belumar',2.96,z)
 for(const x of [4.1,8.037])for(const z of [13.23,16.36,19.49,22.62,25.75,28.88])table('belumar',x,z)
 tree('belumar',1.72,-6.96,8.21,'palm')
 tree('belumar',2.33,4,6.73,'pine')
 tree('belumar',5.78,10.36,9.1,'palm')
 tree('belumar',6.12,16.95,10.84,'palm')
 slab('pinguins',-4.39,4.39,0,3.05)
 for(const [a,b] of [[-4.38,-1.17],[1.17,4.38]])rail('pinguins',2.93,a,b,'timber')
 for(const z of [-2.84,2.84])table('pinguins',1.66,z)
 return {floors,rails,arches,tables,trees,posts,guests}
}


// From the high-rise at 134 the path runs at an angle to the avenue.
// The wall has a break at each entrance. Do not send a customer across
// the private garden to get to the outlet or around the salon.
function gardens(at,fixture,terraces){
 const {trees}=terraces
 const runs=[]
 for(const [a,end,d,type] of [
   [1881.16,1891.46,-8.19,'garden'],[1895.14,1898.88,-8.19,'outlet'],
   [1901.28,1906.1,-8.19,'garden'],[1906.1,1909.88,-8.19,'shade'],
   [1824.82,1839.45,8.068,'bamboo'],[1842.64,1848.12,8.068,'bamboo']
 ]){
   const f=at(a,d),g=at(end,d)
   const q=[(f[0]+g[0])/2,(f[1]+g[1])/2,Math.atan2(g[0]-f[0],g[1]-f[1])]
   const l=Math.hypot(f[0]-g[0],f[1]-g[1])
   runs.push({q,l,type})
   fixture('wall',q,.3,l)
 }
 const addTree=(q,h,kind='palm')=>{
   fixture('tree',q,.573,.575)
   trees.push({q,h,kind})
 }
 for(const [x,z,h] of [[6.66,-3.47,11.02],[4.36,5.072,6.12],[13.74,9.12,10.94]])
   addTree(offset(frontages.onAir,x,z),h)
 for(const [x,z,h] of [[-1.752,-7.775,6.71],[-3.149,-4.938,7.61],[-5.58,-3.562,5.456],
   [-5.43,2.967,6.832],[-2.63,3.951,8.252]])addTree(offset(frontages.bocaPez,x,z),h)
 const palmWalk=offset(frontages.villalmar,4.76,25.79)
 addTree(palmWalk,9.384)
 addTree(offset(frontages.villalmar,8.61,30.42),7.723)
 for(const [a,b] of [[19.87,22.038],[25.673,30.034]]){
   const q=offset(frontages.villalmar,.75,(a+b)/2)
   terraces.rails.push({q,l:b-a,type:'stone'})
   fixture('rail',q,.268,b-a)
 }
 for(const [q,x,z,w,d] of [
   [frontages.villalmar,1.195,6.203,.241,.214],[frontages.villalmar,1.195,13.607,.241,.214],
   [frontages.villalmar,.72,22.038,.548,.503],[frontages.villalmar,.72,25.673,.548,.503],
   [frontages.villalmar,1.911,22.195,2.244,.122],[frontages.villalmar,1.911,25.511,2.244,.122],
   [frontages.belumar,1.912,-1.316,1.43,.102],[frontages.belumar,1.912,1.316,1.43,.102],
   [frontages.belumar,1.928,10.899,.155,.14],
   [frontages.pinguins,1.42,-4.277,2.93,.16],[frontages.pinguins,1.42,4.277,2.93,.16],
   [frontages.market,5.659,-4.711,.194,3.664],[frontages.market,5.431,3.88,.18,2.412],
   [frontages.market,2.41,5.131,.174,.176],[frontages.market,2.41,-6.314,.174,.176],
   [frontages.bocaPez,-3.03,-5.06,5.15,3.939],[frontages.bocaPez,-4.87,3.893,4.86,2.466],
   [frontages.market,5.659,-6.314,.488,.611],[frontages.market,5.665,4.843,.546,.637],
   [frontages.market,5.875,-2.682,.255,.411],[frontages.market,4.977,7.02,3.612,1.128],
   [frontages.market,4.977,9.976,3.612,.191],
   [frontages.onAir,8.32,-3.848,7.05,3.343],[frontages.onAir,8.35,5.79,9.91,3.984],
   [frontages.onAir,13.63,9.505,3.973,2.551]
 ])fixture('garden',offset(q,x,z),w,d)
 return {runs,palmWalk}
}

// Hard landscaping and its height are shared by footsteps, the camera
// and the surface mesh. Different heights give overlapping bands an
// unambiguous upper surface, including where the paths meet each other.
function shopAprons(){
 const aprons=[]
 function slab(q,ax,bx,az,bz,color,h=.118){
   const p=footprint(offset(q,(ax+bx)/2,(az+bz)/2),bx-ax,bz-az)
   aprons.push({p,q,ax,bx,az,bz,color,h})
 }
 const {onAir:q,market,pinguins,villalmar,bocaPez}=frontages
 slab(q,0,11.42,-5.36,12.95,'#d9b795')
 slab(q,3.34,13.18,-5.279,3.571,'#91a758',.133)
 slab(q,3.34,15.92,3.581,11.524,'#879c53',.134)
 slab(q,0,14.256,-1.183,1.221,'#e3b59b',.162)
 slab(q,0,8.29,-4.88,4.905,'#cc8664',.157)
 slab(q,5.67,16.477,7.881,12.94,'#e3b59b',.154)
 slab(market,0,6.53,-6.76,9.914,'#dec1a1',.144)
 slab(pinguins,-.061,4.109,-4.607,9.874,'#e5cbaf',.128)
 slab(villalmar,.777,15.134,19.876,33.954,'#dfba91',.127)
 slab(villalmar,.123,22.871,22.151,25.49,'#eadac4',.134)
 slab(bocaPez,-7.233,0,-3.087,3.974,'#bc8d68',.126)
 for(const s of [-1,1])slab(bocaPez,-7.624,0,-.896+s*1.053,-.826+s*1.053,'#ecd9b3',.145)
 return aprons.sort((a,b)=>b.h-a.h)
}

export function eurosolPlan(avenue,obstacles,height){
 const {at}=avenue
 const courts=shoppingCourts(height,obstacles),annex=shoppingCourts(height,obstacles,ribaltaGalleries)
 const [surf]=shoppingCourts(height,obstacles,[senillarCourt])
 const land=courtyardLand([...courts,...annex,surf])
 const site=siteBoundary.map(([t,d])=>at(t,d).slice(0,2))
 obstacles.push({p:site,eurosol:'works'})
 const fixture=(kind,q,w,l)=>obstacles.push({p:footprint(q,w,l),eurosol:kind})
 const outdoor=terraces(courts,fixture)
 const plots=gardens(at,fixture,outdoor),aprons=shopAprons()
 const pavement=(x,z)=>{
   if(z>4078&&z<4162&&x>838)return surf.pavement(x,z)
   if(z>2200&&z<2530&&x> -170&&x< -42){
     for(const c of annex){
       const y=c.pavement(x,z)
       if(y!==undefined)return y
     }
   }
   if(z<1609||z>2086||x< -258||x> -134)return
   if(z>1953&&outdoor.floors.some(f=>collides(f.p,x,z,0)))return .144
   if(z>1817){
     const surface=aprons.find(f=>collides(f.p,x,z,0))
     if(surface)return surface.h
   }
   for(const c of courts){
     const y=c.pavement(x,z)
     if(y!==undefined)return y
   }
 }
 const reserved=(x,z)=>z>2200&&land.near(x,z,4.7)||z>1609&&z<2086&&x> -258&&x< -135&&(
   land.near(x,z,3.8)||z>1881&&z<1958&&collides(site,x,z,2)||
   z>1813&&z<1856&&x> -218||z>1878&&z<1948&&x< -215||z>1950&&z<2087&&x> -218&&x< -145)
 return {annex,surf,courts,site,aprons,...outdoor,...plots,land,pavement,reserved}
}
