import {gate,hedge,posts} from '../parcelasA/lindes.js'
import {bend,screen} from './perimetros.js'

const ivory='#fbf8ef',sand='#e9cfb0',leaf='#545857',sage='#c6dcba'
const stone={wall:[.461,.179,sand,'viejo'],top:[1.271,'tenis','#505645',1.291],noRim:true}
const gateA=(u,w,depth)=>gate(u,w,1.703,leaf,'simple',.129,
 {back:'#686b5c',single:true,pad:[depth,'#d7c6b5'],mid:[.551,.099,leaf]})
const pair=(u,w)=>[u-w/2-.192,u+w/2+.192].map(x=>[x,.364,1.812,'#e1c4a0',ivory])
const corner=[-706.1,-302.208],west=[-706.4,-306.1],east=[-695.4,-314.9],join=[-689.2,-312.7]
export const terramarSetos=[
 // 32bh is dated 2018 and shows a transverse screen. Model the
 // private frontage only. Its continuation across the right of way
 // needs a current photograph and a decision by the street survey.
 {id:'terramar-calado',source:'32b',plot:6220,a:[-723.3,-303.08],b:corner,
   wall:[1.019,.228,ivory],top:[1.058,null,ivory],doubleLoops:true,piers:posts(.121,17.101,4,.258,2.185,ivory,ivory),
   bands:[[.105,17.12,1.516,.066,ivory,.019,.19]],reserve:11.264,
   trees:[[5.844,4.271,5.673,'copa',1.041],[9.787,5.296,5.681,'copa',1.213]]},
 {...hedge('terramar-lateral',6220,'32bf',corner,west,2.236,.882),reserve:7.7},
 ...bend('terramar-oeste',6220,'32bf',[west,[-704.3,-307],[-702.6,-308.6],[-701.4,-310.8],[-701,-312.3]],
   stone).map(row=>({...row,
    ...screen([[0,Math.hypot(row.a[0]-row.b[0],row.a[1]-row.b[1])]],2.116,.617,.158)})),
 {id:'terramar-salmon',source:'32bf',plot:6220,a:[-701,-312.3],b:[-704.566,-360],...stone,
   reserve:11.286,yard:22364,keepKerb:true,
   entries:[gateA(6.719,3.187,4.331),gateA(29.33,3.21,4.217)],
   piers:[...pair(6.719,3.187),...pair(29.33,3.21)],
   ...screen([[0,4.919],[8.503,27.522,2.33],[31.112,47.793]],2.092,.711,.142),
   vines:[[1.965,4.178,2.191,'#b64461',.394]],trees:[[11.956,3.656,5.661,'copa',.943]]},
 {id:'terramar-claro',source:'32bf',plot:6221,a:[-698.659,-360],b:east,...stone,
   top:[1.263,'esparto','#c7b6a5',1.116],reserve:10.345,yard:22384,keepKerb:true,
   entries:[gateA(11.393,2.8,5.518),gateA(33.131,3.072,7.672)],
   piers:[...pair(11.393,2.8),...pair(33.131,3.072)],
   ...screen([[0,9.688],[12.982,31.388,1.961],[34.821,45.142,1.324]],1.867,.471,.228,.21,sage),
   trees:[[40.427,3.421,6.123,'copa',1.312],[20.358,3.893,4.348,'copa',1.162]]},
 ...bend('terramar-este',6221,'32bf',[east,[-695.1,-313.9],[-694.2,-312.9],[-692.9,-312.4],join],stone),
 {...hedge('terramar-piscina',6221,'32c',join,[-688.4,-303.3],2.425,.672),reserve:2.748},
 {...hedge('terramar-frente',6221,'32bg',[-687.45,-301.261],[-669.675,-300.359],2.558,1.133),reserve:16.465,
   trees:[[1.292,14.438,5.083,'copa',.932],[12.521,14.451,4.886,'copa',1.035]]}
]

// Elongated concrete links in two courses, with the waist at
// half height. They are open to light, solid at the plot boundary.
export function doubleLoops(row,{at,grade,face},l,r){
 const n=Math.max(2,Math.round((r-l)/.324)),step=(r-l)/n
 const [h,t,c]=row.wall,depth=t*.5
 for(let j=0;j<n;j++){
   const x=l+step*(j+.5)
   for(let k=0;k<2;k++){
     const y=grade(x)+h+.529*k
     for(const side of [-1,1]){
       const p=(u,v)=>at(x+side*step*(.194+.145*(2*u-1)**2+v*.188),y+.527*u,depth)
       for(let m=0;m<3;m++)face(c,null,p(m/3,0),p(m/3,1),p((m+1)/3,1),p((m+1)/3,0))
     }
   }
 }
}
