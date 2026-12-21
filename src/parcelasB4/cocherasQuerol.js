import {leaf} from './huecos.js'

// Both stretches lack a BU but do not lead to another street. In 41gg
// we can see over the seamed wall. 41gh and the orthophoto show a roof
// across the second plot. Stay inside the four measured CP extremities.
const grille=(u,w,y,h)=>[[u,w,h,y,null,'#5e5a56'],[u,w-.034,h-.05,y+.03,'barras','#e8e4d7',-.047],
 [u,w+.093,.059,y-.036,null,'#ada79d',-.073]]
const white='#f7f5eb',rust='#675245',steel='#a7a5a2'
export const bajaQuerol=[
 {id:'querol-patio-24',source:'41gg',plot:5559,a:[-868.5,50.8],b:[-867.9,45.1],
   wall:[3.146,.382,'#f5f2eb','viejo',rust],
   entries:[leaf(1.803,2.786,2.347,'#ad7962','chapaVertical',{recess:.299,head:true}),
     leaf(4.235,.994,2.051,'#87827b','lisa',{recess:.161,head:true})],
   bands:[[0,5.731,3.156,.098,'#97664b',-.014,.313]],
   panels:[[4.111,.131,.039,1.116,null,'#463c39',.148]]},
 {id:'querol-36',source:'41gh',plot:5522,a:[-877.1,132.8],b:[-876.1,122.7],
   wall:[3.402,.371,white],sheetBack:[[-897.5,131.3],[-896.5,121.1]],
   entries:[leaf(5.185,3.041,2.94,'#ccc8bf','chapaVertical',
     {recess:.306,head:true,mid:[2.68,.243,'#463f38']})],
   panels:[...grille(2.023,1.116,1.661,1.138),...grille(8.349,1.181,1.519,1.257),
     [5.188,3.018,.229,2.676,'barras',steel,.224],[5.19,.051,2.651,.034,null,steel,.277]],
   bands:[[.056,10.104,3.267,.067,'#bdb8ae',-.089,.171]]}
]

// The front is rendered by boundary(), including the garage recess.
// Splay the sides to follow the plot instead of extending a rectangle
// into the next house. No floor or back faces behind the sheet metal.
export function garageFootprint({point,length,wall,sheetBack:[l,r]}){
 const d=wall[1]
 return [point(0,d),point(length,d),r,l]
}
export function corrugatedRoof(row,{face,grade,at}){
 const {length,wall}=row
 const y=grade(0)+wall[0],h=grade(length)+wall[0],fall=.231
 const offset=([x,z],k)=>[x,k,z]
 const [,,r,l]=garageFootprint(row)
 const corners=[at(0,y),at(length,h),offset(r,h+fall),offset(l,y+fall)]
 const lift=([x,k,z],d)=>[x,k+d,z]
 for(let j=1;j<=3;j++){
   const a=corners[j],b=corners[(j+1)%4]
   face(wall[2],null,lift(a,-4),lift(b,-4),b,a)
 }
 const [a,b,c,d]=corners
 const edge=(q,p,t)=>q.map((v,k)=>v*(1-t)+p[k]*t)
 for(let j=0;j<4;j++){
   const u=j/4,v=(j+1)/4
   face('#eeebe3','chapaVertical',edge(a,b,u),edge(a,b,v),edge(d,c,v),edge(d,c,u))
 }
 const p=at(0,y-.033,-.227),q=at(length,h-.033,-.227)
 face('#dfdfdb','chapaVertical',p,q,b,a)
 face('#bbb7ae',null,lift(p,-.066),lift(q,-.066),q,p)
}
