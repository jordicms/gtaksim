import {hedge} from '../../parcelasA/lindes.js'

// Party lines behind the street fronts. Read from the aerial view, so the
// fabric is an estimate; both ends stop before the houses.
const white='#f8f6f0',green='#5b7a4c'
const low=(id,plot,source,a,b,h=1.187,c=white)=>({id,plot,source,a,b,wall:[h,.187,c]})
// The public footpath between Ordesa and number 55 is drawn wider than
// the gap between plots: every fence keeps 1.1 m from its axis.
const mesh={wall:[.413,.187,'#e6e2d6','viejo'],top:[1.187,'cana','#7f9b78',1.813],noRim:true,stiles:[2.713,'#8d9389',.047]}
const pasaje=[
 {id:'pasaje-55',plot:1331,source:'51ac',a:[-153.08,-227],b:[-116.1,-230.02],...mesh},
 {id:'pasaje-55-este',plot:1331,source:'51ac',a:[-116.1,-230.02],b:[-107.35,-230.74],...mesh},
 {id:'pasaje-venecia-oeste',plot:1330,source:'51ba',a:[-107.35,-230.74],b:[-91.3,-232.07],...mesh},
 low('pasaje-venecia',1330,'51ba',[-91.3,-232.07],[-43.43,-236.03],1.013),
 hedge('pasaje-ordesa-mar',1272,'51ba',[-41.9,-233.2],[-105.5,-228.6],1.813,.713,green),
 hedge('pasaje-ordesa',1272,'51ac',[-105.5,-228.6],[-153.35,-224.62],1.613,.613,green)
]
const este=[
 low('linde-55-venecia',1331,'F1331',[-107.35,-230.74],[-110.7,-265.8]),
 hedge('linde-55-53',1331,'F1331',[-125.3,-265.3],[-148.2,-267.8],1.613,.613,green),hedge('linde-55-53-este',1331,'F1331',[-110.7,-265.8],[-125.3,-265.3],1.613,.613,green),
 hedge('linde-venecia-27',1330,'F1330',[-46.8,-270.6],[-110.7,-265.8],1.713,.713,green),
 low('linde-53-51',1329,'51ad',[-145.2,-292.7],[-99.2,-292.9],1.387,'#ecdfc3'),
 low('linde-27-villamar-fondo',1329,'F1329',[-99.2,-292.9],[-99,-282.9]),hedge('linde-27-villamar',1329,'51bb',[-99,-282.9],[-47.4,-283.5],1.613,.613,green),
 hedge('linde-villamar-25',1328,'F1328',[-48.8,-315.1],[-128.013,-314.213],2.213,.713,green),
 hedge('linde-25-24',1327,'F1327',[-50,-343],[-128.013,-344.613],2.013,.587,green),
 low('linde-24-23',1326,'F1326',[-50.5,-354.5],[-67.713,-354.619],1.587),low('linde-24-23-patio',1326,'F1326',[-87.713,-354.757],[-124.913,-355.013],1.587),
 hedge('linde-23-norte',1325,'F1325',[-51.8,-376.9],[-135,-377.3],2.013,.713,green)
]
const oeste=[
 // The line between 36 and 38 is already in medianeras.json.
 hedge('linde-38-40',1290,'F1290',[-158.9,-266.2],[-167.713,-266.787],1.813,.513,green),
 hedge('linde-40-42',1291,'F1291',[-160.2,-256.3],[-178.6,-257.5],1.813,.513,green),
 hedge('linde-42-44',1292,'F1292',[-161.5,-246.6],[-168.787,-247.087],1.913,.513,green)
]
export const lindesNorte=[...pasaje,...este,...oeste]
