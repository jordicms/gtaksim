import {edgeMark} from './rowHomes.js'

// Grey door and garage, alternating sliding panels, then the chamfer.
// Never replace a measured street plaque or a shop on a later survey.
const faces=[
 [7,1489185629,2,'garage'],[9,2608955685,5,'north'],
 [11,1029209893,2,'corner'],[12,1932293918,5,'avenue']
]
export function gualHomes(buildings,fronts){
 const b=buildings[17429]
 if(!b||faces.some(([i,hash])=>edgeMark(b,i)!==hash))return
 const row={...fronts.get(b)}
 for(const [i,seed,bays,part] of faces){
   if(row[i]?.stores)continue
   const module={type:'screens',part,bays,entry:0,light:true}
   row[i]={kind:'dwelling',style:'portal',side:-1,reach:.86,seed,...row[i],house:'white',tint:white,module}
 }
 fronts.set(b,row)
}
const white='#fbfaf5',dark='#292e33',steel='#787e82',glass='#78929f',yellow='#eeab26',red='#b73335'
// Same panel position and colour in the baked silhouette and the near
// geometry. Adjacent bays share a guide rail, but open independently.
function shutter(part,j,floor){
 if(!floor&&part==='garage'||part==='corner')return
 const i=(j*5+floor*3+(part==='avenue'?1:0))%8
 if(i===2||i===5||!floor&&j===0)return
 return [i%3===0?red:yellow,(i%2?.5:-.5)*.49,i===4?.42:.335]
}
export function screenPane(surface,point,{module:{part,bays}},floor,j,low,top){
 const h=top-low
 const quad=(x,y,w,t,z,c)=>surface.quad(
   point((j+x)/bays,low+y*h,z),point((j+x+w)/bays,low+y*h,z),
   point((j+x+w)/bays,low+(y+t)*h,z),point((j+x)/bays,low+(y+t)*h,z),c)
 const garage=!floor&&part==='garage',y=floor?.115:.033
 quad(0,0,1,1,.012,white)
 quad(.034,y,.932,.869-y,.021,dark)
 if(garage&&j===1){
   quad(.056,.05,.888,.799,.032,'#6c7378')
   for(let i=0;i<10;i++)quad(.057,.104+i*.071,.886,.008,.044,'#434951')
   return
 }
 for(let k=0;k<2;k++){
   quad(.093+k*.421,y+.025,.393,.794-y,.032,k?'#43515d':'#54626c')
   quad(.093+k*.421,y+.027,.393,.226,.041,glass)
 }
 const shade=shutter(part,j,floor)
 if(shade)quad(.5+shade[1]-shade[2]*.5,y,shade[2],.861-y,.052,shade[0])
}
// The skyline uses only vertex colours and window counts. A zero UV
// suppresses its generic windows on the narrow, painted panels.
export function distantScreens(surface,face,a,b,bottom,top){
 const {levels,module:{bays,part}}=face
 const layer=(u,y,v,h,c,t)=>{
   const dx=b[0]-a[0],dz=b[1]-a[1],out=t/Math.hypot(dx,dz)
   const pos=(k,m)=>[b[0]-dx*k+dz*out,bottom+(top-bottom)*m/levels,b[1]-dz*k-dx*out]
   surface.quad(pos(u,y),pos(v,y),pos(v,h),pos(u,h),c,0,0)
 }
 for(let f=0;f<levels;f++){
   layer(.006,f+.115,.994,f+.881,'#465661',.077)
   for(let j=0;j<bays;j++){
     const shade=shutter(part,j,f)
     if(!shade)continue
     const [c,u,width]=shade,x=j+.5+u
     layer((x-width*.5)/bays,f+.115,(x+width*.5)/bays,f+.866,c,.157)
   }
 }
}
export function screenTrim(slab,{module:{bays,part},levels},length,h){
 const w=length/bays,level=h/levels
 for(let f=0;f<levels;f++){
   const y=f*level,d=part==='corner'||part==='garage'&&f?.795:.21
   slab(white,0,y+level*.931,.144,length,level*.136,.288)
   if(f){
     slab(white,0,y+.136,d/2,length,.312,d+.037)
     slab(dark,0,y+1.179,d,length,.053,.054)
     slab(glass,0,y+.724,d-.012,length,.817,.035)
     for(let i=0;i<=2*bays;i++)slab(steel,(i/(2*bays)-.5)*(length-.043),y+.742,d+.025,.043,.921,.044)
     if(d>.5)for(const k of [-1,1])slab(dark,k*(length/2-.034),y+1.179,d*.5,.05,.054,d)
   }
   for(let j=0;j<bays;j++){
     const x=(j+.5)*w-length*.5
     if(!f&&part==='garage'&&j===1){
       for(let i=0;i<10;i++)slab('#444b51',x,y+level*(.663+i*.02),.096,w*.878,.031,.083)
       continue
     }
     slab(dark,x,y+level*.48,.067,.067,level*.754,.06)
     const shade=shutter(part,j,f)
     if(!shade)continue
     const [c,u,width]=shade,a=x+u*w
     slab(c,a,y+level*.491,.114,w*width,level*.744,.094)
     for(let i=0;i<=4;i++)slab(c,a+w*width*(i*.25-.5),y+level*.491,.159,.031,level*.745,.042)
     slab(dark,a-w*width*.36,y+1.37,.193,.026,.26,.054)
   }
 }
}
