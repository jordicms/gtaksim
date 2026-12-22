import {finca,huecos,terrazas,balcones,tramos,con,cantos,liso} from './piezas.js'

// Frente marítimo entre la finca de las torres y la rotonda: les Vil·les y
// los bloques de Pilar Coloma y Conde Bau. Fotografías de fachada de
// Catastro (F + finca), vistas de noviembre de 2024 y panorámicas de 2018
// y 2024 desde el paseo.
const nata='#f7f4ea',blanco='#f9f8f3',hierro='#33373a',teja='#e9b98c'
const F=cp=>'F'+cp
const arcos=(c='#4a3426',paso=2.6,w=1.187)=>huecos({paso,w,tipo:'arco',s:.187,h:2.713,c,persiana:null})
const servicio=(tone,extra={})=>({tone,alto:2.813,frente:huecos({paso:4,w:.913,puerta:[.5,.913,'portal','#6b5a48',2.187]}),tras:liso,...extra})
const antepecho=[.313,'#ece8dc']

// CP 1530. Ochre brick villa: a gabled nave with a rosette, an octagonal
// apse to the sea and a brown canopy around it.
const ocre='#cf9f63',franja='#b9814c'
const ladrillo={tone:ocre,trim:'#e3bd86',finish:'ladrillo'}
const capilla=finca(1530,F(1530),[
 [[2328],{...ladrillo,h:5.587,tapa:Object.fromEntries([0,1,2,3,4,5,6,7,8].map(j=>[j,0])),teja:{cara:6,spec:{ridge:[7.213,2.213,3.607,.613,teja]}},
   frente:e=>({ground:[],ledges:[[.5,e.L,4.587,.213,.127,franja],[.5,e.L,5.313,.274,.213,'#e3bd86']],...(e.i===2?{signs:[[.5,6.013,1.187,1.187,'roseton',-4.313]]}:{})}),
   lado:e=>({ground:[],ledges:[[.5,e.L,4.587,.213,.127,franja],[.5,e.L,5.313,.274,.213,'#e3bd86']],...(e.i===2?{signs:[[.5,6.013,1.187,1.187,'roseton',-4.313]]}:{})})}],
 [[2330],{...ladrillo,h:3.687,techo:'#6d4632',
   frente:e=>{
     const doors=e.i===2?[[.5,2.413,.05,2.787,'portal','#4a3426'],[.13,1.013,.187,2.613,'arco','#4a3426'],[.87,1.013,.187,2.613,'arco','#4a3426']]:e.L>3.5?[[.5,1.313,.187,2.613,'arco','#4a3426']]:[]
     return {ground:[],loggias:[{t:.5,w:+(e.L-.213).toFixed(3),d:1.613,from:0,to:0,wall:.147,guard:e.i===2?0:1.013,kind:'forja',rail:hierro,inside:'#c79558',lining:'#c79558',soffit:.313,posts:[[.02,.087],[.98,.087]],slots:doors,relative:true}],
       ledges:[[.5,+(e.L+.6).toFixed(3),3.413,.213,.713,'#7b4a35'],[.5,+(e.L+.6).toFixed(3),3.613,.074,.813,'#8f5a40']]}
   }}],
 [[2327],{...ladrillo,h:4.313,techo:'#c4925c',teja:{eave:.487,tint:teja},frente:con(arcos(),e=>({ledges:[[.5,e.L,3.713,.187,.087,franja]]})),lado:con(arcos(),e=>({ledges:[[.5,e.L,3.713,.187,.087,franja]]}))}],
 [[2331],{tone:'#ead9b4',h:3.413,teja:{eave:.313},frente:huecos({paso:3,w:1.013,puerta:[.5]}),lado:huecos({paso:3,w:1.013})}],
 // Bar of the terrace, dark timber under a flat roof.
 [[2329],{tone:'#6d5140',h:2.687,techo:'#5b4636',cap:[.187,'#5b4636'],frente:e=>({ground:[[.5,+(e.L-.6).toFixed(3),'lamas',1.013,2.287,'#8a6a52']]}),tras:liso}]
])
// CP 1531 · Villa Isabel. Terracotta, balustraded roof with its name.
const barro='#cd7f58',isabel='#dd9b78'
const villaIsabel=finca(1531,F(1531),[
 [[2334],{tone:barro,trim:isabel,h:3.287,techo:'#4b5048',frente:e=>e.L>6?{ground:[],
   loggias:[{t:.5,w:9.613,d:2.613,from:0,to:0,wall:.387,guard:0,kind:'barras',rail:'#4b5048',inside:barro,lining:barro,soffit:.213,relative:true,posts:[[.03,.074],[.35,.074],[.65,.074],[.97,.074]],
     slots:[[.5,1.813,.39,2.687,'portal','#6b4029'],[.17,1.087,1.013,2.413,'lacado','#7a4a2f'],[.83,1.087,1.013,2.413,'lacado','#7a4a2f']]}],
   ledges:[[.5,11.013,3.087,.113,.613,'#3d463f'],[.5,2.813,.013,.187,.913,'#cfc6b4'],[.5,2.413,.187,.187,.613,'#d8cfbd']]}:{ground:[],ledges:[[.5,e.L,3.087,.113,.213,'#3d463f']]},tras:liso}],
 [[2335],{tone:barro,trim:isabel,h:4.013,tapa:{3:0},frente:huecos({paso:4.4,w:1.013,tipo:'lacado',c:'#8a5a3c'}),lado:huecos({paso:4.4,w:1.013,tipo:'lacado',c:'#8a5a3c'}),
   caras:{3:()=>({ground:[],cap:['balaustre',5,.813,isabel],numbers:[[.5,4.313,'VILLA',.287,'#35508a',undefined,-.187],[.66,4.313,'ISABEL',.287,'#35508a',undefined,-.187]],patches:[[.58,3.413,4.087,.713,barro]]})},
   cap:[.387,isabel]}],
 [[2332,2333],servicio('#e6d6b6',{teja:{gable:true,eave:.313,rise:.813}})]
])
// CP 1532. Cream house with a two-storey iron gallery and dark grilles.
const verdin='#3f4a45'
const galeria=e=>({ground:[],loggias:[{t:.5,w:+(e.L-.187).toFixed(3),d:e.L>6?2.813:2.213,from:0,to:1,wall:.187,guard:1.027,kind:'forja',rail:verdin,inside:'#ecdfbd',lining:'#ecdfbd',soffit:.387,relative:true,
   posts:e.L>6?[[.013,.074],[.27,.074],[.73,.074],[.987,.074]]:[[.03,.074],[.97,.074]],slots:e.L>6?[[.5,1.813,.187,2.613,'portal','#4f3a2c'],[.17,1.187,.587,2.387,'mallorquina','#4f3a2c'],[.83,1.187,.587,2.387,'mallorquina','#4f3a2c']]:[]}],
   ledges:[[.5,e.L+.4,3.013,.147,.313,verdin],[.5,e.L+.9,6.013,.187,.613,verdin]]})
const villaVerdin=finca(1532,F(1532),[
 [[2337],{tone:'#ecdfbd',h:6.287,techo:verdin,frente:galeria,lado:galeria,tras:liso}],
 [[2338],{tone:'#ecdfbd',h:6.613,teja:{eave:.387,rise:1.413,tint:'#e2bf98'},frente:huecos({paso:3.7,w:1.113,tipo:'mallorquina',c:'#5a4433',metal:hierro,bajada:0}),lado:huecos({paso:3.7,w:1.113,tipo:'mallorquina',c:'#5a4433'})}],
 [[2336],servicio('#e9ddc2',{teja:{gable:true,eave:.313,rise:.813}})]
])
// CP 1533 and 1534. Twin one-storey houses behind a single white
// balustrade, with a tiled dado and a dark canopy on the garden side.
const azotea=['balaustre',4,.813,blanco]
const gemela=(front,porch)=>({tone:'#f1e7dc',trim:blanco,h:4.087,techo:'#cdb79f',cap:[.187,blanco],
 frente:e=>({...huecos({paso:4.2,w:1.013,tipo:'mallorquina',c:'#e9e2d2',bajada:0})(e),cap:azotea}),lado:e=>({...huecos({paso:5,w:.913,tipo:'media'})(e),cap:azotea}),tras:huecos({paso:4,w:1.013}),
 caras:{[front]:e=>({ground:[[.5,1.313,'arco',.05,2.813,'#4a3426'],[.17,1.087,'arco',.713,2.713,'#4a3426'],[.83,1.087,'arco',.713,2.713,'#4a3426']],dado:['#b5745c',1.013],cap:['balaustre',4,.913,blanco],
   ...(porch?{ledges:[[.5,e.L-.027,3.087,.113,2.813,verdin],[.5,e.L-.027,2.913,.187,.053,verdin,2.76]],patches:[]}:{})})}})
const gemelas=[...finca(1533,F(1533),[[[2339],gemela(8,true)],[[2340],servicio('#e9ddc8',{teja:{eave:.287}})]]),
 ...finca(1534,F(1534),[[[2342],{...gemela(11,false),tapa:{11:0}}],
   [[2341],{tone:'#f1e7dc',h:3.287,techo:'#a8604a',frente:e=>e.L>5?{ground:[],loggias:[{t:.5,w:+(e.L-.213).toFixed(3),d:2.413,from:0,to:0,wall:.313,guard:0,kind:'forja',rail:hierro,inside:'#f1e7dc',lining:'#f1e7dc',soffit:.213,relative:true,posts:[[.02,.074],[.33,.074],[.67,.074],[.98,.074]],
      slots:[[.5,1.313,.32,2.813,'arco','#4a3426'],[.17,1.087,.913,2.713,'arco','#4a3426'],[.83,1.087,.913,2.713,'arco','#4a3426']]}],ledges:[[.5,e.L+.3,3.087,.147,.487,verdin],[.5,2.213,.05,.187,.613,'#d8cfbd']]}:{ground:[],ledges:[[.5,Math.max(.05,e.L-.013),3.087,.147,.113,verdin]]},tras:liso}],
   [[2343],servicio('#e9ddc8',{teja:{eave:.287}})]])]
// CP 1536. Mountain chalet: timber gable to the sea over a stone porch
// that carries the balustraded terrace of the first floor.
const crema='#ecdcc2',pino='#a86a45',piedra='#c9bda5'
const persianas=huecos({paso:3.1,w:1.087,tipo:'mallorquina',c:'#9c6243',bajada:0})
const chalet=finca(1536,F(1536),[
 [[2345],{tone:crema,trim:piedra,n:1,h:3.313,techo:'#c08a69',tapa:{0:0,1:0,2:0,3:1},cap:[.187,piedra],lado:e=>({...liso(e),cap:['balaustre',2,.787,piedra]}),frente:e=>e.L>6?{cap:['balaustre',5,.813,piedra],ground:[],
   loggias:[{t:.5,w:12.413,d:2.313,from:0,to:0,wall:.387,guard:0,rail:piedra,kind:'balaustre',inside:crema,lining:piedra,soffit:.413,relative:true,posts:[[.02,.413],[.34,.413],[.66,.413],[.98,.413]],slots:[[.18,1.813,.613,2.387,'mallorquina','#a8745a'],[.5,1.413,.4,2.787,'portal','#a8604f'],[.82,1.813,.613,2.387,'mallorquina','#a8745a']]}],
   ledges:[[.5,13.013,3.013,.213,.187,piedra],[.5,3.013,.013,.187,1.013,'#a8604f'],[.5,2.613,.2,.187,.613,'#a8604f']]}:{...liso(e),cap:['balaustre',2,.787,piedra]}}],
 [[2347],{tone:crema,trim:'#8d5a3c',h:6.287,tapa:{6:1,0:0,1:0,2:0,3:2,4:2,5:1},teja:{cara:0,spec:{ridge:[12.813,2.613,6.407,.913,teja]}},frente:persianas,lado:persianas,
   caras:{6:e=>({ground:[],rows:[[.13,.38,.62,.87].map(t=>[t,1.187,'mallorquina',.087,2.313,'#9c6243'])],overlays:[[.36,1.013,6.713,.987,'#9c6243','mallorquina',.07],[.64,1.013,6.713,.987,'#9c6243','mallorquina',.07]],
     strips:[],patches:[[.5,.147,6.213,2.413,pino],[.25,.147,6.213,1.113,pino],[.75,.147,6.213,1.113,pino],[.5,12.613,6.187,.187,pino]]})}}],
 [[2346],{tone:crema,trim:'#8d5a3c',alto:2.987,teja:{eave:.487,rise:1.013},frente:persianas,lado:persianas,tapa:{0:1}}],
 [[2344],{tone:crema,h:3.087,techo:'#b9826a',cap:[.287,piedra],frente:persianas,lado:persianas}]
])
// CP 1537. White villa with a curved pediment on its balustraded roof,
// pale canopy on slender black posts and arched black joinery.
const villaBlanca=finca(1537,F(1537),[
 [[2349],{tone:blanco,trim:blanco,h:3.413,techo:'#d9d9d3',tapa:{2:1},frente:e=>e.L>8?{ground:[],loggias:[{t:.5,w:11.213,d:3.013,from:0,to:0,wall:.413,guard:0,kind:'balaustre',rail:blanco,inside:blanco,lining:blanco,soffit:.187,relative:true,posts:[[.02,.074],[.34,.074],[.66,.074],[.98,.074]],
   slots:[[.5,1.413,.42,2.887,'arco','#2d2f30'],[.2,1.187,.42,2.887,'arco','#2d2f30'],[.8,1.187,.42,2.887,'arco','#2d2f30']]}],overlays:[[.18,3.413,.413,.813,blanco,'balaustre',.05],[.82,3.413,.413,.813,blanco,'balaustre',.05]],
   ledges:[[.5,12.013,3.187,.187,.713,blanco],[.5,3.413,.013,.213,1.013,'#dfe0dc'],[.5,3.013,.213,.187,.613,'#e9e9e4']]}:{ground:[],ledges:[[.5,Math.max(.05,e.L-.013),3.187,.187,.187,blanco]]},lado:liso}],
 [[2350],{tone:blanco,trim:blanco,h:6.413,cap:[.187,blanco],techo:'#bfc2bf',tapa:{7:1},frente:con(huecos({paso:4.6,w:1.413,tipo:'persiana',c:'#3a3c3d',bajada:0}),{cap:['balaustre',4,.813,blanco]}),lado:con(huecos({paso:4.6,w:1.413,tipo:'persiana',c:'#3a3c3d'}),{cap:['balaustre',3,.813,blanco]}),
   caras:{7:()=>({ground:[],rows:[[[.2,2.413,'persiana',.613,2.287,'#33363a'],[.8,2.413,'persiana',.613,2.287,'#33363a']]],cap:['balaustre',6,.813,blanco],crown:[3.013,1.413,blanco]})}}],
 [[2348],{tone:blanco,h:3.213,techo:'#7e9a5c',cap:[.187,blanco],frente:huecos({paso:3.4,w:1.613,tipo:'galeria',s:.087,h:2.487,c:'#33363a'}),lado:huecos({paso:3.4,w:1.613,tipo:'galeria',s:.087,h:2.487,c:'#33363a'})}]
])
// CP 1481. Yellow two-family villa between two white porches; its shield
// sits over the shared terrace wall.
const oro='#e8bd62',carpinteria='#7a4a30'
const terracita=e=>({ground:[],cap:['forja',2,.913,hierro],...(e.L>4.3&&e.i===1?{loggias:[{t:.5,w:4.213,d:3.413,from:0,to:0,wall:.387,guard:0,inside:oro,lining:blanco,soffit:.413,relative:true,posts:[[.03,.187],[.97,.187]],slots:[[.5,1.413,.4,2.687,'arco',carpinteria]]}],ledges:[[.5,2.413,.013,.187,.813,'#b0684a'],[.5,2.013,.2,.187,.413,'#b0684a']]}:{})})
const pareja=finca(1481,F(1481),[
 [[2147,2148],{tone:blanco,trim:blanco,h:3.287,techo:'#c78c67',frente:terracita,lado:terracita,tras:liso}],
 [[2146],{tone:oro,trim:'#f3e3bd',h:6.587,teja:{eave:.513,rise:1.813,lleno:.7,tint:teja},frente:con(huecos({paso:3.3,w:1.213,tipo:'mallorquina',c:carpinteria}),e=>e.L>5?{shades:[[.5,Math.min(3.4,e.L-1),.913,'#5d8a68',1,1,9]]}:{}),lado:huecos({paso:3.6,w:1.113,tipo:'mallorquina',c:carpinteria}),tras:huecos({paso:3.6,w:1.113})}]
])
// CP 1482. Slim white block with a terrace on every floor.
const estrecho=finca(1482,F(1482),[
 [[2153,2151,2149],{tone:'#f3f1ea',trim:blanco,alto:3.013,cap:[.813,blanco],frente:terrazas({d:1.413,rail:'#8a6a58',kind:'baranda',paso:3.3}),lado:huecos({paso:3.4,w:1.013}),tras:huecos({paso:3.6,w:1.013})}],
 ['*',{tone:'#f3f1ea',alto:3.013,cap:[.313,blanco],frente:liso}]
])
// CP 1484. Two new white blocks by Conde Bau and, by the sea, the restored
// white villa with paired arches and a tower under a red hip roof.
const moderno={tone:'#f7f7f5',trim:'#f7f7f5',alto:3.187,cap:[.387,'#e9ebea'],techo:'#c9ccca'}
const ventanaNegra={w:1.187,tipo:['media','carbon'],s:.187,h:2.487,c:'#4a5054',persiana:null}
const vila=finca(1484,F(1484),[
 [[2169,2181],{...moderno,frente:tramos([1,huecos({...ventanaNegra,paso:2.3})]),lado:e=>e.L>9?terrazas({d:1.613,kind:'mate',rail:'#cfd8da',paso:4.6,hueco:'galeria',cierre:'#4a5054',margen:.513})(e):huecos({...ventanaNegra,paso:2.7})(e),tras:e=>e.L>9?terrazas({d:1.613,kind:'mate',rail:'#cfd8da',paso:4.6,cierre:'#4a5054',margen:.513})(e):huecos({...ventanaNegra,paso:2.7})(e)}],
 [[2180,2187],{...moderno,tone:'#e4e6e6',frente:huecos({paso:3,w:2.013,tipo:'galeria',s:.087,h:2.487,c:'#4a5054'}),lado:huecos({paso:3,w:2.013,tipo:'galeria',s:.087,h:2.487,c:'#4a5054'}),tras:huecos({paso:3,w:2.013,tipo:'galeria',s:.087,h:2.487,c:'#4a5054'})}],
 [[2171,2176,2182,2184],{...moderno,frente:terrazas({d:1.413,kind:'mate',rail:'#cfd8da',desde:0,paso:4.6,cierre:'#4a5054'}),lado:terrazas({d:1.413,kind:'mate',rail:'#cfd8da',paso:4.6,cierre:'#4a5054'}),tras:terrazas({d:1.413,kind:'mate',rail:'#cfd8da',paso:4.6,cierre:'#4a5054'})}],
 [[2179],{tone:'#f3efe2',trim:'#e6dcc4',h:7.487,techo:'#c9a88a',frente:e=>({...huecos({paso:2.7,w:1.013,tipo:'arco',s:.387,h:2.813,c:'#6e7f7b',persiana:null})(e),...(e.L>3?{cap:['calado',Math.round(e.L/2.6),.713,'#f3efe2']}:{}),belt:'#e6dcc4'}),lado:e=>({...huecos({paso:3,w:1.013,tipo:'arco',s:.387,h:2.813,c:'#6e7f7b',persiana:null})(e),...(e.L>3?{cap:['calado',Math.round(e.L/2.6),.713,'#f3efe2']}:{}),belt:'#e6dcc4'})}],
 [[2174],{tone:'#f3efe2',trim:'#e6dcc4',h:11.213,teja:{eave:.613,rise:1.713,tint:'#e08a68'},frente:e=>({...huecos({paso:2.2,w:.913,tipo:'arco',s:.587,h:2.787,c:'#6e7f7b',persiana:null})(e),belt:'#e6dcc4'}),lado:e=>({...huecos({paso:2.2,w:.913,tipo:'arco',s:.587,h:2.787,c:'#6e7f7b',persiana:null})(e),belt:'#e6dcc4'})}],
 ['*',{...moderno,tone:'#f3efe2',alto:3.013,frente:huecos({paso:3,w:1.013}),lado:huecos({paso:3,w:1.013}),tras:liso}]
])
// CP 1509 and 1510. White houses under low tiled roofs, back to back.
const encalada={tone:blanco,trim:blanco,h:5.987,teja:{eave:.487,tint:'#cfa27e'},frente:huecos({paso:3.4,w:1.413,tipo:'mallorquina',c:'#eceae2',s:.187,h:2.313,bajada:0}),lado:huecos({paso:3.4,w:1.113,tipo:'persiana',c:'#eceae2'})}
const blancas=[...finca(1509,F(1509),[['*',encalada]]),...finca(1510,F(1510),[['*',{...encalada,frente:huecos({paso:3.2,w:1.213,tipo:['media','lacado'],c:'#7a4a30',s:.387,h:2.313,puerta:[.5,1.213,'portal','#7a4a30']})}]])]
// CP 1655. Twin towers in warm grey brick. White slabs with rounded ends
// and glass guards stand out on the seaward side.
const visera='#e9e8e4'
const vuelo=e=>e.L<3?huecos({paso:2.7,w:1.213})(e):con(terrazas({d:1.613,kind:'mate',rail:'#dfe5e4',paso:4.1,margen:.213,cierre:'#6e6a66'}),{ledges:Array.from({length:Math.max(0,e.n-1)},(_,k)=>[.5,+(e.L+.4).toFixed(3),+((k+1)*e.step-.187).toFixed(3),.313,.787,visera])})(e)
const torres=finca(1655,F(1655),[
 [v=>v.n>9,{tone:'#a39285',trim:visera,alto:3.013,cap:[1.013,visera],techo:'#8f8a83',frente:vuelo,lado:huecos({paso:3.1,w:1.213,c:'#e6e3dc'}),tras:huecos({paso:3.1,w:1.213,c:'#e6e3dc'})}],
 ['*',{tone:'#b5a698',trim:visera,alto:3.013,cap:[.387,visera],frente:huecos({paso:3.4,w:1.613,tipo:'galeria',s:.087,h:2.387}),tras:huecos({paso:4})}]
])
// CP 1528. Mustard blocks and tower: white slabs, brown blinds and
// panels of reddish lattice at the ends of the terraces.
const mostaza='#e0a93f'
const mostazaFrente=con(tramos([1,terrazas({d:1.387,kind:'barras',rail:'#8d4b39',paso:4.4,margen:.187,cierre:'#7a4a38',hueco:['galeria','sol']})]),cantos('#f4efe2',.313,.147))
const mostazaLado=con(huecos({paso:3.1,w:1.387,tipo:['media',['celosia',1.013,.413,2.613]],c:'#8d4b39',bajada:.5}),cantos('#f4efe2',.313,.087))
const pinar=finca(1528,F(1528),[
 [v=>v.n>=9,{tone:mostaza,trim:'#f4efe2',alto:2.987,cap:[.987,'#f4efe2'],propias:true,techo:'#c9a27a',frente:e=>e.L>9?con(huecos({paso:3.2,w:1.413,c:'#8d4b39',bajada:.45}),cantos('#f4efe2',.287,.074))(e):mostazaFrente(e),lado:mostazaFrente,tras:mostazaLado}],
 [v=>v.n>2,{tone:mostaza,trim:'#f4efe2',alto:3.013,cap:[.687,'#f4efe2'],techo:'#c9a27a',frente:e=>e.L>1.9?mostazaFrente(e):liso(e),lado:e=>e.L>1.9?mostazaLado(e):liso(e),tras:mostazaLado}],
 ['*',{tone:mostaza,trim:'#f4efe2',h:3.013,cap:[.287,'#f4efe2'],frente:huecos({paso:3.4}),tras:liso}]
])
// CP 1478. White blocks with a wide tiled eave and a projecting stair on
// Conde Bau; a white villa with a round window by the promenade.
const cala=finca(1478,F(1478),[
 [[2134,2137],{tone:blanco,trim:blanco,alto:3.013,teja:{eave:.713,rise:1.613,lleno:.72,tint:teja},frente:balcones({paso:4.1,w:2.613,d:.813,rail:'#6b5342'}),lado:huecos({paso:3.4,w:1.213}),tras:terrazas({d:1.313,rail:'#6b5342',paso:4})}],
 [[2133,2136],{tone:blanco,trim:blanco,alto:3.013,teja:{eave:.587,tint:teja},frente:huecos({paso:1.5,w:.487,s:1.013,h:2.087,metal:'#3b3d3f',persiana:null}),lado:huecos({paso:2.4,w:.587})}],
 [[2132,2131],{tone:blanco,trim:blanco,alto:3.013,teja:{eave:.587,rise:1.387,lleno:.6,tint:teja},frente:huecos({paso:3.1,w:1.413,tipo:['arco','galeria'],s:.187,h:2.387,c:'#7a5a44',persiana:null}),lado:huecos({paso:3.4,w:1.213,c:'#7a5a44'})}],
 // Car shelter whose back closes the plot on Conde Bau.
 ['*',{tone:blanco,h:2.587,cap:[.187,blanco],frente:e=>({...liso(e),dado:['#bdb3a0',1.187,'mamposteria']}),tras:liso}]
])
// CP 1479. Seventeen floors, one bay wide: white frames filled with
// terraces, some glazed, and a few coloured awnings.
const rejillaTorre=terrazas({d:1.513,kind:'barras',rail:'#5b5f60',paso:3.3,margen:.213,cristal:.42,tabique:.213,toldos:['#e0a63c',.09]})
const faro=finca(1479,F(1479),[
 [v=>v.n>9,{tone:'#ecebe5',trim:blanco,alto:2.963,cap:[1.087,'#dcdbd4'],techo:'#c7bcae',frente:con(rejillaTorre,cantos(blanco,.287,.113)),lado:con(rejillaTorre,cantos(blanco,.287,.113)),tras:huecos({paso:3,w:1.213})}],
 ['*',{tone:blanco,h:2.687,cap:[.213,blanco],frente:huecos({paso:4}),tras:liso}]
])
// CP 1480. Cream block behind a steel frame with glazed terraces.
const acero='#4b5052'
const marcoAcero=con(terrazas({d:2.013,kind:'mate',rail:'#b9c8c5',paso:3.4,margen:.187,tabique:.113,cierre:acero}),e=>({patches:[],ledges:Array.from({length:e.n-1},(_,k)=>[.5,+(e.L-.013).toFixed(3),+((k+1)*e.step-.087).toFixed(3),.187,.213,acero])}))
const acerado=finca(1480,F(1480),[['*',{tone:'#efe4cb',trim:'#f4ecd9',alto:3.013,propias:true,cap:[.787,'#e3d8bf'],frente:e=>e.L>5&&e.L<14?marcoAcero(e):huecos({paso:3.3,w:1.213})(e),lado:huecos({paso:3.3,w:1.213}),tras:huecos({paso:3.3,w:1.213})}]])
// CP 1477. Cream six-storey block; terraces with green awnings to the side.
const cremaVerde=finca(1477,F(1477),[['*',{tone:'#ead9a9',trim:'#f1e6c6',alto:2.963,cap:[.913,'#ead9a9'],techo:'#c98f78',frente:e=>e.L>12?con(terrazas({d:1.413,kind:'barras',rail:'#5f7d62',paso:4.2,cristal:.12,toldos:['#3f7d5a',.3]}),{})(e):huecos({paso:2.8,w:1.187,bajada:.4})(e),lado:terrazas({d:1.413,kind:'barras',rail:'#5f7d62',paso:4.2,cristal:.12,toldos:['#3f7d5a',.3]}),tras:huecos({paso:3.1})}]])
// CP 1483 · Los Príncipes. Six bands of cream terraces that turn the corner
// over an open ground floor with parked cars.
const banda='#efe8d5'
const bandas=e=>e.L<.9?liso(e):{ground:[],loggias:[{t:.5,w:+(e.L-.027).toFixed(3),d:1.187,from:0,to:0,wall:.05,guard:0,inside:'#6d6a62',lining:'#8b877c',soffit:.213,slots:[]},{t:.5,w:+(e.L-.027).toFixed(3),d:1.287,from:Math.max(1,e.k),to:e.n-1,wall:1.013,guard:1.187,kind:'barras',rail:'#5c625f',inside:'#d9cfb8',lining:banda,soffit:.413,relative:true,
  slots:Array.from({length:Math.max(1,Math.round(e.L/3.1))},(_,j,n=Math.max(1,Math.round(e.L/3.1)))=>[(j+.5)/n,Math.min(1.813,e.L-.3),1.02,2.387,'galeria','#eceae3'])}]}
const principes=finca(1483,F(1483),[
 [v=>v.area>200||v.n===7,{tone:'#dcd2bb',trim:banda,alto:2.963,cap:[.787,banda],techo:'#cc9379',frente:huecos({paso:3.1,w:1.813,tipo:'galeria',s:.087,h:2.387}),lado:huecos({paso:3.1,w:1.813,tipo:'galeria',s:.087,h:2.387}),tras:huecos({paso:3.1})}],
 ['*',{tone:banda,trim:banda,alto:2.963,cap:[.313,banda],techo:'#dcd2bb',frente:bandas,lado:bandas,tras:bandas}]
])
// CP 1402. Ochre brick; brown steel frames carry the terraces.
const herrumbre='#6b4336'
const andamio=con(terrazas({d:1.413,kind:'barras',rail:herrumbre,paso:3.7,margen:.187,tabique:.113,toldos:['#d9c9a4',.18]}),e=>({ledges:Array.from({length:e.n},(_,k)=>[.5,+(e.L-.013).toFixed(3),+((k+1)*e.step-.113).toFixed(3),.187,.187,herrumbre])}))
const andamiada=finca(1402,F(1402),[
 [v=>v.n>=3,{tone:'#d9b98a',trim:'#efe2c4',finish:undefined,alto:2.987,cap:[.813,'#e6d3ad'],techo:'#b8765c',frente:e=>e.L>3.4?andamio(e):huecos({paso:2.6,w:1.013})(e),lado:con(huecos({paso:3.1,w:1.213,bajada:.45}),e=>({finish:'ladrillo',tone:'#c98f5e'})),tras:huecos({paso:3.1,w:1.213})}],
 ['*',{tone:'#d9b98a',alto:2.813,cap:[.313,'#e6d3ad'],frente:huecos({paso:3.6}),tras:liso}]
])
export const frenteMaritimo=[...capilla,...villaIsabel,...villaVerdin,...gemelas,...chalet,...villaBlanca,...pareja,...estrecho,...vila,...blancas,...torres,...pinar,...cala,...faro,...acerado,...cremaVerde,...principes,...andamiada]
