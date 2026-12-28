import {abreBocas} from '../lote.js'
import {fijos,medidas} from './medidas.js'

// Heliòpolis sur, de la avenida de Mohíno a la Ratlla, por el lado del mar. Lecturas sobre la
// ortofoto del PNOA (±0,3 m) y linderos del Catastro. Ver
// docs/fidelidad/viario/f3. Las cotas van en X o en Z según el lado largo de la
// calle dentro del ámbito: Apòstol Santiago y Fleming, en Z.
export const apostol=24037703,flemingN=24872963,flemingC=468909341,flemingB1=468909338,flemingB2=468909339,flemingB3=468909337,flemingB4=468909340,flemingS=24037903,
 subeFleming=23970906,bajaFleming=586081128,entraMohino=586081230,cruzaFleming=441673375,rodea=23970946,
 mohinoMar=23970962,mohinoB=23970961,mohinoO=24872964,mohinoE=586081239,
 bassot=24038020,tasio=24038002,balaguer=24038001,giraBalaguer=214433960,hierro=297971728,
 serradalN=586081207,serradal=586081222,serradalP=586081208,serradalV=297971731,
 curva=24037978,senillar=24870443,chapi=24037977,asensio=24870461,rodrigo=24870462,serrano=24870442,iturbi=586081197,fortea=24870440,espla=24870439,
 marjal=24748433,jardi=134576167,jardiMar=24748881,arrossars=24748882,jardiA=24884405,jardiB=24749003,jardiC=24884404,
 millars=24757063,porcar=134576169,porcarMar=24884467,sorolla=24757467,toll=24748424,mohinoC=23936283,mohinoD=467797840,
 moro=24748293,moroB=586081224,moroC=134636760,machado=24748296,delibes=24748363,nino=24748297,villahermosa=24757064,castellfort=24756977,castellnovo=24756979,
 bellido=24757469,enlace=24757567,ribera=24757562,riberaMar=586081118,vega=586081214,vegaMar=24758225,calderon=24758224,calderonMar=1553629388,blaumar=24758050,palmeral=24746931,
 // Hacia la Ratlla, por el lado de tierra del Serradal.
 serradalS=55378194,turina=24870548,sarasate=586081203,falla=586081198,granados=586081194,maza=586081200,torroba=223151941,tenerife=586081205,servicio=586081204,
 penella=24870438,murillo=24869434,soler=24869436,zuloaga=24869437,cati=24870817,calig=24870820,orpesa=24870821,montanejos=24870823,costur=24870825,sorita=400292210,
 // Alrededor de Blaumar y los Tamarits.
 blaumarN=586081212,calderonE=1185849410,tamaritsN=24748734,tamarits=1553629394,tamaritsS=24757468,camaron=24757565,riberaN=24884458,moroD=586081213,
 peman=24758051,pemanO=1553629392,blasco=24758052,neruda=24758053,azorin=24758221,azorinE=1553629391,miro=24758222,miroE=1553629390,
 benavente=24758223,benaventeE=1553629389,balaguerO=1553629393,balaguerT=55378197,villamalur=223151943,zucaina=223151944,alcudia=223151940,torralba=586081210,
 arrossarsN=24748937,arrossarsE=24748936,
 // La Ratlla: dos calzadas, el nudo con Fleming y el camino hacia el Serradal.
 ratllaN=24037900,ratllaS=24037902,flemingR=24037901,ratllaGira=443245394,ratllaCruza=359384364,ratllaSale=468909334,ratllaEntra=468909335,ratllaLlega=468909336,
 camiRE=529022352,camiR=586081124

export const limites=[[-760,900,3240,4580]]
export const enteras=new Set()
export const enF3=(x,z)=>limites.some(([a,b,c,d])=>x>=a&&x<b&&z>=c&&z<d)
// El quiebro de Blaumar, redondeado como en la ortofoto.
export const ejes=new Map([[blaumarN,[[-185,3543.9],[-187.2,3545.6],[-188.6,3547.8],[-189.1,3550.9],[-192.2,3580.2]]]])

const fleming=[10,[[3500,2.7],[3960,2.3]],1.6,'b1-eje',[5.1,5.5]]
const avenida=[10.6,2.05,2.05,'b1-eje',[5.5,5.5]]
export const calles=new Map([
 // Mismo perfil que en Heliòpolis centro, pero aquí nunca baja de 4 m.
 [apostol,[3.4,1.3,.7,'b1',[2.2,2.7],4]],
 [flemingN,[6.4,.6,.9,'b1',[4,4.2]]],[flemingC,fleming],[flemingB1,fleming],[flemingB2,fleming],[flemingB3,fleming],[flemingB4,fleming],[flemingS,fleming],
 // El nudo de Mohíno: isleta y rayas blancas a la izquierda de cada ramal.
 [subeFleming,[4.4,0,1.9,'b1',[2.2,3.2]]],[bajaFleming,[4.4,0,1.5,'b1',[2.2,5]]],[entraMohino,[4.4,0,1.6,'b1']],[cruzaFleming,[4,0,0,'b1']],
 [rodea,[5.4,.8,.6,'b1',[3,3.1]]],[mohinoO,[5,0,.9,'b1',[2.5,3.6]]],[mohinoE,[5,0,1.6,'b1',[2.5,3.4]]],
 [mohinoMar,[7,1.45,1.5,'b1',[3.7,3.9]]],[mohinoB,[7,1.8,1.6,'b1-eje',[3.5,5.7]]],
 [bassot,[10,2.3,2.1,'b1-eje',[5.2,5.3]]],[tasio,[11,1.9,2,'b1-eje',[5.6,5.6]]],[balaguer,[10,2.4,2.2,'b1-eje',[5.1,5.3]]],
 [giraBalaguer,[4.6,0,1.8,'b1']],[hierro,[5.6,0,2.3,'b1',[2.8,2.8]]],
 [serradalN,[6.8,2,2.2,'b1',[3.4,5.2]]],[serradal,[6.8,3,2.6,'b1',[3.4,5.1]]],[serradalP,[6.8,2,2,'b1',[3.4,3.6]]],[serradalV,[3,.4,2.6,'b1']],
 [curva,[7.2,2.4,1.2,'b1',[3.6,3.8]]],[senillar,[3.4,1.2,1.7,'b1',[1.7,3.6]]],
 // Sin acera: la calzada llega a la tapia.
 [chapi,[5,0,0,'b1',[2.6,2.5]]],[asensio,[3.1,0,1.35,'b1',[2.8,1.55]]],[rodrigo,[3.6,1.1,0,'b1',[1.8,2.7]]],
 [serrano,[6.8,.4,.5,'b1',[3.4,4.1]]],[iturbi,[5.6,0,0,'b1',[2.9,2.9]]],[fortea,[5.8,0,0,'b1',[2.9,3.2]]],[espla,[5.4,0,0,'b1',[2.9,2.8]]],
 // Hacia dentro: de tapia a tapia, con el agua por el centro y sin acera.
 [marjal,[5,0,0,'b1',[2.9,3.3]]],[jardi,[5.4,0,0,'b1-hormigon',[3.1,3.4]]],[millars,[5.6,0,0,'b1',[3.2,3.4]]],
 [jardiA,[2.6,0,0,'b1',[1.5,1.5]]],[jardiB,[3.4,0,0,'b1',[2,1.9]]],[jardiC,[3.2,0,0,'b1',[1.8,1.7]]],
 [porcar,[5.2,.9,0,'b1',[3.3,2.1]]],[porcarMar,[5,0,0,'b1',[3.2,2.4]]],[sorolla,[5,0,0,'b1',[3,2.4]]],
 [jardiMar,[5,1.7,0,'b1',[2.7,2.6]]],[arrossars,[5,2.1,0,'b1',[2.5,2.7]]],[toll,[4.4,.15,.75,'b1']],
 // Alrededor de Sant Joan de Moró, que lleva aceras anchas con árboles.
 [moro,[6.8,3.2,4.1,'b1']],[moroB,[7.8,3,3.5,'b1',[4.5,3.7]]],[moroC,[9,0,0,'b1-eje',[4.9,4.6]]],
 [machado,[7.8,.8,3,'b1',[3.9,4.6]]],[nino,[4.8,.95,2.6,'b1']],[delibes,[5.2,0,0,'b1',[3,2.6]]],
 [villahermosa,[4.6,0,0,'b1',[3.7,2.5]]],[castellfort,[3.6,0,0,'b1',[2.2,2]]],[castellnovo,[4.2,0,0,'b1',[2.5,2.1]]],
 [bellido,[5.6,0,0,'b1',[2.9,3.1]]],[enlace,[5,0,0,'b1',[3,2.7]]],[ribera,[5.6,0,0,'b1',[2.9,3]]],[riberaMar,[5.6,.8,0,'b1',[3.4,2.6]]],
 [vega,[4.4,0,0,'b1',[2.3,2.3]]],[vegaMar,[5.2,0,0,'b1',[3.1,2.6]]],[calderon,[5,0,0,'b1',[2.8,2.5]]],[calderonMar,[5.4,0,0,'b1',[2.9,3.1]]],
 [blaumar,[4.2,0,.9,'b1',[2.4,2.1]]],[palmeral,[7.2,0,0,'b1-eje',[3.7,3.7]]],
 // El Serradal hacia el sur: dos carriles con línea de borde y arcén de 2 m a la derecha.
 [serradalS,[5.2,0,0,'b1',[2.7,5.2]]],[turina,[4.8,0,0,'b1',[2.4,3.2]]],[sarasate,[4.2,0,.9,'b1',[2.1,2.7]]],[falla,[5,0,0,'b1',[2.5,3.2]]],
 [granados,[4.6,0,0,'b1',[2.3,2.6]]],[maza,[4.4,0,0,'b1',[2.2,2.5]]],[torroba,[3.2,0,0,'b1',[1.6,2]]],[tenerife,[2,0,0,'b1',[2.3,1]]],[servicio,[3,0,0,'b1',[1.5,1.5]]],
 // Penella: hormigón claro de las casas a la valla del solar, medido en la ortofoto.
 [penella,[4.8,0,0,'b1-hormigon',[2.4,2.9]]],
 [murillo,[4.4,0,0,'b1-hormigon',[2.6,2.4]]],[soler,[3.4,0,0,'b1',[2.2,1.8]]],[zuloaga,[3.6,0,0,'b1',[2.8,2]]],[cati,[4.2,0,0,'b1',[2.4,2.1]]],[calig,[3.2,0,0,'b1',[2.3,1.6]]],
 [orpesa,[2.8,0,0,'b1',[1.4,1.9]]],[montanejos,[5,0,0,'b1',[2.6,2.5]]],[costur,[2.6,0,0,'b1',[2.3,1.3]]],[sorita,[2.4,0,0,'b1',[1.8,1.2]]],
 // Las de tierra llevan el firme de grava.
 [blaumarN,[4.6,0,1,'b1',[2.3,2.6]]],[calderonE,[4,0,0,'b1',[2,2]]],[tamaritsN,[3,0,0,'b1',[2,1.5]]],[tamarits,[4.2,0,0,'b1',[2.6,2.1]]],[tamaritsS,[3.6,0,0,'b1-hormigon',[2.1,1.8]]],
 [camaron,[5.2,0,0,'b1',[2.6,3.2]]],[riberaN,[5.2,0,0,'b1',[3.1,2.6]]],[moroD,[7,0,0,'b1',[4.5,4.5]]],
 [peman,[5.6,0,0,'b1',[2.8,2.8]]],[pemanO,[3,0,0,'b1-hormigon',[1.5,2.5]]],[blasco,[4.4,0,0,'b1',[2.2,2.5]]],[neruda,[3.4,0,0,'b1-hormigon',[1.7,2.2]]],
 [azorin,[3,0,0,'b1',[2.4,1.7]]],[azorinE,[4.8,0,0,'b1',[2.9,2.4]]],[miro,[4.4,0,0,'b1-hormigon',[2.2,2.8]]],[miroE,[4.8,0,0,'b1',[2.7,2.4]]],
 [benavente,[3.6,0,0,'b1-hormigon',[1.8,2.5]]],[benaventeE,[5.2,0,.6,'b1',[2.6,2.6]]],[balaguerO,[4,0,0,'b1',[2,3]]],[balaguerT,[3.6,0,0,'b1-hormigon',[2.2,2.4]]],
 [villamalur,[3.4,0,0,'b1',[1.7,1.7]]],[zucaina,[3,0,0,'b1-hormigon',[1.7,1.5]]],[alcudia,[2,0,0,'b1',[1,1]]],[torralba,[2,0,0,'b1-hormigon',[2,1]]],
 [arrossarsN,[4,0,0,'b1',[3,2]]],[arrossarsE,[2.4,0,0,'b1',[1.2,2]]],
 // Las dos calzadas de la Ratlla van juntas, con coches a los dos lados de cada una.
 [ratllaN,[8,0,6.2,'b1',[4,5.2]]],[ratllaS,[8,0,3,'b1',[5,4]]],
 [flemingR,[3.4,0,2.4,'b1',[1.7,6.6]]],[ratllaGira,[4,0,3.4,'b1',[2,5]]],[ratllaCruza,[4,0,0,'b1',[2,2.4]]],[ratllaSale,[5,0,2.4,'b1',[2.5,4]]],[ratllaEntra,[4.4,0,0,'b1',[2.2,2.6]]],[ratllaLlega,[4.4,0,2.4,'b1',[2.2,2.8]]],
 [camiRE,[6,2.4,2,'b1-eje',[3,3.4]]],[camiR,[6,2.4,2,'b1-eje',[3,3.4]]],
 // La avenida de Mohíno sigue igual que en Heliòpolis centro.
 [mohinoC,avenida],[mohinoD,avenida]
])
export const ramales=[subeFleming,bajaFleming,entraMohino,cruzaFleming,rodea,mohinoO,mohinoE,giraBalaguer,serradalV]
// Bahías que apartan el bordillo de la línea: los coches en ángulo.
const bahias=[[apostol,1,3261,3292,5.2],[mohinoB,-1,190,243,7.3],[serradalS,1,3515,4571,5.2],
 // Donde la calle da al campo no hay linde que medir.
 [zuloaga,-1,79,174,2.7],[camaron,1,-138,-4,3.2],[azorin,-1,-409,-272,2.4],[cati,-1,51,185,2.4],[granados,1,197,406,2.6],[balaguerO,1,-420,-282,3],
 [ratllaN,1,758,886,5.2],[ratllaS,-1,754,890,5],[flemingR,1,4340,4369,6.4],[ratllaGira,1,739,758,4.6]]
// En el límite, la misma sección que Heliòpolis centro: Z, X, bordillo y trasdós
// de la izquierda y de la derecha.
fijos.push([mohinoC,3240,-38.9,5.41,7.46,5.45,7.47],[apostol,3240,247.7,3,3.9,2.75,3.2],[moro,3240,-215.8,4.43,7.62,3.4,7.31],
 [nino,3240,-300.8,2.52,3.49,3.92,6.51],[toll,3240,-146,2.34,2.5,2.8,3.53],[flemingN,3240,145.8,3.76,5.22,4.15,5])
const m=medidas(calles,bahias),{fila}=m
export const {perfiles,ensanches,aceras,bordillo,paso,fondo}=m
export const guiadas=new Set(perfiles.keys())
export const acceso=new Set()
export const sustituidas=new Set()
// La isleta central y la plaza del Pirulí ya están en ratlla.js: aquí, solo el firme.
export const glorietas=[{c:[897,4309.5],isla:0,gorjal:0,fuera:13.2}]
// Isleta de Rafael Balaguer, con su árbol, y las dos de la avenida de Mohíno.
export const isletas=[
 {p:[[509.4,3783.4],[513.5,3783],[519.4,3786],[524,3791],[524.8,3795.4],[522.6,3797.4],[517.2,3797.6]],relleno:'#c9c3b6'},
 {p:[[522.6,3807.9],[525.6,3807.7],[525,3811]],relleno:'#c9c3b6'},
 // La del nudo de Fleming va pintada en verde, con su borde blanco.
 {p:[[742.6,4348],[753.6,4355.2],[748,4358.6],[744.9,4363]],alto:0,relleno:'#8fa894'},
 {p:[[749.6,4364.4],[753.6,4359.4],[759,4357.4],[765.6,4357],[766.4,4360]],alto:0,relleno:'#8fa894'},
 {p:[[181.2,3297.8],[184.6,3295.8],[186.2,3298.4],[184.2,3300]],relleno:'#c9c3b6'}
]
export const cunas=[
 [[497,3778],[514,3777],[529,3790],[534,3803],[527,3825],[514,3804]],
 // El firme que falta entre las dos calzadas de la Ratlla, en el nudo de Fleming y en la rotonda.
 ...Array.from({length:12},(_,i)=>{const p=x=>4319.4+(869.3-x)*.3815,[a,b]=[766+i*9,775+i*9];return [[a,p(a)-1],[b,p(b)-1],[b,p(b)+1],[a,p(a)+1]]}),
 [[870,4317],[886.5,4309.5],[889.5,4317],[874,4321]],[[741,4344],[758,4357],[768,4357],[768,4362],[755,4367.5],[743,4367]],[[743,4366],[757,4366.5],[750,4373.5],[738,4376.5]],
 [[897,4321],[906,4319.5],[905,4336],[903,4338]],
 [[154,3297],[168,3297.5],[183,3291],[195,3311],[213,3343],[180,3309]]
]
export const pasos=[[flemingC,3658.5],[flemingC,3500.5],[flemingS,3898],[tasio,566.5],[tasio,449.8],[balaguer,537],[bassot,497.2],[bassot,326],
 [flemingS,3994],[flemingS,4088],[flemingS,4182],[curva,826],[mohinoC,5.7],[mohinoD,133],[ratllaN,869.5],[ratllaN,764.9],[ratllaS,768.4],[ratllaS,872],[flemingS,4327.2],[moro,3341.3],[machado,-368.5],[nino,3317.5],[serradalS,4120]]
const F=(id,k,...l)=>l.map(([a,b])=>fila(id,k,a,b))
export const aparcamiento=[
 ...F(flemingC,-1,[3711,3705.5],[3684,3678.5],[3631.5,3626],[3573.5,3568],[3542,3536.5],[3517,3511.5],[3496,3490.5],[3467.5,3445.5],[3438,3432.5],[3400,3394.5],[3383,3377.5],[3362,3356.5],[3353,3347.5]),
 ...F(flemingC,1,[3714,3703],[3602.5,3597],[3589,3583.5],[3581.5,3563.5],[3492,3486.5],[3462.5,3451],[3443.5,3438],[3428.5,3423],[3378,3372],[3367,3361.5]),
 ...F(flemingS,-1,[4283,4277.5],[4257,4236.5],[4207,4196.5],[4158,4152.5],[4148,4142.5],[4103,4097.5],[4082,4072.5],[4040,4023.5],[4009,4003.5],[3989,3979.5],[3956,3950],[3949,3943.5],[3941,3933],[3916.5,3907.5],[3894.5,3889.5]),
 ...F(flemingS,1,[4250,4244.5],[4227,4221.5],[4152,4140.5],[4083,4067.5],[4034,4023.5],[4011,4005.5],[3950,3939.5],[3934.5,3929],[3928.5,3916],[3913.5,3903.5],[3892,3887]),
 ...F(bassot,-1,[498,478.5],[477,471],[461,450],[444.5,428],[401,356]),
 ...F(bassot,1,[490.5,461.5],[456.5,420.5],[400,380.5],[363,357.5],[351,340]),
 ...F(tasio,-1,[564,546],[542,533],[529,523.5],[501.5,491.5]),
 ...F(tasio,1,[564,558.5],[553.5,548],[541.5,522]),fila(tasio,1,489,483.5),
 ...F(balaguer,-1,[681,648.5],[644.5,628.5],[624.5,618.5],[613.5,608.5],[593.5,577.5],[572,555]),
 ...F(balaguer,1,[676,669.5],[662.5,656],[651.5,641.5],[632,626],[625.5,619],[615,603.5],[582.5,572.5],[568.5,553.5],[551.5,540.5]),
 ...F(hierro,1,[297,279.5],[231,220.5],[189.5,184]),
 ...F(serradal,1,[3388,3380.5]),...F(serradalN,1,[3324.5,3319],[3316.5,3311]),
 ...F(flemingN,1,[3275,3263]),
 // Apòstol: una fila contra las tapias del lado de tierra.
 ...F(apostol,1,[3314,3320],[3331,3342],[3361,3366],[3380.5,3385],[3390.5,3405],[3440.5,3457],[3482,3487],[3509,3514.5],[3529.5,3535],[3543.5,3548.5],
  [3555,3560],[3567.5,3572],[3576,3581],[3608.5,3614],[3629.5,3635],[3661.5,3681.5],[3696.5,3701.5],[3732.5,3738],[3750,3755],[3763,3780.5],
  [3860.5,3866],[3868,3873.5],[3882.5,3910.5],[3913,3928],[3929,3958],[3961,3971.5],[3973.5,3979],[3993.5,3999],[4002.5,4012.5],[4016.5,4042]),
 fila(apostol,1,3261.5,3278,{ancho:5,tipo:'angle',borde:5.2}),fila(apostol,1,3285,3291,{ancho:5,tipo:'angle',borde:5.2}),
 fila(mohinoB,-1,191,242,{ancho:5,tipo:'angle',borde:7.3}),...F(mohinoB,1,[227,216.5],[210,205],[203,194]),
 ...F(curva,-1,[824.5,815.5],[809.5,764.5],[760.5,751.5],[746.5,695.5]),...F(curva,1,[823.5,818],[814.5,772.5],[757.5,695.5]),
 ...F(senillar,1,[862.5,851],[846.5,831.5],[829,822],[815,809.5],[807.5,802],[796.5,768.5],[759.5,747],[727.5,705.5]),
 ...F(chapi,-1,[672.5,658],[652.5,647],[636.5,631],[623.5,618],[516,510.5],[489,483.5]),
 ...F(asensio,-1,[602.5,608],[621.5,627],[659.5,665]),
 ...F(serrano,-1,[507.5,527],[538.5,544],[550,555.5]),
 ...F(serrano,1,[431.5,437],[440.5,446],[451.5,457],[459.5,465],[470.5,476],[484.5,490],[516.5,528],[535.5,553],[573.5,586],[594,599.5],[624.5,630],[633,638]),
 ...F(marjal,-1,[-81.5,-86.5],[-92,-97.5],[-133.5,-144],[-152,-157],[-174.5,-180],[-196,-201.5]),...F(marjal,1,[-38,-43.5]),
 ...F(jardi,1,[37.5,32],[17.5,12],[4.5,-1],[-9,-14.5],[-70.5,-81],[-176,-181]),
 ...F(millars,1,[10.5,5],[4.5,-1],[-37.5,-47.5],[-55.5,-64],[-69,-74.5],[-82,-90],[-90.5,-100],[-116.5,-122],[-129.5,-135],[-140.5,-146],[-149,-154]),
 ...F(porcar,1,[-27.5,-17.5],[-7,2.5],[12,17.5]),...F(porcar,-1,[30.5,36.5]),
 ...F(jardiMar,-1,[54.5,63.5]),...F(arrossars,1,[3291,3296]),
 ...F(moro,-1,[3253.5,3259],[3297.5,3303],[3309,3314.5],[3323.5,3329]),...F(moro,1,[3241.5,3257.5],[3320.5,3326]),
 ...F(moroC,-1,[3405,3416.5],[3439.5,3445],[3471.5,3477],[3478,3500.5],[3506,3512]),...F(moroC,1,[3412.5,3418],[3475.5,3481],[3515,3520.5]),
 ...F(machado,-1,[-247,-252.5],[-269,-274.5],[-283,-288.5],[-307,-318.5],[-320.5,-331],[-344,-354.5]),...F(machado,1,[-276.5,-287],[-293,-298.5]),
 ...F(delibes,1,[-317,-311.5],[-305.5,-300],[-284,-278.5]),...F(nino,1,[3240.5,3246.5],[3253,3258.5],[3260,3280],[3286,3308]),
 ...F(villahermosa,-1,[-77.5,-83],[-93,-98.5],[-142.5,-148],[-155.5,-161]),...F(bellido,-1,[-55,-60.5],[-65,-85],[-109.5,-115],[-119.5,-125],[-128.5,-134]),
 ...F(enlace,1,[3515.5,3521]),...F(ribera,-1,[-101.5,-107],[-71.5,-77],[-50,-61.5]),
 ...F(mohinoC,-1,[71,65.5],[58.5,53]),...F(mohinoC,1,[70.5,65],[54.5,49]),
 ...F(turina,1,[314,310],[298,293.5],[280,274.5],[266,261.5],[261,256.5],[256,251.5],[244.5,240.5],[239.5,235],[234.5,230.5],[222,216.5]),
 ...F(sarasate,1,[307,302.5],[288,284]),...[[269,265],[258,254],[246,241.5]].map(([a,b])=>fila(sarasate,1,a,b,{borde:2.4})),
 ...F(falla,-1,[333.5,329],[320,315.5],[257.5,253],[238,232.5],[226,221.5],[215,210]),
 ...F(camaron,-1,[-122.5,-120],[-104.5,-100.5],[-55.5,-51.5],[-37,-32.5]),...F(tamarits,-1,[3618,3622.5]),
 ...F(murillo,1,[-53.5,-50],[-37,-33.5]),...F(zuloaga,1,[106,109.5]),...F(cati,1,[84,87],[130,133]),...F(montanejos,1,[70.5,74.5]),
 // Este coche deja la calzada y se mete en el margen.
 fila(orpesa,1,126,129,{borde:2.9}),
 ...F(azorinE,-1,[-233.5,-228.5],[-222,-218.5]),...F(benaventeE,-1,[-246,-242.5],[-237,-233.5],[-213.5,-210],[-209,-205]),
 // La Ratlla: filas enteras junto a cada bordillo y otra a cada lado de la raya central.
 fila(ratllaN,1,860,779,{borde:5.2}),fila(ratllaS,1,782,862,{borde:4}),fila(ratllaN,-1,862,826,{borde:4}),fila(ratllaS,-1,782,820,{borde:5}),
 ...F(fortea,1,[471.5,482],[494.5,511],[529.5,535],[546.5,571])
]
// Dentro de un cruce, o donde la tapia del chaflán llega al bordillo, no hay acera: [vía, lado (0, los dos), desde, hasta].
const abiertas=[[senillar,1,861.5,872],[tasio,1,567.2,577],[balaguer,0,513,535],[flemingB2,1,3778,3804],[flemingB3,1,3804,3824]]
const abre=abreBocas(perfiles,enF3)
// En los cruces oblicuos la acera entra en la otra calzada antes de la boca
// recta. Se abre también cada tramo cuyo fondo pisa la calle vecina.
export function bocas(runs,map,borde,trasdos){
 abre(runs,map,borde,trasdos)
 const vias=[...runs.values()].filter(r=>perfiles.has(r.id)),nuevas=[]
 const caja=r=>[0,1].flatMap(j=>[Math.min(...r.p.map(q=>q[j]))-12,Math.max(...r.p.map(q=>q[j]))+12])
 const cajas=new Map(vias.map(r=>[r,caja(r)]))
 for(const r of vias)for(const q of vias){
   if(q===r)continue
   const [a,b,c,d]=cajas.get(q),[e,f,g,h]=cajas.get(r)
   // Las cajas llevan 12 m de más: si ni así se tocan, no hay nada que mirar.
   if(e>b||f<a||g>d||h<c)continue
   for(const k of [-1,1]){
     let tramo
     for(let s=.25;s<r.length;s+=.5){
       const [x,z]=r.at(s)
       if(x<a||x>b||z<c||z>d)continue
       const lo=borde(r,s,k),hi=calles.get(r.id)[k<0?1:2]===0?0:fondo(r,s,k)
       const pisa=hi>lo&&[0,.25,.5,.75,1].map(t=>lo+(hi-lo)*t).some(e=>{
         const h=q.project(...r.at(s,k*e))
         return h.s>.05&&h.s<q.length-.05&&h.d<borde(q,h.s,h.offset<0?-1:1)+.2
       })
       if(!pisa)continue
       if(tramo&&s-tramo.hi<.8)tramo.hi=s+.5
       else nuevas.push([r,tramo={k,lo:s-.5,hi:s+.5}])
     }
   }
 }
 for(const [r,o]of nuevas)r.openings.push(o)
 for(const [id,k,a,b]of abiertas){
   const r=runs.get(id)
   if(!r)continue
   const [u,w]=[r.chain(a),r.chain(b)].sort((p,q)=>p-q)
   r.openings.push({k,lo:Math.max(0,u),hi:Math.min(r.length,w)})
 }
}
