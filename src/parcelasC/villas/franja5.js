import {finca,conLocal,huecos,terrazas,balcones,tramos,con,cantos,liso} from './piezas.js'

// Franja Z −5: Jorge Comín, Colòmbia, Jaume I, Mas de Sirera, la Bartola y la
// Parreta. Fotografías de fachada de Catastro (F + finca) y ortofoto.
const cal='#f8f6f0',hueso='#ece4d2',negro='#34383a',teja='#e3b795'
const F=cp=>'F'+cp
const reja={metal:'#3b3f41'}

// CP 1318. Grey and sand blocks in steps; glazed terraces, a taller stair
// core and set-back attics between them.
const arena='#d6cfc0',gris='#b9b5ab'
const vidriada=con(terrazas({d:1.513,kind:'mate',rail:'#cfe0dc',paso:4.4,margen:.187,cristal:.08,cierre:'#7b8184'}),cantos('#e4dfd2',.287,.087))
const bartola=finca(1318,F(1318),[
 [v=>v.n===1,{tone:gris,alto:2.813,cap:[.213,arena],frente:liso}],
 ['*',{tone:arena,trim:'#e4dfd2',alto:2.987,cap:[.413,'#e4dfd2'],techo:'#c3bdb0',
   frente:e=>e.L>3?vidriada(e):con(huecos({paso:2.4,w:.987}),()=>({tone:gris}))(e),
   lado:e=>e.L>5?vidriada(e):huecos({paso:2.7,w:1.013})(e),
   tras:e=>e.L>6?vidriada(e):huecos({paso:2.9,w:1.187})(e)}]
])
// CP 1356 and 1357. Cream villas, broad tiled eaves and white diamond
// grilles; the terrace of the first is over the garage.
const rombos={w:1.413,tipo:'rombos',s:.813,h:2.313,c:'#efe9dd',persiana:null}
const villaCrema=(extra={})=>({tone:'#e8d9bd',trim:'#f2ead8',alto:3.087,teja:{eave:.713,rise:1.413,lleno:.6,tint:teja},frente:huecos({...rombos,paso:3.2,puerta:[.5,1.213,'arco','#8c5a36']}),lado:huecos({...rombos,paso:3.6}),...extra})
const cremas=[
 ...finca(1356,F(1356),[
   [[1302],{tone:'#e8d9bd',trim:'#f2ead8',h:3.087,cap:[.187,'#f2ead8'],frente:e=>({ground:e.L>5?[[.5,3.013,'seccional',.05,2.313,'#f0efe9']]:[],cap:['rombos',2,.913,'#4b4a45']}),lado:e=>({ground:[],cap:['rombos',2,.913,'#4b4a45']}),tras:e=>({ground:[],cap:['rombos',2,.913,'#4b4a45']})}],
   ['*',villaCrema()]]),
 ...finca(1357,F(1357),[['*',villaCrema()]])
]
// CP 1373. Four rows of white terraced houses: brown shutters, small
// tiled canopies and one roof slope to each side of the ridge.
const adosada={tone:cal,trim:cal,alto:3.25,teja:{agua:true,rise:1.213,eave:.387,tint:'#dcae8c'},
 frente:e=>e.L<3?huecos({paso:2,w:.913,tipo:'mallorquina',c:'#8a5a3c'})(e):con(huecos({paso:2.7,w:1.213,tipo:['mallorquina',['galeria',1.813,.087,2.387]],c:'#8a5a3c',bajada:0}),{rails:[[.5,Math.min(4.6,e.L-.6),.713,'barras','#f3f1ea',1,1]],shades:[[.5,Math.min(4.2,e.L-.9),.813,'#c8a07e',0,0]]})(e),
 lado:huecos({paso:3.2,w:1.013,tipo:'mallorquina',c:'#8a5a3c'}),tras:huecos({paso:2.8,w:1.187,tipo:'mallorquina',c:'#8a5a3c',puerta:undefined})}
// The fifteen houses that face Jorge Comín keep their earlier model, already
// checked against the photograph.
const conservadas=[1389,1454,1452,1450,1448,1446,1444,1433,1430,1426,1422,1418,1414,1411,1408]
const comin=finca(1373,F(1373),[[conservadas,null],[v=>v.n===1,{tone:cal,h:2.913,teja:{eave:.313,tint:'#dcae8c'},frente:huecos({paso:3.4,w:1.213,tipo:'mallorquina',c:'#8a5a3c'})}],['*',{...adosada,tras:adosada.frente}]])
// CP 1374. White cubes of two and three floors with grilled windows, a
// tiled canopy over each door and railings around the roofs.
const enrejado=huecos({paso:2.7,w:1.187,tipo:['media',['calado',.913,1.013,2.013]],c:'#5b5148',...reja,puerta:[.5,.987,'portal','#e7e4db']})
const cubos=[...finca(1374,F(1374),[
 [[1455],null],
 [v=>v.n===1,{tone:cal,h:2.787,cap:[.213,cal],frente:huecos({paso:3.6,w:1.013})}],
 ['*',{tone:cal,trim:cal,alto:2.913,cap:[.187,cal],techo:'#c98b6b',frente:e=>({...enrejado(e),cap:e.n>2?['barras',Math.max(2,Math.round(e.L/1.9)),.913,'#e9e6de']:undefined,...(e.L>3&&!e.k?{ledges:[[.5,Math.min(e.L-.2,2.8),2.687,.113,.713,'#b9785a']]}:{})}),lado:enrejado,tras:enrejado}]
])]
const azalea=conLocal(1374,1455,F(1374),{tone:cal,trim:cal,frente:huecos({paso:2.6,w:1.013})},[1])
// CP 1375. Detached houses on Colòmbia: brown brick and cream render
// under dark hipped tiles, white balustrades.
const ladrilloC='#c08c68'
const colombia=finca(1375,F(1375),[
 [v=>v.n===1,{tone:hueso,trim:cal,h:2.913,cap:[.313,cal],techo:'#c98b6b',frente:e=>({...huecos({paso:3.2,w:1.813,tipo:'persiana',s:.087,h:2.313})(e),...(e.L>4?{cap:['balaustre',Math.max(2,Math.round(e.L/2.4)),.787,cal]}:{})})}],
 [v=>v.id%3===0,{tone:ladrilloC,finish:'ladrillo',trim:cal,alto:3.013,teja:{eave:.587,rise:1.513,lleno:.6,tint:'#c98a68'},frente:huecos({paso:3.1,w:1.313,puerta:[.5,1.187,'portal','#6b4a34']}),lado:huecos({paso:3.3,w:1.187})}],
 ['*',v=>({tone:v.id%2?'#efe3c9':cal,trim:cal,alto:3.013,teja:{eave:.513,rise:1.413,lleno:.6,tint:'#d59a77'},frente:huecos({paso:3.1,w:1.313,tipo:v.id%2?'media':'mallorquina',c:v.id%2?cal:'#7a5a44',puerta:[.5,1.187,'portal','#6b4a34']}),lado:huecos({paso:3.3,w:1.187})})]
])
// CP 1378. White gabled houses with stone panels; CP 1379, brick below and
// cream above under a deep tiled eave.
const blanca5=finca(1378,F(1378),[
 [v=>v.n>1,{tone:cal,trim:cal,h:6.387,teja:{gable:true,eave:.113,rise:1.213,tint:'#d9b79c'},frente:con(huecos({paso:3,w:.913}),{patches:[[.5,1.213,1.013,4.613,'#a58763','laja']]}),lado:huecos({paso:3,w:1.013})}],
 ['*',{tone:cal,trim:cal,h:3.187,cap:[.287,cal],frente:huecos({paso:3.2,w:1.813,tipo:'galeria',s:.087,h:2.387,c:'#5a5f60'})}]
])
const porton22=finca(1379,F(1379),[
 [[1548],{tone:'#efe5cf',trim:'#efe5cf',alto:3.087,teja:{eave:.913,rise:1.813,lleno:.5,tint:teja},dado:['#b98459',2.987,'ladrillo'],frente:con(huecos({paso:3.2,w:1.813,tipo:'galeria',s:.087,h:2.387,c:'#3a3d3e',bajada:0}),e=>e.L>5?{shades:[[.5,3.4,1.113,'#e9dcc0',1,1]]}:{}),lado:huecos({paso:3.4,w:1.213,c:'#3a3d3e'})}],
 ['*',{tone:'#b98459',finish:'ladrillo',trim:'#efe5cf',h:3.013,cap:[.187,'#efe5cf'],frente:huecos({paso:3.4,w:1.813,tipo:'galeria',s:.087,h:2.387,c:'#3a3d3e'})}]
])
// CP 1380 and 1381. Six equal houses in sage and tan: a skirt of tiles
// between floors, white louvres and an outside stair to the door.
const salvia=tone=>({tone,trim:cal,alto:3.087,teja:{eave:.613,rise:1.713,tint:'#d9a27f'},
 frente:con(huecos({paso:3.4,w:1.513,tipo:'mallorquina',c:cal,s:.913,h:2.213,bajada:0,puerta:[.27,1.087,'portal',cal]}),e=>e.L>5?{ledges:[[.5,e.L+.2,3.013,.147,.587,'#c67f5b']]}:{}),lado:huecos({paso:3.6,w:1.313,tipo:'mallorquina',c:cal,bajada:0})})
const gemelas=[...finca(1380,F(1380),[['*',salvia('#d3d6bd')]]),...finca(1381,F(1381),[[v=>v.n===1,{tone:'#cdb491',h:2.587,cap:[.147,cal],frente:liso}],['*',salvia('#cdb491')]])]
// CP 1383 and 1384. Twin modern houses: pale long brick around a hall
// clad in blue-grey tiles, a glass balcony and roller doors.
const palido=(cp,front)=>finca(cp,F(cp),[[v=>v.n===1,{tone:'#f0ebdf',h:2.987,cap:[.187,'#f0ebdf'],frente:liso}],
 ['*',{tone:'#eee6d6',finish:'ladrillo',trim:'#eee6d6',alto:3.213,cap:[.387,'#e3d9c5'],techo:'#c9c4b9',frente:e=>e.L>5?con(huecos({paso:3.3,w:1.413,tipo:'persiana',c:'#b9bcbc',s:.113,h:2.413}),{patches:[[.5,Math.min(2.6,e.L*.3),0,6.213,'#64798a','cuadro']],overlays:[[.5,Math.min(1.813,e.L*.22),.05,5.413,'#7fa0b5','vidrio',.04]],rails:[[.18,Math.min(3.4,e.L*.33),1.187,'mate','#a9c0cc',1,1]]})(e):huecos({paso:3,w:1.213,tipo:'persiana',c:'#b9bcbc'})(e),lado:huecos({paso:3.4,w:1.213,tipo:'persiana',c:'#b9bcbc'})}]])
const modernas=[...palido(1383),...palido(1384)]
// CP 1386. White slab over a body of grey stone.
const losa=finca(1386,F(1386),[[[1566,1569],{tone:'#a59c90',finish:'laja',trim:cal,alto:3.187,cap:[.387,cal],techo:'#cfcfca',frente:huecos({paso:2.6,w:.713,s:.387,h:2.313,c:'#33383b',persiana:null}),lado:huecos({paso:3.4,w:1.613,tipo:'galeria',s:.087,h:2.487,c:'#33383b'})}],
 ['*',{tone:cal,trim:cal,h:3.287,cap:[.487,cal],frente:huecos({paso:3.4,w:2.213,tipo:'galeria',s:.087,h:2.487,c:'#33383b'})}]])
// CP 1387. White modern volumes with dark band windows over a glazed base.
const oscuro=finca(1387,F(1387),[[v=>v.n>1,{tone:cal,trim:cal,alto:3.187,cap:[.413,cal],techo:'#8e9498',frente:e=>({ground:e.L>3?[[.5,round(e.L*.66),'galeria',.05,2.587,'#4a4e50']]:[],rows:[e.L>3?[[.62,round(Math.min(3.2,e.L*.45)),'media',1.013,2.187,'#33383b']]:[]]}),lado:huecos({paso:4,w:1.813,tipo:'galeria',s:.087,h:2.487,c:'#33383b'})}],
 ['*',{tone:cal,h:3.187,cap:[.313,cal],frente:huecos({paso:3.4,w:2.213,tipo:'galeria',s:.087,h:2.487,c:'#33383b'})}]])
function round(v){return +v.toFixed(3)}
// CP 1398. Red brick tower block: open loggias in bands and columns of
// small projecting windows; brick shops below are closed arcades.
const rojo='#c98867'
const rojizo=finca(1398,F(1398),[
 [[1631],{tone:rojo,finish:'ladrillo',trim:'#c98f6e',h:3.413,cap:[.487,rojo],techo:'#b0785a',frente:huecos({paso:4,w:2.613,tipo:'galeria',s:.087,h:2.587,c:'#6b4a3a'})}],
 ['*',{tone:rojo,finish:'ladrillo',trim:'#c98f6e',alto:2.963,cap:[1.013,rojo],techo:'#b0785a',
   frente:e=>e.L>12?tramos([1,huecos({paso:2.6,w:.987,tipo:'media',c:'#e9ddcf'})],[1.2,terrazas({d:1.313,rail:'#8d4a35',guard:1.013,wall:.813,paso:3.8,cierre:'#6b4a3a'})],[1,huecos({paso:2.6,w:.987,c:'#e9ddcf'})],[1.2,terrazas({d:1.313,rail:'#8d4a35',wall:.813,paso:3.8,cierre:'#6b4a3a'})],[1,huecos({paso:2.6,w:.987,c:'#e9ddcf'})])(e):e.L>4?terrazas({d:1.313,rail:'#8d4a35',wall:.813,paso:3.8,cierre:'#6b4a3a'})(e):huecos({paso:2.4,w:.913,c:'#e9ddcf'})(e),
   tras:huecos({paso:2.7,w:1.087,c:'#e9ddcf'})}]
])
// CP 1399. Four-storey brick blocks behind green steel terraces.
const verde='#3f6656'
const verdeado=finca(1399,F(1399),[[[1641],{tone:'#efe6d6',h:2.787,cap:[.187,'#efe6d6'],frente:liso}],
 ['*',{tone:'#cf9270',finish:'ladrillo',trim:'#efe6d6',alto:2.963,cap:[.587,'#efe6d6'],techo:'#c9a58a',frente:con(terrazas({d:1.713,kind:'barras',rail:verde,paso:4.6,margen:.187,tabique:.087,cierre:cal,desde:0}),e=>({ledges:Array.from({length:e.n-1},(_,k)=>[.5,round(e.L-.013),round((k+1)*e.step-.113),.187,.187,verde])})),lado:huecos({paso:4.4,w:1.013}),tras:con(terrazas({d:1.713,kind:'barras',rail:verde,paso:4.6,margen:.187,tabique:.087,cierre:cal}),e=>({ledges:Array.from({length:e.n-1},(_,k)=>[.5,round(e.L-.013),round((k+1)*e.step-.113),.187,.187,verde])}))}]])
// CP 1400 and 1401. Sand-coloured slabs of nine to eleven floors; terraces
// with white railings, many of them glazed, alternate with plain bays.
const sirera='#d9bf97',blancoR='#f7f5ee'
const alterna=(cristal,tone)=>e=>{
 if(e.L<4.6)return huecos({paso:2.6,w:1.187})(e)
 const T=terrazas({d:1.413,kind:'barras',rail:blancoR,paso:4,margen:.187,cristal,soffit:.313}),V=huecos({paso:2.9,w:1.213})
 if(e.L<13)return con(T,cantos('#efe5cf',.287,.113))(e)
 const n=Math.max(3,Math.round(e.L/8)|1)
 return tramos(...Array.from({length:n},(_,j)=>[j%2?1.15:1,j%2?V:T]))(e)
}
const losas=[...finca(1400,F(1400),[['*',{tone:sirera,trim:'#efe5cf',alto:2.963,cap:[.913,'#efe5cf'],techo:'#c89a78',frente:alterna(.12),lado:alterna(.12),tras:alterna(.2)}]]),
 ...finca(1401,F(1401),[['*',{tone:'#d6c4a2',trim:'#efe8d8',alto:2.963,cap:[.913,'#efe8d8'],techo:'#c4a184',frente:alterna(.45),lado:alterna(.45),tras:alterna(.45)}]])]
// CP 1408. Orange render, white railings and glazed corner terraces.
const naranja='#e0a368'
const jaume=finca(1408,F(1408),[
 [v=>v.n===1,{tone:naranja,h:2.813,cap:[.187,blancoR],frente:liso}],
 ['*',{tone:naranja,trim:blancoR,alto:2.963,propias:true,cap:[.813,blancoR],techo:'#c98566',frente:e=>e.L>4?con(terrazas({d:1.187,kind:'barras',rail:blancoR,paso:3.8,margen:.147,cristal:.4,soffit:.313}),cantos(blancoR,.287,.113))(e):huecos({paso:2.5,w:1.087})(e),
   lado:e=>e.L>6?con(terrazas({d:1.187,kind:'barras',rail:blancoR,paso:3.8,margen:.147,cristal:.4,soffit:.313}),cantos(blancoR,.287,.113))(e):huecos({paso:2.6,w:1.087})(e),tras:huecos({paso:2.9,w:1.187})}]
])
// CP 1409. Nineteen-storey slab: olive tiles on the blind strips and ends,
// a grid of white kitchens to the north and glazed terraces to the south.
const oliva='#6e7a56'
// North side, between the two blind cores: white galleries and strips of
// paired windows, as in the photograph.
const galeriaT=e=>terrazas({d:1.213,kind:'barras',rail:'#dfe2df',paso:3.4,margen:.05,cristal:.1,inside:'#e3e1d8',lining:'#e3e1d8',cierre:'#8b9194',soffit:.287})(e)
const ventanasT=huecos({paso:2.1,w:.913,c:blancoR})
const torre=finca(1409,F(1409),[
 [[1764],{tone:oliva,finish:'cuadro',trim:'#e8e6dd',alto:2.913,cap:[1.013,oliva],techo:'#b9705a',
   caras:{...Object.fromEntries([1,2,3,4].map(i=>[i,e=>e.L<16?tramos([1,liso],[.55,con(huecos({paso:2.4,w:.913,c:blancoR}),{})],[1,liso])(e)
     :tramos(...Array.from({length:7},(_,j)=>[j%2?1:.32,j%2?con(terrazas({d:1.213,kind:'barras',rail:'#dfe2df',paso:3.4,margen:.05,cristal:.55,inside:'#e3e1d8',lining:'#e3e1d8',cierre:'#8b9194',soffit:.287}),{}):liso]))(e)])),0:tramos([1.2,ventanasT],[1,galeriaT]),7:tramos([1,galeriaT],[1.1,ventanasT],[1,galeriaT]),5:tramos([1,galeriaT],[1.2,ventanasT])},frente:liso}],
 [[1762,1763],{tone:oliva,finish:'cuadro',trim:'#e8e6dd',alto:2.913,cap:[1.813,oliva],techo:'#b9705a',frente:liso}],
 // Rows of covered parking places, open on their long sides.
 ['*',{tone:'#d9d6cb',h:2.413,techo:'#c9c5b6',frente:e=>e.L>12?{ground:[],loggias:[{t:.5,w:round(e.L-.213),d:2.213,from:0,to:0,wall:.05,guard:0,inside:'#a8a598',lining:'#c9c5b6',soffit:.187,slots:[],posts:Array.from({length:Math.max(1,Math.round(e.L/5)-1)},(_,j,n=Math.max(1,Math.round(e.L/5)-1))=>[round((j+1)/(n+1)),.113])}]}:liso(e),tras:e=>e.L>12?{ground:[],loggias:[{t:.5,w:round(e.L-.213),d:2.213,from:0,to:0,wall:.05,guard:0,inside:'#a8a598',lining:'#c9c5b6',soffit:.187,slots:[],posts:Array.from({length:Math.max(1,Math.round(e.L/5)-1)},(_,j,n=Math.max(1,Math.round(e.L/5)-1))=>[round((j+1)/(n+1)),.113])}]}:liso(e)}]
])
// CP 1410. Four white blocks with black steel terraces and yellow awnings.
const amarillo=con(terrazas({d:2.213,kind:'barras',rail:negro,paso:4.4,margen:.113,tabique:.087,desde:0,cierre:cal,toldos:['#e8bd4e',.4]}),e=>({ledges:Array.from({length:e.n-1},(_,k)=>[.5,round(e.L+.1),round((k+1)*e.step-.147),.213,.187,cal])}))
const bau10=finca(1410,F(1410),[['*',{tone:'#f3f0e8',trim:cal,alto:3.013,cap:[.613,cal],techo:'#bb7560',frente:e=>e.L>9?amarillo(e):huecos({paso:3.1,w:1.187})(e),lado:e=>e.L>13?amarillo(e):huecos({paso:3.1,w:1.187})(e),tras:huecos({paso:3.1,w:1.187})}]])
// CP 1411. White slabs over grey stone, stepping back towards the roof.
const escalonada=finca(1411,F(1411),[[[1783],{tone:cal,h:2.913,cap:[.287,cal],techo:'#7f9a5c',frente:liso}],[v=>v.area<10,{tone:'#ddd5c8',finish:'laja',trim:cal,alto:3.087,cap:[.313,cal],frente:liso}],
 ['*',{tone:'#ddd5c8',finish:'laja',trim:cal,alto:3.087,cap:[.413,cal],techo:'#d3cfc5',frente:e=>e.L>4?con(terrazas({d:1.813,kind:'mate',rail:'#c9d5d4',paso:4.4,margen:.113,cierre:'#5a5f60'}),cantos(cal,.387,.313))(e):huecos({paso:2.4,w:.913,c:'#5a5f60'})(e),lado:huecos({paso:3,w:.987,c:'#5a5f60'}),tras:huecos({paso:3.2,w:1.013,c:'#5a5f60'})}]])
// CP 1412. White Ibizan rows: arched porches, bare parapets, round chimneys.
const ibiza={tone:cal,trim:cal,alto:2.863,cap:[.313,cal],techo:'#e9e4d8'}
const pueblo=e=>e.L<2.2?liso(e):{ground:[[.5,Math.min(1.413,e.L-.7),'arco',.05,2.313,'#8b6a4c']],rows:Array.from({length:e.n-1},()=>e.L>4?[[.27,1.013,'mallorquina',.913,2.187,'#8b6a4c'],[.73,1.013,'mallorquina',.913,2.187,'#8b6a4c']]:[[.5,1.013,'mallorquina',.913,2.187,'#8b6a4c']]).map((r,j)=>j+1<e.k?[]:r),...(e.k?{ground:[]}:{})}
const porche=e=>e.L<3?liso(e):{ground:[],loggias:[{t:.5,w:round(e.L-.413),d:1.413,from:0,to:0,wall:.05,guard:0,inside:cal,lining:cal,soffit:.387,arc:[.613,cal],slots:[],posts:e.L>5?[[.5,.313]]:[]}]}
const sirer=finca(1412,F(1412),[
 [v=>v.n===1&&v.area>16&&v.area<40&&v.view.includes('f'),{...ibiza,frente:porche,lado:pueblo,tras:pueblo}],
 [v=>v.n===1,{...ibiza,frente:pueblo}],
 ['*',v=>({...ibiza,frente:con(pueblo,e=>e.L>4&&e.i===v.p.length-1?{flues:[[.5,2.4,.613,1.413,cal]]}:{}),tras:pueblo,lado:pueblo})]
])
export const franja5=[...bartola,...cremas,...comin,...cubos,...azalea,...colombia,...blanca5,...porton22,...gemelas,...modernas,...losa,...oscuro,...rojizo,...verdeado,...losas,...jaume,...torre,...bau10,...escalonada,...sirer]
