import {bed,leaf,post} from './huecos.js'

const stone='#fffcf4',charcoal='#444445',edge='#363337'
const pier=(u,w,h=2.444)=>[u,w,h,stone,null,'filetes']
const base={plot:5883,wall:[.526,.215,stone],top:[1.671,'simple',charcoal,2.284],noRim:true}
const dark=(u,w,d)=>leaf(u,w,2.183,charcoal,'puntas',{recess:.239,back:'#676664',apron:[.489,charcoal],
 mid:[.862,.032,edge],pad:[d,'#d7cabe'],repeat:w>2?2:1,handle:w<2})

// Eight chords approximate the cadastral arc. Keep the two gates on
// the straight runs at its ends.
const curve=[[-543.1,117.6],[-543.7,116.8],[-544.7,115.8],[-545.6,114.5],[-546.1,112.7],
 [-546.1,111.2],[-545.7,109.8],[-545.2,108.6],[-544.1,107.3]]
const motor=[-539.6,118],mouth=Math.hypot(3.5,.4)
const band=(x,w)=>[x,w,.38,.883,'rombos',edge,.218]
const unit=curve.slice(1).map(([x,z],i)=>{
 const [l,h]=curve[i],r=Math.hypot(x-l,z-h)
 return [(x-l)/r,(z-h)/r]
})
// Project a common mitre into the frame of the two adjoining chords.
// The six visible strips need no end caps between consecutive chords.
const splay=(i,j)=>{
 if(!unit[j])return 0
 const [x,z]=unit[i],[a,b]=unit[j]
 return (x*b-z*a)/(1+x*a+z*b)
}
export const curvaTramuntana=[
 {...base,id:'tramuntana-20',source:'42ak',a:curve.at(-1),b:[-544.3,100.8],barePiers:true,
   piers:[pier(.266,.532),pier(1.769,.414),pier(6.245,.515,2.483)],
   reserve:10.182,entries:[dark(1.047,1.03,8.243)],
   plainHedge:true,clipped:[[1.936,6.027,.073,2.243,.897,.503]],
   panels:[band(1.048,.968),[6.281,.336,.578,.624,null,'#eee8df',-.034]],
   beds:[bed('#e4d8c8',.464,6.322,.152,10.374)]},
 ...curve.slice(1).map((b,j)=>({
   ...base,id:'tramuntana-20-curva-'+j,a:curve[j],b,source:'42al',
   courtBend:[splay(j,j-1),splay(j,j+1),j],piers:j>0&&!(j%2)?[pier(0,.297,2.343)]:[],
   ...(j===4?{trees:[[3.477,2.681,3.356,'copa',.859]],reserve:5.688}:{}),
 })),
 {id:'tramuntana-20-umbral',plot:5883,source:'42aw',a:[-551.9,122.3],b:[-552.4,109.4],
   wall:[0,.16],steps:[6.455,2.77,2.418,.347,1,.148,3.201],
   fans:[[.372,-3.873,3.739,.915]],reserve:3.164,
   beds:[bed('#8e995f',.211,11.947,-4.975,3.192),bed('#dfd4bc',.017,12.857,-.167,3.154),
     bed('#d7cabe',4.591,8.315,-5.461,2.877)]},
 {...base,id:'tramuntana-20-cochera',source:'42aw',a:motor,b:curve[0],barePiers:true,
   piers:[pier(.162,.324),pier(mouth-.196,.392)],
   entries:[dark((mouth-.068)/2,mouth-.716,9.112)],
   panels:[band(1.077,1.36),band(2.404,1.301)],
   reserve:8.989,beds:[bed('#e4dfd1',.151,6.588,.26,8.608)]},
 {id:'tramuntana-20-costado',plot:5883,source:'42am',a:[-539.5,127.5],b:motor,wall:[1.845,.199,stone],
   top:[.418,'perforada',stone,1.277],noRim:true,shoots:[[3.987,9.183,2.041,.633,'#edd5c5']],
   piers:[post(3.622,.253,2.252,stone)]}
]

export function bentHedge({courtBend:[s,t,j],length:l,wall:[h,w,c]},{grade,at,face}){
 const y=grade(0),v=grade(l)
 const p=(d,z)=>at(s*d,y+z,d),q=(d,z)=>at(l+t*d,v+z,d)
 const panel=(d,a,b,name,tint)=>face(tint,name,p(d,a),q(d,a),q(d,b),p(d,b))
 const top=(a,b,h,name,tint)=>face(tint,name,p(a,h),q(a,h),q(b,h),p(b,h))
 panel(0,-.353,h,null,c)
 panel(w,-.353,h,null,'#d2cbbf')
 top(0,w,h,null,c)
 panel(.073,h,2.207,'simple',charcoal)
 const green=['#a3c286','#b2c573','#bec288','#d0b468'][Math.floor(j/2)]
 const d=j<5?.064:.119,a=.823,k=2.135
 panel(d,h-.079,k,'cipres',green)
 panel(a,h-.079,k,'cipres','#a8be82')
 top(d,a,k,'cipres','#c9ce7a')
 const flower=j%2===0?'#976042':'#7d643f'
 panel(.051,1.573+j%3*.093,2.169,'brotes',green)
 if(j>4)for(let k=0;k<2;k++){
   const x=(k+j%2*.125)*l*.456,u=x+l*.421,z=1.073+.219*Math.sin(j*3.1+k*1.74)
   const leaf=(w,h)=>at(w,y+(v-y)*w/l+h,.036)
   face(flower,'flores',leaf(x,z-.337),leaf(u,z-.102),leaf(u,2.117),leaf(x,2.133))
 }
}

export function bandedPier({at,face},u,y,w,h,tint){
 const p=(j,z,k=0)=>at(u+([-1,1,1,-1][j])*(w/2+k),y+z,j<2?-.023-k:w+k)
 for(let j=0;j<4;j++){
   const n=(j+1)%4
   const belt=(from,to,c,d=0,b=d)=>face(c,null,p(j,from,d),p(n,from,d),p(n,to,b),p(j,to,b))
   belt(-.186,h,tint)
   if(j!==2)for(const z of [.571,1.184,1.791,h-.176])belt(z,z+.026,edge,.006)
   belt(h-.039,h+.052,'#eee8d9',.046)
   belt(h+.052,h+.173,stone,.046,-w*.31)
 }
 face(stone,null,...[0,1,2,3].map(j=>p(j,h+.173,-w*.31)))
}
