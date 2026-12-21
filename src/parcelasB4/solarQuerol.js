import {leaf} from './huecos.js'

// CP 5493 has no BU. Two surviving street walls, not a road or a new
// house between the party walls. Widths inferred from the photographed
// reveals relative to the 7.84 / 8.32 m spans. The two leaves stay shut.
const rust='#9a7757',earth='#d1b58c',iron='#463732'
export const solarQuerol=[
 {id:'querol-15',plot:5493,source:'41er',a:[-857,34.2],b:[-857.8,42],
   wall:[3.088,.366,'#c7ab85','pelado',rust],
   entries:[leaf(6.719,1.061,2.351,'#908c84','nervios',{recess:.242,head:true,strut:'#746860'})],
   bands:[[0,7.838,2.948,.076,'#735d4a',-.014,.045]],
   panels:[[6.674,.496,.573,1.292,'pintada','#a19c92',.222]],
   trees:[[5.681,2.521,4.696,'copa',1.054],[3.38,6.677,5.696,'copa',1.278]]},
 {id:'peris-16',plot:5493,source:'41es',a:[-825.8,44.7],b:[-826.4,36.4],
   wall:[3.183,.391,earth,'viejo','#b39870'],
   entries:[leaf(4.259,1.169,2.25,'#796048','lisa',{recess:.26,head:true,strut:iron})],
   panels:[[4.238,.622,.621,1.224,'pintada','#ece6c9',.227],
     [6.219,.981,1.509,.841,null,iron],[6.212,.872,1.423,.87,'persiana','#805b49',-.022],
     [6.217,.921,1.492,.853,'barras','#382b25',-.046]]}
]
