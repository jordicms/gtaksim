import {hedge} from '../parcelasA/lindes.js'
import {bed,leaf,post} from './huecos.js'

const aluminium='#a7a69d',cream='#eee5cf',dry='#cbb78b'
const wicket=u=>leaf(u,1.04,1.816,aluminium,'alambre',{brace:.89,handle:false})
const wire={wall:[0,.074,aluminium],top:[1.836,'alambre',aluminium,1.633],
 noRim:true,stiles:[2.279,aluminium,.044]}
const bend=[[-651.3,142.2],[-652.9,142.2],[-655.2,142.46],[-657.8,142],[-659.4,141.2],
 [-660.8,139.8],[-662.3,137.5],[-662.5,135.2],[-662.2,133.3],[-662.8,133]]
const turn=bend.at(-1)

// The two plots behind the turning head are one field in both IGN
// and 42bk. No inferred division through the grass. Each gate keeps
// its own galvanised frame and the fence curves around the turn.
export const fondoPaseo=[
 ...bend.slice(1).map((b,j)=>({
   id:'paseo-curva-'+j,plot:5691,source:'42bj',a:bend[j],b,...wire,
   ...(j===3?{entries:[wicket(.932)]}:{}),
   ...(j===0?{trees:[[11.295,9.529,7.601,'copa',2.867],[12.905,11.337,6.759,'copa',2.316]],
     beds:[[dry,[.036,.419],[4,.624],[8.096,.076],[11.306,-2.698],[11.875,-8.756],
       [18.633,26.723],[15.338,29.845],[16.011,35.863],[8.499,36.104]]]}:{})
 })),
 {id:'paseo-solar-oeste',plot:5699,source:'42bh',a:[-645,145.82],b:bend[0],...wire,
   entries:[wicket(1.184)]},
 {id:'paseo-solar-quiebro',plot:5699,source:'42bk',a:[-639.1,148.2],b:[-645,145.82],...wire,
   reserve:[[-639.1,148.2],bend[0],[-659.6,178.6],[-647.8,179.1]],
   beds:[[dry,[.19,.196],[6.346,.198],[13.312,-.795],[7.517,35.521],[-3.276,31.75]]]},
 {id:'paseo-solar-centro',plot:5701,source:'42bb',a:[-609.3,157.3],b:[-624,153.6],...wire,
   entries:[wicket(11.62)],reserve:16.79,
   beds:[[dry,[.165,.168],[14.928,.199],[15.728,26.771],[-.939,22.991]]]},
 {id:'paseo-pista',plot:5695,source:'42bm',a:turn,b:[-661.8,128],
   wall:[1.816,.214,cream],barePiers:true,piers:[post(.627,.286,1.912,cream),post(4.846,.46,1.912,cream)],
   entries:[leaf(2.693,3.846,1.802,'#795a49','lamasBlancas',{
     single:true,repeat:1,recess:.145,handle:false,pad:[6.079,'#c7bfad']
   })],beds:[bed('#b4b1a1',.781,4.609,.236,6.102)]},
 hedge('paseo-seto',5695,'42bj',[-670.2,169],turn,2.673,1.055,'#b7d38a')
]
