import {gate,runs,posts} from './lindes.js'

// On the promenade the garden path and the driveway are open, a long
// way apart. The narrow, closed gate is at the other end, on La Corte.
const plot=6010,white='#f9f8f1',cream='#e7d6bc',stone='#b9a78e',green='#537452'
const cap='#e6d9c4',park='#aaa7a0',turf='#88a251',path='#deccb4'
// The original CP chord from [-110.5,206.6] to [-87.1,168.4]
// barely left 14 cm next to the route centre. Move the masonry
// 48–56 cm towards the garden. Keep the public street untouched.
const corner=[-111.064,206.574],north=[-87.734,168.372],west=[-209,171.8]
const side=[-215.4,195.5],back=[-216.1,201.8],kink=[-168.1,204]
const hedge=(l,r,h,d=.437,t=.737)=>[l,r,d,h,t,.09,'#bfd678']
const apron={id:'jardin-16',plot,source:'8cr',a:corner,b:north,
 wall:[.467,.243,cream,'travertino',cap],
 entries:[{u:13.939,w:2.174,pad:[7.757,path]},{u:37.516,w:6.327,pad:[4.831,park]}],
 clipped:[hedge(.123,12.746,.864),hedge(15.143,31.477,.913)],
 piers:[[34.131,.441,1.565,stone,cap],[40.881,.396,1.576,stone,cap]],
 beams:[[32.867,2.117,.954,.945,.141,.256,cream],[42.85,3.717,.953,.942,.134,.251,cream]],
 solids:[[31.804,34.13,0,.276],[40.886,44.691,0,.267]],
 palms:[[5.792,2.511,8.314,.779],[20.418,6.195,8.489,.894],[28.022,4.35,8.934,.806]],
 specimens:[[8.25,4.747,4.228,'bola',1.309],[10.722,6.675,3.897,'bola',1.249],
  [21.783,2.416,3.464,'bola',1.08],[24.874,3.948,3.961,'bola',1.384],[28.82,6.746,3.872,'bola',1.341]],
 boxes:[[33.358,.952,.378,.433,'#9b9186',-.029,'caja']],
 numbers:[[33.58,1.301,16,.174,'#353837',white,-.044]],
 beds:[[turf,[.223,.317],[34.226,.344],[27.16,19.713],[7.139,11.316]],
  [path,[12.857,.184],[15.021,.184],[15.815,6.227],[18.756,12.547],[17.437,18.315],[15.215,19.337],[16.572,12.315],[13.659,6.214]],
  [park,[34.176,.409],[40.935,.413],[20.621,22.932],[20.082,20.018]]],
 reserve:13.896}
const stonework={wall:[.942,.238,'#b4a893','tosca',cap],pierFinish:'tosca',
 top:[.467,'aspaDoble',white,.469],noRim:true,bond:1.074}
const pier=(u,end=false)=>[u,end?.338:.271,end?1.585:1.45,stone,white,end?'bola':'pico']
const gateWest={...stonework,id:'corte-16',plot,source:'8db',a:west,b:side,
 entries:[gate(1.411,1.106,1.551,white,'calada',.146,{iron:'volutas',apron:[.432,white],pad:[6.017,park]})],
 piers:[pier(.691,true),pier(2.131,true),...Array.from({length:6},(_,i)=>pier(5.81+i*3.614))],
 boxes:[[3.234,.469,.476,.201,'#59534d',-.025,'lamas']],
 parking:[[3.481,18.347,.821,4.377,7,1.091]],
 beds:[[park,[.377,.484],[23.97,.484],[20.198,18.269],[.783,15.872]]],reserve:16.828}
const bend={...stonework,id:'corte-16-giro',plot,source:'8dc',a:side,b:back,
 piers:[pier(2.88),pier(6.152)],parking:[[.297,5.144,.857,4.461,2,.718]],reserve:7.123}
const boundary={plot,source:'8dd',wall:[1.063,.228,'#c7af91','travertino',cream],
 top:[.766,'aparejo',white,1.169]}
const coping=(w,n)=>posts(.269,w,n,.249,2.033,cream,white)
const play={...boundary,id:'juegos-16',a:back,b:kink,piers:coping(47.793,13),
 slide:[17.768,6.181,1.571,'#e34531','#b53930','#2472ac'],
 springs:[[14.873,5.818,.654,'#eeaa34']],seats:[[21.941,1.659,1.928],[31.286,9.457,1.913]],
 solids:[[17.204,20.912,5.74,6.601],[14.437,15.304,5.583,6.169],[20.98,22.922,1.384,1.963],
 [30.298,32.27,9.185,9.749]],trees:[[11.36,6.777,6.411,'orchard',.622],[24.34,6.716,6.788,'orchard',.622]],
 beds:[[park,[.227,.24],[23.574,.268],[23.284,11.916],[.048,8.898]],
 ['#698674',[13.379,2.187],[21.52,2.209],[21.497,9.747],[13.336,9.69]]],reserve:10.182}
const pool={...boundary,id:'vaso-16',a:kink,b:corner,piers:coping(56.788,16),
 specimens:[[13.228,1.291,3.825,'bola',1.462],[42.946,7.144,4.078,'bola',1.211]],
 seats:[[43.093,11.873,1.712]],solids:[[42.238,43.976,11.574,12.185]],
 beds:[[turf,[38.108,1.694],[56.143,.366],[45.451,13.859],[39.184,13.626]]],reserve:10.021}
// The villas and the community share just one fence. The aligned row
// of painted spaces is on the car-park side of it.
const bay={id:'plazas-16',plot,source:'8cu',a:north,b:[-150.1,165.7],wall:[0,.086],
 parking:[[4.558,56.371,.836,4.403,23,.111],[36.432,15.533,9.056,4.612,6,.086]],
 beds:[[park,[3.247,.233],[62.668,.231],[62.793,10.932],[30.946,8.819],[7.989,8.052]]],reserve:9.362}
const fence={id:'plazas-16-puente',plot,source:'8cy',a:[-150.1,158.8],b:west,
 wall:[.374,.169,stone],top:[1.354,'tenis',green,2.269],stiles:[2.871,green,.041],
 noRim:true,clipped:[[.041,59.891,.307,1.426,.512,.167,'#8f976c']],
 parking:[[.817,57.483,.873,4.265,23,.145]],beds:[[park,[.619,.521],[58.482,.31],[52.326,8.187],[.593,18.863]]],reserve:9.673}
export const lindes16=[apron,gateWest,bend,play,pool,bay,fence]
