import {screen} from '../../parcelasB3/perimetros.js'
import {hedge} from '../../parcelasA/lindes.js'
import {leaf,post} from '../huecos.js'

// Numbers 18 and 20, on the landward side of the avenue. South to north as
// seen from the pavement, November 2024. Black metal between white
// battered piers on a low stone kerb.
const white='#f8f6f0',black='#34373a',stone='#c9b492',green='#5f7f4b'
// Both fronts stand .2 to .4 m behind the cadastral line, off the pavement.
const kerb={wall:[.413,.247,stone,'mamposteria'],noRim:true}
const talud=(u,w=.613,h=1.687)=>post(u,w,h,white,white,'talud')
// Service road 1154988392 runs through number 18 to the towers behind and
// is walkable in the survey: an opening without a leaf at both ends.
const drive=(u,w)=>({u,w})
const calle=[
 {id:'ferrandis-20',plot:6012,source:'58ab',a:[-124.77,229.25],b:[-118.34,218.67],...kerb,top:[1.187,'lamasBlancas',black,1.813],entries:[leaf(4.013,3.187,1.687,black,'lamasBlancas',{back:'#26282a'})],
  piers:[talud(.313),talud(2.113),talud(5.913),talud(9.013),talud(12.063)],boxes:[[1.213,.613,.413,.613,'#d9d9d4',-.027,'chapa']],...screen([[6.313,11.813]],1.787,.713,.413,.313,green)},
 {id:'ferrandis-18',plot:6011,source:'58aa',a:[-118.34,218.67],b:[-110.88,206.42],...kerb,top:[1.187,'barras',black,1.813],entries:[leaf(1.413,1.187,1.687,'#8c8f90','lisa'),drive(10.613,3.413)],
  piers:[talud(2.413),talud(5.013),talud(8.593),talud(12.633)],mesh:['cana','#7f9b78',.413,1.187,1.813],...screen([[13.013,14.113]],3.413,1.013,.313,.187,'#4f6b3e')}
]
const lindes=[
 // Number 20 meets 22, which another block draws from its own side.
 hedge('linde-20-22',6012,'F6012',[-170,227.1],[-125.1,229.1],1.687,.613,green),
 hedge('linde-18-20',6011,'F6011',[-129.4,218.4],[-118.75,218.75],1.513,.413,green),
 {id:'linde-18-20-patio',plot:6011,source:'F6011',a:[-169.2,216.8],b:[-153.1,217.2],wall:[1.813,.187,white,'viejo']},
 {id:'fondo-18',plot:6011,source:'F6011',a:[-168.1,204.2],b:[-169.2,216.8],wall:[1.813,.187,white,'viejo'],entries:[drive(2.413,3.013)]},
 {id:'fondo-20',plot:6012,source:'F6012',a:[-169.2,216.8],b:[-170,227.1],wall:[1.813,.187,white,'viejo']}
]
export const tapiasPareja=[...calle,...lindes]
