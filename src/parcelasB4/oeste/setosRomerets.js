import {screen} from '../../parcelasB3/perimetros.js'
import {leaf,post} from '../huecos.js'

// Hedges and walls on both sides of Romerets, Cremaller and Nou d'Octubre.
// Every chord runs left to right as seen from the pavement.
const beige='#dccab0',white='#f5f2ea',green='#6f8f55',cypress='#58774a'
const len=(a,b)=>Math.hypot(b[0]-a[0],b[1]-a[1])
const chain=(id,plot,source,points,spec)=>points.slice(1).map((b,j)=>
 ({id:id+'-'+j,plot,source,a:points[j],b,...spec(len(points[j],b),j)}))

// CP 5313. A rendered wall and one clipped cypress screen behind it. The
// vehicle entrance is set back from the first bend, between two palms.
const entrance=leaf(7.313,3.387,1.613,white,'barras',{recess:.913,cheeks:1.387})
const base={wall:[.873,.233,beige,'rustico']}
const seto=(L,gaps=[])=>{
 const cuts=[.071,...gaps.flat(),L-.071],spans=[]
 for(let j=0;j<cuts.length;j+=2)spans.push([cuts[j],cuts[j+1]])
 return {...base,...screen(spans,2.113,.873,.273,.847,cypress)}
}
const cabinet=u=>[[u,.613,.587,.213,null,'#cfc7b8',-.021]]
const bloc=[[-706,340.2],[-653.3,284.7],[-652.6,282.1],[-653.3,279.3],[-671.1,255.7],[-695.7,223.6],[-704.5,215],[-713.8,210],[-727.5,207.1]]
const setos=chain('cremaller-seto',5313,'46ab',bloc,(L,j)=>j===5?
 {source:'46aa',...seto(L,[[5.413,9.213]]),entries:[entrance],piers:[post(5.413,.287,1.387,white),post(9.213,.287,1.387,white)],
   fans:[[4.213,2.013,6.413,2.213],[10.313,2.413,5.813,2.087]]}:
 j===0?{source:'46ac',...seto(L),panels:cabinet(61.3),trees:[[25.313,3.013,4.613,'copa',1.287],[53.7,3.013,4.387,'copa',1.213]]}:
 j===3?{...seto(L),panels:[...cabinet(9.4),...cabinet(10.213)]}:
 j===4?{frontage:[18826,2],...seto(L),panels:cabinet(33.4),fans:[[37.613,2.613,9.213,1.913]]}:
 j<3?{source:'46ac',...seto(L),panels:L>1.5?[[L/2,L-.213,.913,1.013,'lamasBlancas',white,.113]]:[]}:{source:'46aa',...seto(L)})

// The curve west of Cremaller is the same hedge, up to the cell line.
const curva=[[-711,357.4],[-711.35,353.9],[-710.85,350.2],[-708.9,345],[-706,340.2]]
const giro=chain('cremaller-curva',5313,'46ay',curva,L=>seto(L))

// CP 5301. White wall in four bays, brown timber between white piers on
// Cremaller; stone, pale plastic slats and oleander on Romerets.
const plank={wall:[.787,.217,white],top:[1.013,'chapaVertical','#59473b',1.913],noRim:true}
const rosa='#b0563f'
const cremaller=[
 {id:'cremaller-2',plot:5301,source:'46aw',a:[-648.2,289],b:[-670.627,313.459],...plank,
   piers:[.131,6.913,13.613,20.213,26.687,33.054].map(u=>post(u,.297,1.913,white)),
   parasols:[[5.213,4.413,11.613,7.213],[14.113,3.613,13.113,7.813],[20.887,5.213,12.413,6.913]],
   trees:[[25.313,2.213,4.613,'copa',1.287],[31.313,2.087,4.387,'copa',1.313]]},
 {id:'cremaller-2-seto',plot:5301,source:'46aw',a:[-670.627,313.459],b:[-684.6,328.7],wall:[.187,.213,'#b9b2a4'],
   ...screen([[.071,20.6]],2.613,.913,.213,.113,green),parasols:[[7.413,3.913,12.813,7.413]]},
 {id:'cremaller-2-esquina',plot:5301,source:'46ba',a:[-644.2,290.7],b:[-648.2,289],...plank,piers:[post(.187,.297,1.913,white)]},
 {id:'romerets-adelfas',plot:5301,source:'46ba',a:[-620.2,325.1],b:[-644.2,290.7],
   wall:[.713,.273,rosa,'mamposteria'],top:[1.187,'lamasBlancas','#bfd0b2',2.313],noRim:true,stiles:[2.613,'#8f9b88',.047],
   trees:[5.213,11.613,18.313,26.413,34.713].map((u,j)=>[u,1.413+j%2*.313,2.913+j%3*.287,'copa',1.187]),
   parasols:[[14.613,5.213,12.213,6.813],[31.213,6.013,13.413,7.613]]}
]
// CP 5305, no building. Tall unclipped hedge behind plain wire mesh.
const mesh={wall:[.313,.187,'#d6c8ad','viejo'],top:[1.613,'tenis','#7c8078',1.813],noRim:true,stiles:[2.913,'#8b8f88',.047]}
const solar=[
 {id:'cremaller-solar',plot:5305,source:'46ay',a:[-684.6,328.7],b:[-703.2,348.9],...mesh,...screen([[.213,27.2]],2.313,1.013,.287,.213,'#7a9160')},
 {id:'cremaller-solar-fondo',plot:5305,source:'46ay',a:[-703.2,348.9],b:[-702.6,378.7],...mesh,...screen([[.213,29.5]],2.313,1.013,.287,.213,'#7a9160')}
]
// CP 5306. One continuous hedge over a low kerb and a meter pillar.
const kerb=(L,h=2.087)=>({wall:[.213,.213,'#cbbfa8'],...screen([[.071,L-.071]],h,.913,.213,.139,green)})
const amarilla=[
 {id:'octubre-seto',plot:5306,source:'46bb',a:[-650.9,352.2],b:[-644.2,352.3],...kerb(6.7),piers:[post(6.313,.413,1.413,white)]},
 {id:'octubre-seto-oeste',plot:5306,source:'46bb',a:[-650.2,376.9],b:[-650.9,352.2],...kerb(24.71)}
]
// CP 5302. Wall being renewed in the 2024 photograph. The corner between
// the garage and the hedge is the building itself.
const dark=leaf(9.613,3.413,1.887,'#4a4541','lamasBlancas',{recess:.147,back:'#2f2d2b',single:true})
const octubre=[
 {id:'octubre-1',plot:5302,source:'46az',a:[-644.2,352.3],b:[-616.9,351.56],wall:[1.813,.213,white],entries:[dark],
   piers:[post(7.713,.413,1.913,white),post(11.513,.387,1.913,white)],panels:[[7.713,.313,.387,.813,null,'#c9c5bc',-.021]]},
 {id:'octubre-1-romerets',plot:5302,source:'46ba',a:[-610.8,346.2],b:[-621.2,325.1],wall:[.287,.213,'#c9a184'],
   ...screen([[.071,23.44]],2.113,.913,.213,.187,green)}
]
export const setosRomerets=[...giro,...setos,...cremaller,...solar,...amarilla,...octubre]
const cut=(id,seg,key,source)=>['w',id,seg,key,0,1,source]
export const cortesRomerets=[
 cut(236,9,'-727.5,207.1/-713.8,210','46aa'),cut(236,10,'-713.8,210/-704.5,215','46aa'),cut(236,11,'-704.5,215/-695.7,223.6','46aa'),
 cut(236,12,'-695.7,223.6/-671.1,255.7','46ab'),cut(236,13,'-671.1,255.7/-653.3,279.3','46ab'),cut(236,14,'-653.3,279.3/-652.6,282.1','46ac'),
 cut(236,15,'-652.6,282.1/-653.3,284.7','46ac'),cut(236,16,'-653.3,284.7/-706,340.2','46ac'),cut(236,17,'-706,340.2/-708.9,345','46ay'),
 cut(236,18,'-708.9,345/-710.6,350.2','46ay'),cut(236,19,'-710.6,350.2/-711.1,353.9','46ay'),cut(236,20,'-711.1,353.9/-711,357.4','46ay'),
 cut(252,0,'-684.6,328.7/-648.2,289','46aw'),cut(252,1,'-648.2,289/-644.2,290.7','46ba'),cut(252,2,'-644.2,290.7/-620.2,325.1','46ba'),
 cut(252,4,'-621.2,325.1/-610.8,346.2','46ba'),cut(252,5,'-610.8,346.2/-610.6,348','46ba'),cut(252,6,'-610.6,348/-611.4,349.7','46ba'),
 cut(252,7,'-611.4,349.7/-612.4,350.5','46ba'),cut(252,8,'-612.4,350.5/-613.5,351.4','46ba'),cut(252,9,'-613.5,351.4/-614.7,351.5','46ba'),
 cut(252,10,'-614.7,351.5/-644.2,352.3','46az'),
 cut(251,0,'-644.2,352.3/-650.9,352.2','46bb'),cut(251,1,'-650.9,352.2/-650.2,376.9','46bb'),
 cut(251,6,'-702.6,378.7/-703.2,348.9','46ay'),cut(251,7,'-703.2,348.9/-684.6,328.7','46ay')
]
