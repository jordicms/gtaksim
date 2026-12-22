import {finca,conLocal,huecos,terrazas,balcones,tramos,con,cantos,liso} from './piezas.js'

// Franja Z −7: València, Puig, Albufera, Joan Fuster, Vilaroig, Korinto,
// Josep Pascual Tirado y Bisbe Serra. Fotografías de fachada de Catastro
// (F + finca) y ortofoto.
const cal='#f8f6f0',negro='#34383a',teja='#e3b795',pardo='#7a4a30'
const F=cp=>'F'+cp,round=v=>+v.toFixed(3)
const cristales={w:1.813,tipo:'galeria',s:.087,h:2.487,c:negro,persiana:null}
// A low volume beside a house, in its same colour.
const anejo=(tone,h=2.813,extra={})=>({tone,trim:cal,h,cap:[.187,tone],techo:'#d3cabb',frente:e=>e.L>2.6?huecos({paso:3,w:1.013})(e):liso(e),...extra})

// CP 1495 to 1508. A dozen white houses in pairs: brown louvres, a strip of
// rubble beside the door and small tiled canopies over the openings.
const lamas={tipo:'mallorquina',c:pardo,bajada:0}
const aleros=e=>e.L>3.4?{ledges:[[.5,round(Math.min(e.L-.4,3.013)),2.613,.113,.587,'#b9785a']]}:{}
const piedra=e=>e.L>4.4&&!e.k?{patches:[[.12,round(e.L*.2),0,round(e.alto-.5),'#b59a78','mamposteria']]}:{}
const pinar=v=>v.n===1?{tone:cal,trim:cal,h:2.587,teja:{eave:.287,min:4,tint:'#cfa27e'},frente:huecos({...lamas,paso:2.6,w:.813})}
 :{tone:cal,trim:cal,alto:2.863,teja:{gable:true,eave:.387,rise:1.187,lleno:.6,tint:'#cfa27e'},dado:['#b59a78',.413,'mamposteria'],
   frente:con(con(huecos({...lamas,paso:3,w:1.213,puerta:[.38,1.013,'portal',pardo]}),aleros),piedra),lado:huecos({...lamas,paso:3.3,w:1.013}),tras:con(huecos({...lamas,paso:3.1,w:1.213}),aleros)}
const parejas=[1495,1496,1497,1498,1501,1502,1503,1504,1505,1506,1507,1508].flatMap(cp=>finca(cp,F(cp),[['*',pinar]]))
// CP 1494. Two yellow blocks; terraces with red-brown rails at the corners
// and slate-grey gables on the attic.
const amarillo='#e6c265',granate='#8d4a3c'
const oviedo=finca(1494,F(1494),[['*',{tone:amarillo,trim:'#f3ead2',alto:2.963,cap:[.687,'#8d9092'],techo:'#a8584a',
 frente:e=>e.L>14?tramos([.42,terrazas({d:1.387,kind:'barras',rail:granate,paso:3.6,cierre:cal})],[1,con(huecos({paso:2.7,w:1.187}),s=>({patches:Array.from({length:Math.max(1,Math.round(s.L/5.4))},(_,j,n=Math.max(1,Math.round(s.L/5.4)))=>[round((j+.5)/n),1.713,round((s.n-1)*s.step+.213),2.587,'#8d9092'])}))],[.42,terrazas({d:1.387,kind:'barras',rail:granate,paso:3.6,cierre:cal})])(e)
  :e.L>4?terrazas({d:1.387,kind:'barras',rail:granate,paso:3.6,cierre:cal,cristal:.12})(e):huecos({paso:2.5,w:1.013})(e)}]])
// CP 1499. Long pink house under a low hip roof.
const rosada=finca(1499,F(1499),[[v=>v.area>80,{tone:'#e6ab9b',trim:'#c9685a',h:3.213,teja:{eave:.587,rise:1.413,lleno:.6,tint:'#e0b093'},frente:huecos({paso:3.2,w:1.213,tipo:'reja',c:cal,metal:'#4a3a34',puerta:[.5,1.187,'portal',pardo]})}],
 ['*',{tone:'#a8a49a',h:2.513,cap:[.113,'#8f8a80'],frente:liso}]])
// CP 1500. Red brick in five steps that climb from north to south.
const ladrillo='#bd6a54'
const escalera=finca(1500,F(1500),[['*',{tone:ladrillo,finish:'ladrillo',trim:cal,alto:2.913,cap:[.513,ladrillo],techo:'#c39a80',frente:e=>e.L>12?tramos(...Array.from({length:Math.round(e.L/5.4)},()=>[1,s=>balcones({paso:5.4,w:3.213,d:.913,rail:cal,ancho:1.813,c:cal,resto:huecos({paso:2.7,w:1.013,c:cal})})(s)]))(e):huecos({paso:3.6,w:.813,s:1.113,h:2.013,c:cal,persiana:null})(e)}]])
// CP 1511. Beige blocks of nine floors: stepped terraces between plain
// strips; tiled arcades with shops below, on Bisbe Serra.
const beige='#e3cba4'
const escalonada=con(terrazas({d:1.513,kind:'barras',rail:'#f3ead8',guard:.987,wall:.413,paso:3.9,margen:.187,cristal:.14,soffit:.313,cierre:cal}),cantos('#f0e4cb',.313,.087))
const arcada={tone:'#ecd9ae',trim:cal,h:3.613,techo:'#cf9a78',teja:{eave:.813,tint:'#d9ab8a'},frente:e=>e.L>5?{ground:[],loggias:[{t:.5,w:round(e.L-.313),d:2.013,from:0,to:0,wall:.05,guard:0,inside:'#ecd9ae',lining:'#ecd9ae',soffit:.413,slots:Array.from({length:Math.max(1,Math.round(e.L/4.6))},(_,j,n=Math.max(1,Math.round(e.L/4.6)))=>[round((j+.5)/n),2.213,.07,2.487,'galeria',negro]),posts:Array.from({length:Math.max(1,Math.round(e.L/4.6))-1},(_,j,n=Math.max(1,Math.round(e.L/4.6)))=>[round((j+1)/n),.287])}]}:liso(e)}
const bisbe=[
 ...finca(1511,F(1511),[[[2284,2286],null],
  [v=>v.n>8,{tone:beige,trim:'#f0e4cb',alto:2.963,cap:[.813,'#f0e4cb'],techo:'#c08a6e',frente:e=>e.L>3.4?escalonada(e):huecos({paso:2.4,w:.913})(e),lado:e=>e.L>12?tramos([1,escalonada],[.7,huecos({paso:2.7,w:1.187})],[1,escalonada])(e):huecos({paso:2.7,w:1.087})(e)}],
  [[2283],{tone:beige,trim:'#f0e4cb',alto:3.013,teja:{eave:.487,rise:1.213,lleno:.6,tint:'#d9ab8a'},frente:huecos({paso:3,w:1.213})}],
  ['*',anejo('#ecd9ae',3.013)]]),
 ...conLocal(1511,2284,F(1511),arcada,[0,1]),
 ...conLocal(1511,2286,F(1511),arcada,[8])
]
// CP 1512. The school residence: cream render, deep tiled eaves, pairs of
// grey windows and a glazed stair on the corner.
const crema='#ecd6a4'
const residencia=finca(1512,F(1512),[
 [v=>v.n>2,{tone:crema,trim:'#f3e6c4',alto:3.187,techo:'#cf9a78',teja:{eave:.713,tint:'#dcaa88'},frente:e=>e.L>18?tramos([1,huecos({paso:2.9,w:1.413,c:'#8f9698',persiana:null})],[.16,con(liso,s=>({patches:[[.5,round(s.L*.5),.313,round(s.alto-1.013),'#b9c4c6','vidrio']]}))],[1,huecos({paso:2.9,w:1.413,c:'#8f9698',persiana:null})])(e):huecos({paso:2.9,w:1.413,c:'#8f9698',persiana:null})(e),tras:huecos({paso:2.9,w:1.213,c:'#8f9698',persiana:null})}],
 ['*',{tone:crema,trim:'#f3e6c4',h:3.613,cap:[.413,'#f3e6c4'],techo:'#cfa58a',frente:huecos({paso:3.4,w:1.813,s:.987,h:2.487,c:'#8f9698',persiana:null})}]
])
// CP 1635. White Ibizan rows: bare parapets, black balconies, brown louvres
// under tiled canopies and a round turret at the entrance.
const ibicenca=e=>e.L<2?liso(e):con(con(huecos({...lamas,paso:3.2,w:1.013,s:.813,h:2.187,puerta:[.5,1.013,'arco',pardo]}),s=>s.L>4&&s.n>1&&!s.k?{rails:[[.5,round(Math.min(2.413,s.L-1)),.713,'barras',negro,1,1]],shades:[]}:{}),s=>s.L>3.4&&s.n>1?{ledges:[[.5,round(Math.min(2.613,s.L-.6)),round(s.alto-.687),.113,.513,'#b9785a']]}:{})(e)
const casitas=finca(1635,F(1635),[[v=>v.n===1,{tone:cal,trim:cal,h:2.713,cap:[.187,cal],techo:'#e9e4d8',frente:e=>e.L>2.4?{ground:[[.5,round(Math.min(1.413,e.L-.9)),'arco',.05,2.187,pardo]]}:liso(e)}],
 ['*',{tone:cal,trim:cal,alto:2.863,cap:[.487,cal],techo:'#cfa58e',frente:ibicenca}]])
// CP 1636. Old beige two-storey house with a small balcony.
const vieja=finca(1636,F(1636),[[v=>v.n===1,anejo('#dccfb6',2.713)],['*',{tone:'#e0d2ba',trim:'#efe6d3',alto:3.187,teja:{eave:.313,rise:1.013,lleno:.6,tint:teja},frente:e=>e.L>5?balcones({paso:3.6,cada:2,w:1.813,d:.587,rail:negro,ancho:1.013,resto:huecos({paso:3.2,w:.987,tipo:'persiana'})})(e):huecos({paso:2.8,w:.913,tipo:'persiana'})(e)}]])
// CP 1638. Grey-brown brick crescent of nine floors, glazed terraces with
// red rails and white slab edges.
const pardusco='#b7a18e',rojo='#a8544a'
const media1638=con(terrazas({d:1.387,kind:'barras',rail:rojo,wall:.487,paso:3.9,margen:.147,cristal:.45,soffit:.313,cierre:cal}),cantos('#efe9dd',.287,.113))
const creciente=[
 ...finca(1638,F(1638),[[[3312],null],['*',{tone:pardusco,finish:'ladrillo',trim:'#efe9dd',alto:2.963,cap:[.787,'#efe9dd'],techo:'#c39a80',frente:e=>e.L>18?tramos(...Array.from({length:Math.round(e.L/7)|1},(_,j)=>[j%2?.6:1,j%2?huecos({paso:2.6,w:1.087}):media1638]))(e):e.L>4?media1638(e):huecos({paso:2.4,w:.987})(e)}]]),
 ...conLocal(1638,3312,F(1638),{tone:pardusco,trim:'#efe9dd',frente:huecos({paso:4,w:2.213,tipo:'galeria',s:.087,h:2.587,c:negro})},[1])
]
// CP 1413 to 1415. Vilaroig: pale green, yellow and white houses.
const vilaroig=[
 ...finca(1413,F(1413),[[v=>v.n>1,{tone:'#dfe1b4',trim:'#eef0d4',alto:3.013,teja:{gable:true,eave:.313,rise:1.413,lleno:.5,tint:teja},frente:huecos({paso:3.2,w:1.213,puerta:[.5,1.013,'portal',cal]}),lado:huecos({paso:3,w:.987})}],['*',anejo('#dfe1b4')]]),
 ...finca(1414,F(1414),[[v=>v.area>40,{tone:'#efc968',trim:cal,h:3.087,teja:{eave:.487,rise:1.313,lleno:.6,tint:teja},frente:huecos({paso:3,w:1.213,tipo:'reja',metal:'#3b3f41',puerta:[.5,1.013,'portal',pardo]})}],['*',anejo('#efc968',2.713)]]),
 ...finca(1415,F(1415),[[v=>v.area>40,{tone:cal,trim:cal,h:3.013,teja:{eave:.487,rise:1.413,lleno:.6,tint:teja},frente:e=>e.L>7?con(huecos({paso:3.4,w:1.413}),{shades:[]})(e):e.L>4?terrazas({d:1.813,desde:0,hasta:0,guard:0,paso:3.4,tabique:.313,resto:huecos({})})(e):huecos({paso:3,w:1.213})(e)}],['*',anejo(cal,2.613)]])
]
// CP 1417. Ochre house of the former hostel: flat roof, white shutters.
const ocre='#dca850'
const hostal=finca(1417,F(1417),[['*',v=>({tone:ocre,trim:'#ecc987',alto:v.n>1?2.963:3.013,cap:[.413,ocre],techo:'#b9bdbf',frente:huecos({paso:3,w:1.313,c:cal,puerta:[.5,1.187,'arco',pardo]}),lado:huecos({paso:3.2,w:1.187,c:cal})})]])
// CP 1418. Car wash: red fascias on thin posts; the kiosk keeps its shop.
const boxes={tone:'#e9e7e1',trim:'#c23b33',h:3.413,cap:[.613,'#c23b33'],techo:'#d9dbd9',frente:e=>e.L>5?{ground:[],loggias:[{t:.5,w:round(e.L-.213),d:Math.min(4.813,e.L>12?4.813:3),from:0,to:0,wall:.05,guard:0,inside:'#e9e7e1',lining:'#d9dbd9',soffit:.313,slots:[],posts:Array.from({length:Math.max(1,Math.round(e.L/4))-1},(_,j,n=Math.max(1,Math.round(e.L/4)))=>[round((j+1)/n),.113])}]}:liso(e)}
const lavado=[...finca(1418,F(1418),[[[1944],null],['*',{...boxes,tras:boxes.frente,lado:liso}]]),
 ...conLocal(1418,1944,F(1418),{tone:'#e9e7e1',trim:'#c23b33',frente:e=>({ground:e.L>6?[[.5,2.413,'galeria',.087,2.387,'#c23b33']]:[],patches:[[.5,round(e.L-.013),2.587,.413,'#c23b33']]})},[3])]
// CP 1419 to 1421. A white bungalow with stone pillars, a white and yellow
// one with an irregular stone base, and two concrete garages.
const fuster=[
 ...finca(1419,F(1419),[['*',{tone:cal,trim:cal,h:2.987,teja:{eave:.513,rise:1.113,tint:'#c9beb2'},frente:e=>e.L>6?{ground:[],loggias:[{t:.5,w:round(e.L-.413),d:1.913,from:0,to:0,wall:.05,guard:0,inside:cal,lining:cal,soffit:.313,slots:[[.25,1.213,.913,2.187,'reja',cal],[.7,1.013,.07,2.187,'portal',pardo]],posts:[[.03,.387],[.5,.387],[.97,.387]]}]}:huecos({paso:3,w:1.213,tipo:'reja'})(e)}]]),
 ...finca(1420,F(1420),[[v=>v.area>40,{tone:cal,trim:'#efcb6e',h:3.013,teja:{eave:.487,rise:1.313,lleno:.5,tint:teja},dado:['#b59a78',.987,'mamposteria'],frente:huecos({paso:3.2,w:1.413,tipo:'reja',metal:cal,puerta:[.5,1.087,'portal',pardo]})}],['*',anejo('#c9855f',2.413)]]),
 ...finca(1421,F(1421),[['*',{tone:'#bdb9b0',h:3.213,cap:[.187,'#a9a59c'],techo:'#e4e4df',frente:e=>e.L>7?{ground:[[.3,3.013,'seccional',.05,2.587,'#6f7678'],[.72,3.013,'seccional',.05,2.587,'#6f7678']]}:liso(e),lado:liso,tras:liso}]])
]
// CP 1423. Cream houses in a row, garage porches with a round column.
const cochera=e=>e.L>3?{ground:[],loggias:[{t:.5,w:round(e.L-.313),d:2.413,from:0,to:0,wall:.05,guard:0,inside:'#ecdab4',lining:'#ecdab4',soffit:.313,slots:[],posts:e.L>5?[[.72,.287]]:[]}]}:liso(e)
const carles=finca(1423,F(1423),[[v=>v.n===1&&v.area>12,{tone:'#ecdab4',trim:cal,h:2.813,teja:{eave:.313,rise:.713,tint:teja},frente:cochera,lado:huecos({paso:3.2,w:1.013})}],[v=>v.area<=12,anejo('#ecdab4',2.613)],
 ['*',{tone:'#ecdab4',trim:cal,alto:3.013,teja:{eave:.313,rise:1.213,lleno:.6,tint:teja},frente:huecos({paso:3.3,w:1.313,puerta:[.4,1.013,'portal',pardo]}),lado:huecos({paso:3.3,w:1.187})}]])
// CP 1424, 1425, 1429 and 1431. Old houses of Joan Fuster and Vilaroig.
const antiguas=[
 ...finca(1424,F(1424),[[[2032],{tone:'#efc256',trim:cal,alto:3.013,teja:{eave:.413,rise:1.413,tint:teja},frente:huecos({paso:3,w:1.013,tipo:'reja',metal:'#3b3f41',puerta:[.5,1.187,'arco',pardo]})}],['*',{tone:cal,trim:cal,alto:2.913,cap:[.313,cal],techo:'#e9e6de',frente:huecos({paso:3,w:1.013})}]]),
 ...finca(1425,F(1425),[['*',{tone:'#d3bd98',finish:'ladrillo',trim:'#eadfc8',h:3.087,teja:{eave:.687,rise:1.613,tint:'#c9ac92'},frente:huecos({paso:3.2,w:1.413,c:'#6e5a48',puerta:[.5,1.213,'portal',pardo]})}]]),
 ...finca(1429,F(1429),[['*',{tone:cal,trim:cal,h:2.987,teja:{gable:true,eave:.387,rise:.913,tint:'#e8a57e'},frente:e=>e.L>6?{ground:[],loggias:[{t:.62,w:round(e.L*.7),d:1.813,from:0,to:0,wall:.05,guard:0,inside:cal,lining:cal,soffit:.313,slots:[[.3,1.013,.07,2.187,'portal',pardo],[.7,1.213,.913,2.187,'media',cal]],posts:[[.5,.313]]}]}:huecos({paso:3.2,w:1.013})(e)}]]),
 ...finca(1431,F(1431),[['*',{tone:'#d9a06c',trim:cal,h:2.813,teja:{gable:true,eave:.313,rise:.713,tint:'#b98f78'},frente:huecos({paso:3.6,w:1.013,s:1.013,h:2.013,tipo:'reja',c:'#5a4a40'})}]])
]
// CP 1427, 1432, 1434 to 1437. New white houses with dark joinery.
const nueva=(oscuro,extra={})=>({tone:cal,trim:cal,alto:3.213,cap:[.387,cal],techo:'#d3d5d3',
 frente:e=>e.L<3?liso(e):con(huecos({...cristales,paso:3.8}),s=>s.n>1&&!s.k?{patches:[[.72,round(s.L*.34),round(s.step+.113),round(s.step-.313),oscuro,'lamas']]}:{})(e),lado:huecos({paso:4,w:1.213,s:.187,h:2.413,c:negro,persiana:null}),...extra})
const bajoNuevo={tone:cal,h:2.987,cap:[.213,cal],techo:'#d3d5d3',frente:e=>e.L>4?huecos({...cristales,paso:4})(e):liso(e)}
const modernas=[
 ...finca(1427,F(1427),[[v=>v.n>1,nueva('#5a4c44',{tras:con(huecos({...cristales,paso:3.8}),s=>s.L>5&&!s.k?{rails:[[.5,round(s.L*.5),.913,'mate','#c9d5d4',1,1]]}:{})})],['*',bajoNuevo]]),
 ...finca(1432,F(1432),[[v=>v.n>1,{tone:cal,trim:cal,alto:3.013,teja:{gable:true,eave:.087,rise:2.187,tint:'#8d9092'},frente:con(huecos({paso:3.4,w:1.513,tipo:'persiana',c:'#6b4a38',s:1.013,h:2.013}),s=>({patches:[[.4,round(s.L*.56),0,round(s.alto-.3),'#c3a582','ladrillo']]})),lado:huecos({...cristales,paso:4})}],['*',bajoNuevo]]),
 ...finca(1434,F(1434),[[v=>v.n>1,nueva('#8b9092',{tone:'#f0f1f0',tras:huecos({...cristales,paso:3.4,w:2.413})})],['*',bajoNuevo]]),
 ...finca(1435,F(1435),[[[2069],{tone:cal,trim:cal,alto:3.213,teja:{eave:.313,rise:1.713,lleno:.5,tint:'#6d7072'},frente:huecos({...cristales,paso:3,w:1.613})}],[[2065,2066],{tone:cal,trim:cal,alto:3.013,teja:{gable:true,eave:.187,rise:1.013,tint:'#6d7072'},frente:huecos({...cristales,paso:3,w:1.613})}],['*',bajoNuevo]]),
 ...finca(1436,F(1436),[[v=>v.n>1,{...nueva('#5a4c44'),frente:con(e=>e.L>4?huecos({...cristales,paso:4.4,w:1.413})(e):liso(e),e=>e.L>9?{patches:[[.6,round(e.L*.6),round(e.step+.613),1.913,'#5a4c44','lamas']]}:{})}],[[2075],{...bajoNuevo,frente:e=>e.L>4.5?{ground:[[.5,3.013,'seccional',.05,2.387,'#6e7376']]}:liso(e)}],['*',bajoNuevo]]),
 ...finca(1437,F(1437),[[v=>v.n>1,nueva('#54585a')],['*',bajoNuevo]])
]
// CP 1433. Pool garden of a private club. The aerial view of 2023 shows the
// ground cleared for works; the pavilions follow the cadastral inventory.
const jardinP=finca(1433,'E',[['*',v=>({tone:cal,trim:cal,alto:v.n>1?2.963:2.913,cap:[.287,'#e3ddcc'],techo:'#cfa58e',frente:e=>e.L>5?huecos({paso:3.2,w:1.813,tipo:'galeria',s:.087,h:2.387})(e):huecos({paso:3,w:1.013})(e)})]])
// CP 1588. White villas between palms, a round corner and tiled eaves; the
// long pavilion by the pool has a red floor on its roof.
const palmeral=finca(1588,F(1588),[[[2997],{tone:cal,trim:cal,h:3.013,cap:[.587,cal],techo:'#c9765f',frente:e=>e.L>12?{ground:Array.from({length:Math.round(e.L/3.6)},(_,j,n=Math.round(e.L/3.6))=>[round((j+.5)/n),1.813,j%2?'galeria':'persiana',.087,2.413,cal])}:huecos({paso:3,w:1.013})(e)}],
 ['*',{tone:cal,trim:cal,alto:2.987,teja:{gable:true,eave:.487,rise:1.013,lleno:.5,tint:'#d9b79c'},frente:huecos({paso:2.8,w:1.187,tipo:'mallorquina',c:cal,s:.813,h:2.187,bajada:0,puerta:[.5,1.187,'arco',cal]}),lado:huecos({paso:3,w:1.013,tipo:'mallorquina',c:cal,bajada:0})}]])
// CP 1589. Ochre block of four floors with red slab edges among pines.
const pinos9=finca(1589,F(1589),[[v=>v.n===1,anejo('#dca06a',2.713,{techo:'#b8604a'})],['*',{tone:'#dfa263',trim:'#f0d3a4',alto:2.987,cap:[.587,'#c9684c'],techo:'#e4e4df',frente:e=>e.L>3.6?con(terrazas({d:1.413,kind:'barras',rail:'#c9684c',paso:3.6,wall:.313,cierre:cal}),cantos('#c9684c',.213,.113))(e):huecos({paso:2.4,w:1.013})(e)}]])
// CP 1592. Salmon houses: tiled porches, white balusters, tall chimney.
const salmon=finca(1592,F(1592),[[[3009],{tone:'#efe3d0',h:3.013,teja:{eave:.387,rise:1.013,lleno:.5,tint:teja},frente:huecos({paso:3.6,w:1.013})}],[v=>v.n===1,{tone:'#ecae80',h:2.713,teja:{eave:.313,min:5,tint:teja},frente:e=>e.L>3?{ground:[[.5,round(Math.min(2.413,e.L-1)),'galeria',.087,2.287,cal]]}:liso(e)}],
 ['*',{tone:'#ecae80',trim:cal,alto:2.987,teja:{gable:true,eave:.513,rise:1.413,tint:'#e8a57e'},frente:con(balcones({paso:3.6,w:3.213,d:1.013,kind:'balaustre',rail:cal,ancho:1.613,resto:huecos({paso:3,w:1.213})}),e=>e.L>5&&!e.k?{shades:[[.5,round(e.L-1),1.013,cal,1,1]],flues:[[.12,1.4,1.813,.713,'#ecae80']]}:{}),lado:huecos({paso:3.2,w:1.013})}]])
// CP 1593. White twin houses with arches and balusters; a low tiled one.
const gemela=finca(1593,F(1593),[[[3020],{tone:cal,trim:cal,alto:2.987,teja:{gable:true,eave:.687,rise:1.213,tint:'#b9b0a6'},frente:e=>e.L>9?terrazas({d:1.813,desde:0,kind:'balaustre',rail:cal,paso:4.4,tabique:.313,hueco:['galeria','mallorquina'],cierre:cal})(e):huecos({paso:3,w:1.187})(e),lado:huecos({paso:3.2,w:1.187})}],
 [v=>v.area>60,{tone:cal,trim:cal,h:3.013,teja:{eave:.487,rise:1.313,tint:'#e8a57e'},frente:huecos({paso:3.2,w:1.213,puerta:[.5,1.013,'arco',pardo]})}],['*',anejo(cal,2.613)]])
// CP 1602. House left unfinished: grey blockwork, a tiled hip roof and
// openings without joinery.
const inacabada=finca(1602,F(1602),[[v=>v.area>40,{tone:'#b9b5ac',trim:'#c9c5bb',alto:3.087,teja:{eave:.787,rise:1.713,lleno:.6,tint:'#e0a37c'},frente:con(huecos({paso:3.1,w:1.313,tipo:'media',s:.613,c:'#8f8b83',persiana:null}),e=>e.L>8?{ledges:[[.5,round(e.L-.2),2.987,.147,.813,'#b9785a']]}:{}),lado:huecos({paso:3.3,w:1.187,c:'#8f8b83',persiana:null})}],['*',anejo('#b9b5ac',2.613)]])
export const franja7=[...parejas,...oviedo,...rosada,...escalera,...bisbe,...residencia,...casitas,...vieja,...creciente,...vilaroig,...hostal,...lavado,...fuster,...carles,...antiguas,...modernas,...jardinP,...palmeral,...pinos9,...salmon,...gemela,...inacabada]
