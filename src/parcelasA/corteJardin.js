// Entrance to Corteksim at the back of the parking bays in La Corte.
// Final works photographs, 19 May 2022. The newer street views show
// the hedge up against the mesh, without the temporary advertising.
import {xy} from './plataforma.js'

const white='#fbfaf8',charcoal='#353536',steel='#777777'
const court=[-210.3,-132.6],north=[-205.9,-166.1],west=[-247.6,-168.7]
const frame={plot:1165,source:'F1165'}
const beam=(d,t,c=white)=>[12.498,2.824,2.617,.156,d,t,c]
const trim=(u,w=.253,h=2.648)=>[u,w,h,white]
const start=[-258.7,-135.1],middle=[-275.278,-135.971],end=[-280.6,-136.2]
const elbow=[-280.527,-136.785],corner=[-278.461,-136.696],goya=[-277.7,-136.1]
const lawn='#87a847',pale='#b2aca4'
// Keep the pool in its original outline. This arm of the enclosure
// stands on the grass beyond the coping, not in the water.
const path=(tint,...points)=>[tint,...points]
export const corteJardin=[
 {...frame,id:'corte-52',source:'6ai',a:court,b:north,wall:[.214,.169,white],
   top:[1.699,'alambre','#c0c5bf',1.409],stiles:[1.686,'#565956',.052],
   reserve:[court,north,[-275.9,-170.5],end],deck52:true,rooted:true,
   entries:[
    {u:12.498,w:1.817,leaf:'calada',iron:'varillas',recess:1.49,c:charcoal,sections:2,
      cheeks:2.556,h:2.197,pad:[1.567,pale],pull:[.157,steel,1.017,.751]},
    {u:23.786,w:2.313,leaf:'lisa',c:white,back:white,handle:false,h:2.002,recess:.019},
    {u:30.686,w:5.402,open:'corte',basement:[24,2.328,-1.608,white]}],
   piers:[trim(11.461),trim(13.661,.486),trim(22.508,.234,2.035),trim(25.033,.217,2.035)],
   beams:[beam(.097,.181),beam(1.539,.352),beam(.737,.078,steel),[23.78,2.658,2.008,.123,.192,.382,white]],
   numbers:[[13.664,1.667,52,.197,charcoal,white,-.056]],
   boxes:[[13.628,1.146,.154,.303,charcoal,-.052,'chapa'],[23.262,.222,1.054,1.564,steel,-.013,'caja'],
     [24.364,.217,1.013,1.567,'#8c8d8a',-.014,'caja'],[21.969,.282,.627,.725,'#90928d',-.026,'caja']],
   bands:[[.048,11.284,1.89,.054,'#8c513e',.034,.082]],
   clipped:[[.021,10.966,.144,1.153,.412,.12],[14.055,22.367,.134,1.942,.638,.124]],
   climbers:[[.109,4.228,1.403],[5.629,8.441,1.389],[9.682,11.13,1.697],[14.731,21.417,1.811]],
   specimens:[[17.956,7.344,3.127,'olivo',1.452],[22.761,5.724,2.865,'pala'],
    [1.451,8.776,3.798,'suelta',1.457],[.976,15.711,3.683,'suelta',1.416],[.559,21.52,3.282,'suelta',1.553],
    [.332,28.234,3.727,'suelta',1.089],[8.839,4.076,2.731,'yuca']],
   beds:[path(lawn,[.123,.246],[27.781,.247],[26.522,22.519],[7.898,32.481],[-1.668,41.165]),
     path(pale,[1.077,32.957],[5.119,33.231],[6.727,44.021],[3.231,44.224]),
     path('#c7c3bb',[21.39,.142],[27.913,.121],[27.56,4.566],[24.16,4.661],[21.203,2.618])]},
 // This piece of the common line ends at the rear wall of the
 // descending garage. The rest is the right cheek of that drive.
 {...frame,id:'corte-jardin-norte',a:[-229.919,-167.6],b:west,wall:[1.822,.189,white],
   top:[.343,'liston',steel,1.518]},
 {...frame,id:'corte-jardin-sur',a:[-220.2,-133.1],b:court,wall:[1.753,.159,'#e1dfdc'],
   clipped:[[.652,9.875,.215,1.962,.627,.167]]},
 // The last 2.9 m face the blind end of Frai Bartolo rather than
 // the neighbour's yard. Keep the vehicle envelope clear at the stop.
 {...frame,id:'corte-remate-frai',a:elbow,b:corner,wall:[1.873,.186,'#cbc7c0']},
 {...frame,id:'corte-retorno-frai',a:corner,b:goya,wall:[1.873,.186,'#cbc7c0']},
 {...frame,id:'corte-fondo-piscina',a:goya,b:middle,wall:[1.873,.186,'#cbc7c0']},
 {...frame,id:'corte-encuentro-frai',a:[-280.5,-137],b:end,wall:[1.887,.182,'#dcd7d0']},
 {...frame,id:'corte-encuentro-tenis',a:[-275.873,-170.481],b:[-276.2,-168.4],wall:[1.536,.186,white]},
 {...frame,id:'corte-balaustres',a:middle,b:start,wall:[0,.168],
   overDivider:[1.28,.657,white,'balaustre'],climbers:[[.428,15.949,1.245]]},
 {...frame,id:'corte-trasera-gris',a:start,b:[-238.7,-134.1],wall:[0,.167],
   overDivider:[1.214,.589,'#c9c4bf',null],climbers:[[.429,8.387,1.183]]},
 {...frame,id:'corte-piscina',a:xy(-1.205,29.085),b:xy(-1.205,16.864),
   wall:[.097,.092,'#c3c0bd'],top:[1.025,'tenis','#8e8f91',1.559],stiles:[1.536,'#7c7c7c'],
   entries:[{u:7.627,w:1.975,pad:[1.619,'#c2b9ae',.004]}],
   beds:[path(pale,[1.479,.003],[1.271,22.411],[9.223,22.411],[9.236,.014]),
     path(lawn,[9.326,.181],[9.291,24.728],[12.124,24.952],[12.05,.149])],
   rooted:true,clipped:[[10.811,11.837,3.985,.821,.581,.002],[10.847,12.049,7.611,.78,.563,.003],
    [10.707,12.048,11.285,.885,.589,.012],[10.982,11.968,15.183,.706,.508,.009],
    [10.857,12.051,18.932,.87,.553,.012]]},
 // On the other side of the ramp the low continuous hedge belongs
 // to the tower. It ends where its CP turns back into La Corte.
 {plot:1157,source:'6ah',id:'corte-aparcamiento',a:north,b:[-170.7,-163.9],
   wall:[.566,.219,white],top:[.765,'tenis','#70786b'],clipped:[[.016,35.207,.008,1.454,.678,.134]],
   reserve:9.832,palms:[[3.424,2.355,6.937,.688],[8.413,2.506,7.741,.669],[13.187,2.758,6.124,.694],[21.81,3.025,7.247,.567],[26.035,3.414,5.859,.565]]}
]
