import {limitesB4} from '../parcelasB4/cierres.js'
import {limitesB5} from '../parcelasB5/cierres.js'
import {limitesB2} from '../parcelasB2/cierres.js'
import {limitesB1} from '../parcelasB1/cierres.js'
import {limitesCCasco} from '../parcelasC/casco/cierres.js'
import {limitesCVillas} from '../parcelasC/villas/cierres.js'
import {limitesCVoramar} from '../parcelasC/voramar/cierres.js'
import {limitesDNorte} from '../parcelasD/norte/cierres.js'
import {limitesDCentro} from '../parcelasD/centro/cierres.js'
import {limitesDAmetlers} from '../parcelasD/ametlers/cierres.js'
import {limitesDSur} from '../parcelasD/sur/cierres.js'
import {limitesENorte} from '../parcelasE/norte/cierres.js'
import {limitesECentro} from '../parcelasE/centro/cierres.js'
import {limitesESur} from '../parcelasE/sur/cierres.js'
import {limitesFCentro} from '../parcelasF/centro/cierres.js'
import {limitesFNorte} from '../parcelasF/norte/cierres.js'
import {limitesFSur} from '../parcelasF/sur/cierres.js'
import {limitesGMontemolino} from '../parcelasG/montemolino/cierres.js'
import {limitesGTermalisme} from '../parcelasG/termalisme/cierres.js'
import {limitesHRefugi} from '../parcelasH/refugi/cierres.js'
import {limitesHBartola} from '../parcelasH/bartola/cierres.js'
import {limitesHMontornes} from '../parcelasH/montornes/cierres.js'
import {limitesHCentro} from '../parcelasH/centro/cierres.js'
import {limitesHEste} from '../parcelasH/este/cierres.js'
import {limitesHSueltas} from '../parcelasH/sueltas/cierres.js'
import {limitesGrandes} from '../singulares/cierres.js'
import {limitesCampo} from '../singulares/campo/cierres.js'
import {limitesCosturas} from '../costuras/cierres.js'
import {limitesB3} from '../parcelasB3/cierres.js'
import {curva} from './curva.js'
import {elies} from './elies.js'
import {andenTapia} from './andenTapia.js'
import {viento} from './viento.js'
import {tirant} from './tirant.js'
import {tramuntana} from './tramuntana.js'
import {bronce} from './bronce.js'
import {ibanez} from './ibanez.js'
import {oceania} from './oceania.js'
import {brisas} from './brisas.js'
import {pinas} from './pinas.js'
import {lamas} from './lamas.js'
import {pergolas} from './pergolas.js'
import {arenal} from './arenal.js'
import {lazos} from './lazos.js'
import {cocheras} from './cocheras.js'
import {pista} from './pista.js'
import {magnolia} from './magnolia.js'
import {celosia} from './celosia.js'
import {balaustres} from './balaustres.js'
import {ramales} from './ramales.js'
import {jazmin} from './jazmin.js'
import {goya} from './goya.js'
import {corteJardin} from './corteJardin.js'
import {patioCapri} from './patioCapri.js'
import {jardinesMagna} from './jardinesMagna.js'
import {tapiasFranjas} from './tapiasFranjas.js'
import {tapiasArtola} from './tapiasArtola.js'
import {tapiasTorre} from './tapiasTorre.js'
import {tapiasRepos} from './tapiasRepos.js'
import {tapiasDomingo} from './tapiasDomingo.js'
import {tapiasTorreon} from './tapiasTorreon.js'
import {tapiasCorte77} from './tapiasCorte77.js'
import {tapiasPouet} from './tapiasPouet.js'
import {lindesParque} from './lindesParque.js'
import {tapiasChimenea} from './tapiasChimenea.js'
import {lindes16} from './lindes16.js'
import {lindes17} from './lindes17.js'
import {lindes15} from './lindes15.js'
import {tapiasDolors} from './tapiasDolors.js'
// Coordinates follow the outer face, from left to right with the observer
// in the street. Positive recess lies INSIDE the lot. A plot number indexes
// data/plots.json for audit only, never a guess at a cadastral reference.
export const frontsA=[
 ...limitesB3,...limitesB4,...limitesB5,...limitesB2,
 ...limitesB1,...limitesCCasco,...limitesCVillas,...limitesCVoramar,...limitesDNorte,...limitesDCentro,...limitesDAmetlers,...limitesDSur,...limitesENorte,...limitesECentro,...limitesESur,...limitesFCentro,...limitesFNorte,...limitesFSur,...limitesGMontemolino,...limitesGTermalisme,...limitesHRefugi,...limitesHBartola,...limitesHMontornes,...limitesHEste,
 ...limitesHSueltas,...limitesCosturas,
 ...limitesGrandes,
 ...limitesCampo,
 ...limitesHCentro,
 ...tapiasDolors,
 ...lindes15,
 ...lindes17,
 ...lindes16,
 ...tapiasChimenea,
 ...lindesParque,
 ...tapiasPouet,
 ...tapiasCorte77,
 ...tapiasTorreon,
 ...tapiasDomingo,
 ...tapiasRepos,
 ...tapiasTorre,
 ...tapiasArtola,
 ...tapiasFranjas,
 ...jardinesMagna,
 ...patioCapri,
 ...corteJardin,
 ...goya,
 ...jazmin,
 ...ramales,
 ...balaustres,
 ...celosia,
 ...magnolia,
 ...pista,
 ...cocheras,
 ...lazos,
 ...arenal,
 ...pergolas,
 ...lamas,
 ...pinas,
 ...brisas,
 ...oceania,
 ...ibanez,
 ...bronce,
 ...tramuntana,
 ...tirant,
 ...viento,
 ...andenTapia,
 ...elies,
 ...curva,
 {id:'oliver',plot:5842,source:'1k',a:[-1007.7,-242.04],b:[-1004.9,-244.4],screen:'clay'},
 {id:'oliver-giro',plot:5842,source:'1k',a:[-1004.9,-244.4],b:[-1004.8,-247],screen:'side',pass:[.731,2.218]},
 // Two sections of the same patio turn into Quatre Camins. The high
 // unroofed wall is not a second habitable storey. Keep the setback and
 // the changes of height where the vine runs over the coping.
 {id:'dolors-57',plot:5602,source:'2m',a:[-1066.3,-43.4],b:[-1067.3,-39],wall:[5.546,.239,'#f8f6f1',null,'#d7cfc2'],
   entries:[{u:2.748,w:1.824,h:2.803,recess:.21,head:true,leaf:'arco',c:'#8a8072',back:'#4b3027'}],
   bands:[[0,4.511,2.893,.112,'#d0cfc8',-.031,.207],[0,4.511,3.027,.049,'#736d66',-.024,.041]],
   panels:[[.617,.793,1.467,.676,'carbon','#b7ab96'],[.617,.882,1.532,.637,'barras','#fbfcf4',-.063]],
   vines:[[3.421,4.467,5.646,null,.632]]},
 {id:'camins-giro',plot:5602,source:'2m',a:[-1067.3,-39],b:[-1064.15,-37.145],wall:[5.546,.239,'#f8f6f1',null,'#d7cfc2'],
   bands:[[0,3.651,2.893,.112,'#d0cfc8',-.031,.207],[0,3.651,3.027,.049,'#736d66',-.024,.041]],
   vines:[[0,1.401,5.684,'#73363b',1.331]]},
 {id:'camins-tijera',plot:5602,source:'2h',a:[-1064.15,-37.145],b:[-1056.6,-32.7],wall:[4.666,.239,'#f8f6f1',null,'#d7cfc2'],
   entries:[{u:2.351,w:1.547,h:2.12,recess:.16,leaf:'tijera',head:true,c:'#d5d4cb',back:'#4b4945'}],
   bands:[[0,8.76,2.893,.112,'#d0cfc8',-.031,.207],[0,8.76,3.027,.049,'#736d66',-.024,.041],[1.941,2.76,2.214,.568,'#212223',-.029,.089]],
   vines:[[.265,1.305,4.773,'#80343a',.928],[5.574,8.762,4.792,'#8e3f3b',1.928]]},
 // No second roof. The stepped-down strip next to L'Andén is a courtyard
 // with its own sheet-metal gate and white wall aligned with the two bars.
 {id:'estacio-patio',plot:5928,source:'3y',a:[-862.4,-140.3],b:[-862.9,-144.6],reserve:2.76,
   wall:[3.03,.187,'#fffaf1',null,'#d4c7b1'],
   entries:[{u:3.021,w:1.946,leaf:'liston',h:2.297,c:'#beab83',head:true,recess:.145,back:'#4d4235'}],
   bands:[[0,4.307,2.953,.045,'#6a6055',-.038,.072]],
   panels:[[.933,1.204,.493,1.443,'chapa','#fffdfa']]},
 // Service door in the court. The white roller door to its left is on
 // the building, not in this wall. No other access through the garden.
 {id:'angelita',plot:5738,source:'3v',a:[-858.7,-44.8],b:[-857.7,-55.4],reserve:5.798,
   wall:[2.902,.204,'#f1ede4',null,'#dad6c8'],
   entries:[{u:.821,w:1.442,h:2.341,c:'#bbb9ad',leaf:'liston',head:true,recess:.37,back:'#aaa597',
     canopy:['#998962',1.796,2.501,.646]}],
   vines:[[1.25,2.98,2.921,'#bc4561',.557]],
   bands:[[4.278,4.36,.015,2.921,'#945d44',-.076,.088]],palms:[[4.65,3.54,4.85,.817]]}
]
