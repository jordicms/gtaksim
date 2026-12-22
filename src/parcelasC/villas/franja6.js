import {finca,conLocal,huecos,terrazas,balcones,tramos,con,cantos,liso} from './piezas.js'

// Franja Z −6: Mas de Sirera, Mas Vell, Bisbe Serra, Jaume I y Barcelona.
// Fotografías de fachada de Catastro (F + finca) y ortofoto.
const cal='#f8f6f0',negro='#34383a',teja='#e3b795',crema='#ecdcb2'
const F=cp=>'F'+cp,round=v=>+v.toFixed(3)
// Horizontal bands of the parapets, storey after storey.
const bandas=(c,h=1.013,d=.047)=>e=>({ledges:Array.from({length:Math.max(0,e.n-Math.max(1,e.k))},(_,j)=>j+Math.max(1,e.k)).map(k=>[.5,round(e.L-.013),round(k*e.step-.287),h,d,c])})

// CP 1377 · Mercadona. The shop front on Barcelona stays as it was. Cream
// walls, a strip of green glass and corrugated grey sheets above them.
const chapaGris=e=>({ground:e.L>6?[[.5,round(e.L*.62),'galeria',1.413,2.413,'#7f8f88']]:[],patches:[[.5,round(e.L-.013),3.587,round(e.alto-3.6),'#b9bcbb','chapaVertical']]})
const mercado=[
 ...finca(1377,F(1377),[[[1527],null],
  [[1526,1529],{tone:crema,trim:'#dfe0dc',h:6.887,cap:[.313,'#c9ccca'],techo:'#d3d6d4',frente:chapaGris}],
  ['*',{tone:crema,trim:'#dfe0dc',h:3.413,cap:[.313,'#c9ccca'],techo:'#c3c6c4',frente:e=>e.L>7?{ground:Array.from({length:Math.round(e.L/5)},(_,j,n=Math.round(e.L/5))=>[round((j+.5)/n),3.013,'lamas',.513,2.587,'#9aa39d'])}:liso(e)}]]),
 ...conLocal(1377,1527,F(1377),{tone:crema,trim:'#dfe0dc',frente:liso},[26])
]
// CP 1422 · Bonterra. White bungalows and yellow service buildings under
// low tiled roofs; reception and restaurant keep their fronts and signs.
const bungalow={tone:cal,trim:cal,h:2.787,teja:{gable:true,eave:.387,rise:.913,tint:'#d9a27f'},frente:e=>e.L>5?{ground:[[.28,1.013,'portal',.05,2.187,'#5d7f8c'],[.7,1.413,'mallorquina',.913,2.187,'#5d7f8c']]}:e.L>3?{ground:[[.5,1.013,'mallorquina',.913,2.187,'#5d7f8c']]}:liso(e)}
const servicios={tone:'#efd58d',trim:cal,h:3.313,teja:{eave:.587,rise:1.413,lleno:.7,tint:'#d9a27f'},frente:huecos({paso:3.4,w:1.213,s:1.213,h:2.313,c:cal,puerta:[.5,1.013,'portal','#8a5a3c',2.187]})}
const bonterra=[
 ...finca(1422,F(1422),[[[1955,1966],null],[[1950],{tone:cal,trim:'#efd58d',h:6.313,teja:{eave:.487,rise:1.313,tint:'#d9a27f'},frente:huecos({paso:3.2,w:1.213,c:'#5d7f8c'})}],
  [[1949],{tone:'#e3e1d8',h:4.213,cap:[.287,'#c9ccca'],techo:'#c9ccca',frente:e=>e.L>12?{ground:[[.3,3.613,'seccional',.05,3.187,'#a9b0ae'],[.7,3.613,'seccional',.05,3.187,'#a9b0ae']]}:liso(e)}],
  [v=>v.area>80,servicios],['*',bungalow]]),
 ...conLocal(1422,1955,F(1422),{tone:cal,trim:cal,frente:huecos({paso:3.6,w:1.313,c:'#5d7f8c'})},[1]),
 ...conLocal(1422,1966,F(1422),{tone:cal,trim:cal,frente:huecos({paso:4,w:2.213,tipo:'galeria',s:.087,h:2.513,c:'#5d7f8c'})},[8])
]
// CP 1471. Dark brick ends; long white terraces to both sides.
const pardo='#a88672'
const sirera=finca(1471,F(1471),[[()=>true,{tone:pardo,finish:'ladrillo',trim:cal,alto:2.963,cap:[.913,cal],techo:'#a57d6a',
 frente:e=>e.L>5?con(terrazas({d:1.413,kind:'barras',rail:cal,paso:4,margen:.113,cristal:.3,soffit:.313,cierre:cal}),bandas(cal,.387,.187))(e):huecos({paso:2.6,w:.987})(e),
 lado:e=>e.L>5&&e.L<11?liso(e):con(terrazas({d:1.413,kind:'barras',rail:cal,paso:4,margen:.113,cristal:.3,soffit:.313,cierre:cal}),bandas(cal,.387,.187))(e),tras:huecos({paso:3,w:1.187})}]])
// CP 1472. The inventory gives one floor; photograph and aerial view show
// seven. White block with slate-blue squares and a blue stair tower.
const azulado='#5f7187'
const azul72=finca(1472,F(1472),[['*',{tone:'#eceae2',trim:cal,n:7,alto:2.987,cap:[.813,'#eceae2'],techo:'#c39a80',
 frente:e=>e.L>7?tramos([1,con(huecos({paso:2.7,w:1.213}),s=>({patches:Array.from({length:3},(_,j)=>j*2+1).map(k=>[.5,round(s.L-.4),round(k*s.step+.86),1.387,azulado])}))],[.34,con(huecos({paso:3,w:.713,tipo:'media',s:1.013,h:2.013}),s=>({patches:[[.5,round(s.L-.013),0,round(s.alto-.02),azulado]]}))],[1,con(huecos({paso:2.7,w:1.213}),s=>({patches:Array.from({length:3},(_,j)=>j*2+1).map(k=>[.5,round(s.L-.4),round(k*s.step+.86),1.387,azulado])}))])(e):con(huecos({paso:2.7,w:1.213}),s=>s.L>2?{patches:Array.from({length:3},(_,j)=>j*2+1).map(k=>[.5,round(s.L-.2),round(k*s.step+.86),1.387,azulado])}:{})(e),
 tras:e=>e.L>7?terrazas({d:1.413,kind:'barras',rail:cal,paso:3.8,cristal:.2})(e):huecos({paso:2.7,w:1.187})(e)}]])
// CP 1473. White tower: blue strips between windows, terraces at the corner.
const torre73=finca(1473,F(1473),[['*',{tone:'#f1f0ea',trim:cal,alto:2.963,cap:[.913,'#f1f0ea'],techo:'#b97861',
 frente:e=>e.L>7.5?con(huecos({paso:2.7,w:1.187}),s=>({patches:Array.from({length:s.n-1},(_,k)=>[.5,round(s.L-.5),round((k+1)*s.step+1.013),.313,'#7f97b5'])}))(e):e.L>4?terrazas({d:1.313,kind:'barras',rail:cal,paso:3.6,cristal:.3})(e):huecos({paso:2.4,w:.913})(e),
 tras:e=>e.L>5?terrazas({d:1.313,kind:'barras',rail:cal,paso:3.6,cristal:.3})(e):huecos({paso:2.6,w:1.013})(e)}]])
// CP 1474 · Finca Los Pinos. White neoclassical house with grey mouldings,
// balustrades and an octagonal lantern; two rows of new flats beside it.
const pinosTono='#eef0f2',moldura='#cfd3da'
const altos=huecos({paso:2.7,w:1.013,tipo:'arco',s:.613,h:2.913,c:'#7a5238',persiana:null})
const pinos=[
 ...finca(1474,F(1474),[[[2112],null],
  [[2111,2115,2117,2118],{tone:cal,trim:cal,alto:3.087,cap:[.587,cal],techo:'#d9d8d2',frente:e=>e.L>4?terrazas({d:1.813,kind:'mate',rail:'#ccd8d8',paso:4.6,desde:0,cierre:'#5a5f60'})(e):liso(e),lado:huecos({paso:3.2,w:1.013}),tras:e=>e.L>4?terrazas({d:1.813,kind:'mate',rail:'#ccd8d8',paso:4.6,desde:0,cierre:'#5a5f60'})(e):liso(e)}],
  [[2116],{tone:pinosTono,trim:moldura,h:4.413,cap:[.313,moldura],techo:'#d8dade',dado:['#b9bcc2',.613,'mamposteria'],frente:e=>({...altos(e),...(e.L>3?{cap:['balaustre',Math.max(2,Math.round(e.L/2.6)),.813,pinosTono]}:{}),ledges:[[.5,round(e.L-.013),3.613,.187,.113,moldura]]}),lado:altos,tras:altos}],
  [[2114],{tone:pinosTono,trim:moldura,h:6.913,cap:[.313,moldura],techo:'#d8dade',frente:e=>({...huecos({paso:2.5,w:.913,tipo:'arco',s:.587,h:2.787,c:'#7a5238',persiana:null})(e),...(e.L>2.5?{cap:['balaustre',Math.max(2,Math.round(e.L/2.4)),.813,pinosTono]}:{})})}],
  ['*',{tone:pinosTono,trim:moldura,alto:3.587,cap:[.313,moldura],techo:'#d8dade',frente:huecos({paso:2.4,w:.813,tipo:'arco',s:.613,h:2.713,c:'#7a5238',persiana:null})}]]),
 ...conLocal(1474,2112,F(1474),{tone:pinosTono,trim:moldura,h:4.413,frente:altos},[3])
]
// CP 1475. Pale pink render and white terraces on every side.
const rosa=finca(1475,F(1475),[['*',{tone:'#e6bfb0',trim:cal,alto:2.963,cap:[.813,cal],techo:'#b8705b',frente:e=>e.L>3?con(terrazas({d:1.513,kind:'barras',rail:cal,paso:4,margen:.113,cristal:.22,cierre:cal}),bandas(cal,.387,.213))(e):huecos({paso:2.5,w:1.013})(e),lado:e=>e.L>12?con(terrazas({d:1.513,kind:'barras',rail:cal,paso:4,margen:.113,cristal:.22,cierre:cal}),bandas(cal,.387,.213))(e):huecos({paso:2.8,w:1.087})(e)}]])
// CP 1476. White modern blocks; black railings and glass at the corners.
const vell=finca(1476,F(1476),[['*',{tone:'#f0f0ec',trim:cal,alto:3.013,cap:[.613,'#e3e4e0'],techo:'#cfd0cb',frente:e=>e.L>3?terrazas({d:1.413,kind:'barras',rail:negro,paso:3.6,margen:.113,cierre:'#6b7072',lining:'#d8d9d4'})(e):liso(e),lado:e=>e.L>5?tramos([1,huecos({paso:2.4,w:.713,s:.313,h:2.313,c:'#6b7072',persiana:null})],[1,terrazas({d:1.413,kind:'barras',rail:negro,paso:3.6,margen:.113,cierre:'#6b7072'})])(e):huecos({paso:2.4,w:.713,s:.313,h:2.313,c:'#6b7072'})(e)}]])
// CP 1488. Two slabs of nineteen floors: pale olive blind ends and a grid of
// grey-white terraces, glazed over the years in no order.
const salvia='#b3bf96'
const cuadricula=e=>e.L<3?liso(e):e.L<14?liso(e):con(terrazas({d:1.213,kind:'barras',rail:'#d9dcd9',paso:3.4,margen:.087,tabique:.113,cristal:.52,inside:'#dcdad0',lining:'#e6e4da',cierre:'#8b9194',soffit:.213}),bandas('#e6e4da',.213,.074))(e)
const zapateria=[6,9]
const olivos=[
 ...finca(1488,F(1488),[[[2193],null],
  [v=>v.n>9,{tone:salvia,trim:'#e6e4da',alto:2.863,cap:[.913,salvia],techo:'#b8705b',frente:cuadricula,lado:cuadricula,tras:e=>e.L>14?con(huecos({paso:2.9,w:1.413,tipo:['media','persiana','galeria'],s:.813,h:2.313}),bandas('#e6e4da',.213,.074))(e):liso(e)}],
  ['*',{tone:'#e3cfae',trim:cal,h:2.913,teja:{eave:.387,rise:.813,tint:teja},frente:huecos({paso:3.2,w:1.013})}]]),
 ...conLocal(1488,2193,F(1488),{tone:'#e9e4d6',trim:cal,frente:huecos({paso:5,w:1.413,s:1.213,h:2.313})},zapateria)
]
// CP 1489. Orange house with a tiled roof behind the terrace of the Mesón.
const meson=[
 ...finca(1489,F(1489),[[[2202],null],[[2201],{tone:'#df8c4c',trim:cal,alto:2.913,cap:[.287,'#df8c4c'],frente:huecos({paso:2.4,w:.813,tipo:'reja',c:cal})}],
  ['*',{tone:'#f0dfae',trim:cal,h:3.013,cap:[.313,cal],techo:'#c9c5b6',dado:[cal,.813],frente:e=>e.L>4?{ground:Array.from({length:Math.round(e.L/3)},(_,j,n=Math.round(e.L/3))=>[round((j+.5)/n),2.587,'celosia',.913,2.513,'#4b4f50'])}:liso(e)}]]),
 ...conLocal(1489,2202,F(1489),{tone:'#df8c4c',trim:cal,frente:e=>({ground:[],upper:e.L>3?[[.3,1.087,'reja',.813,2.187,cal],[.7,1.087,'reja',.813,2.187,cal]]:[]})},[2])
]
// CP 1490. Not houses: metal canopies over a yard of parked cars, with a low
// stone wall on the pavement line.
const lonas=finca(1490,F(1490),[['*',{tone:'#cbc6b8',h:2.687,techo:'#d5d6d2',frente:e=>e.L>5?{ground:[],loggias:[{t:.5,w:round(e.L-.213),d:4.413,from:0,to:0,wall:e.frente?.987:.05,guard:0,inside:'#cbc6b8',lining:'#cbc6b8',soffit:.147,slots:[],posts:Array.from({length:Math.max(1,Math.round(e.L/4.6)-1)},(_,j,n=Math.max(1,Math.round(e.L/4.6)-1))=>[round((j+1)/(n+1)),.087])}],patches:e.frente?[[.5,round(e.L-.013),0,.987,'#cbb48f','mamposteria']]:[]}:liso(e)}]])
// CP 1491. Brown brick, cream slab bands and a pale pilaster.
const tostado='#c69a76'
const granito=finca(1491,F(1491),[['*',{tone:tostado,finish:'ladrillo',trim:'#efe3cb',alto:2.987,cap:[.687,'#efe3cb'],techo:'#c39a80',frente:e=>e.L>9?tramos([1,con(terrazas({d:1.387,wall:.813,rail:'#6b5548',paso:4,cierre:cal}),bandas('#efe3cb',.213,.147))],[.16,con(liso,s=>({patches:[[.5,round(s.L-.1),0,round(s.alto-.1),'#efe3cb']]}))],[1,con(terrazas({d:1.387,wall:.813,rail:'#6b5548',paso:4,cierre:cal}),bandas('#efe3cb',.213,.147))])(e):e.L>3?con(terrazas({d:1.387,wall:.813,rail:'#6b5548',paso:4,cierre:cal}),bandas('#efe3cb',.213,.147))(e):huecos({paso:3,w:1.187})(e),lado:con(huecos({paso:3,w:1.187}),bandas('#efe3cb',.213,.087)),tras:con(huecos({paso:3,w:1.187}),bandas('#efe3cb',.213,.087))}]])
// CP 1492. White block, black railings and a red-brown band at the eaves.
const alero=finca(1492,F(1492),[['*',{tone:'#f5f3ec',trim:cal,alto:2.987,cap:[.787,'#a8574a'],techo:'#b8705b',frente:e=>e.L>3?terrazas({d:1.413,kind:'barras',rail:negro,paso:3.8,margen:.147,cierre:cal,toldos:['#a8574a',.12]})(e):e.L>1.6?huecos({paso:2.4,w:.913})(e):liso(e),lado:huecos({paso:3,w:1.187}),tras:e=>e.L>12?terrazas({d:1.413,kind:'barras',rail:negro,paso:3.8,margen:.147,cierre:cal})(e):huecos({paso:3,w:1.187})(e)}]])
// CP 1493. Pale parapets and dark recesses in continuous bands.
const listado=con(terrazas({d:1.387,wall:1.013,guard:1.187,rail:'#4b4f50',kind:'barras',paso:3.6,margen:.05,tabique:.187,inside:'#5b5e5f',lining:'#5b5e5f',cierre:'#3f4344',soffit:.213}),bandas('#e6d6c4',1.187,.047))
const franjas=finca(1493,F(1493),[[v=>v.n===1,{tone:'#e6d6c4',h:2.613,cap:[.187,'#5b5e5f'],frente:liso}],
 ['*',{tone:'#5f6162',trim:'#e6d6c4',alto:2.963,cap:[.613,'#e6d6c4'],techo:'#c39a80',frente:e=>e.L>3?listado(e):con(huecos({paso:2.4,w:1.013,c:'#3f4344'}),bandas('#e6d6c4',1.187,.047))(e),lado:con(huecos({paso:2.8,w:1.313,s:1.013,h:2.313,c:'#3f4344',bajada:.2}),bandas('#e6d6c4',1.187,.047)),tras:con(huecos({paso:2.8,w:1.313,s:1.013,h:2.313,c:'#3f4344',bajada:.2}),bandas('#e6d6c4',1.187,.047))}]])
export const franja6=[...mercado,...bonterra,...sirera,...azul72,...torre73,...pinos,...rosa,...vell,...olivos,...meson,...lonas,...granito,...alero,...franjas]
