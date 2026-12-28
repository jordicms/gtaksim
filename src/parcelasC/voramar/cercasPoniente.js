import {cerca,hoja,paso,porton} from './cercas.js'

// La Sardana, 12: el portón que da a la oficina iplg queda abierto al público.
const oficina=r=>r.id!=='vo-1567-1e-4'?r:{...r,entries:r.entries.map((e,i)=>i===1?{u:e.u,w:e.w}:e)}

// Cierres de las calles entre Manuel Sanchis Guarner, Vistabella, Dinamarca,
// Suècia y la avenida. F… = fotografía catastral; E = tipo corriente.
const blanco='#f8f6f0',canto='#e9e6dd',hierro='#33383a',crema='#efe2c6',nogal='#6b4a36',tubo='#9aa4aa',bloque='#e6d5b0',ladrillo='#a8573c',lama='#f3f1ea',verdes='#3f7a4d'
const dos=(c=blanco)=>[0,.42,1.95,c,canto]
const verde=(h=1.8,low=.45,c='#e3dccb')=>({wall:[low,.28,c],noRim:true,seto:[h,.85,.05,low-.08]})
const muro=(h=1.7,c=blanco)=>({wall:[h,.24,c,'viejo',canto]})
const blancas=(h=.85)=>({top:[h,'lamasBlancas',lama,1.8],noRim:true})
const barrotes=(h=1,c=hierro)=>({top:[h,'barras',c,1.75],noRim:true})

// Hileras de casas: murete encalado, barandilla gris de tubo, setos altos y
// una puerta o un portón por casa.
const casa=[hoja(0,1.1,1.5,tubo),porton(0,2.9,1.6,tubo,'barras'),hoja(0,1.1,1.5,tubo),porton(0,2.9,1.6,'#e8e6df','lamasBlancas')]
const comunidad=(cp,n,o={})=>cerca(cp,n,'F'+cp,{wall:[.55,.24,blanco,'viejo',canto],...barrotes(.85,tubo),seto:[1.85,.7,.35,.5,'#4d7043'],pilar:[0,.34,1.65,blanco,canto],casas:[8.7,casa],...o})
// En Ràdio Castelló el seto ha crecido por encima de la barandilla y la tapa.
const crecido={seto:[2,.7,-.06,.5,'#4d7043']}
const hileras=[
 ...comunidad(1554,0),...comunidad(1555,0),...comunidad(1556,0),...comunidad(1557,0,crecido),...comunidad(1558,0),...comunidad(1558,1),
 ...comunidad(1559,0,crecido),...comunidad(1560,0,crecido),...comunidad(1561,0),...comunidad(1562,0)
]
// Manuel Sanchis Guarner y Vistabella.
const guarner=[
 // Bloque claro con el seto por encima.
 ...cerca(1545,0,'F1545',{wall:[1.05,.26,bloque,'sillar',canto],noRim:true,seto:[1.85,.8,.3,.95],pilar:[0,.45,2,bloque,canto],huecos:[porton(12,3.6,1.9,'#5b6b78','chapaVertical'),hoja(17,1.1,1.85,'#5b6b78','lisa'),porton(90,3.6,1.9,'#5b6b78','chapaVertical')]}),
 ...cerca(1545,1,'F1545',{wall:[1.05,.26,bloque,'sillar',canto],noRim:true,seto:[1.85,.8,.3,.95],pilar:[0,.45,2,bloque,canto],casas:[17,[porton(0,3.4,1.9,'#5b6b78','chapaVertical'),hoja(0,1.1,1.85,'#5b6b78','lisa')]]}),
 ...cerca(1546,0,'F1546',{...muro(1.5),pilar:dos(),huecos:[porton(4,3.4,1.85,'#7d848a','chapaVertical'),hoja(8.4,1.1,1.8,'#7d848a','lisa')]}),
 ...cerca(1547,0,'F1547',{wall:[1.05,.26,'#eee6d4','sillar',canto],top:[.85,'lamas','#3c322c',1.8],noRim:true,pilar:[6,.5,1.95,'#eee6d4',canto],casas:[11,[hoja(0,1.1,1.85,'#4a3a30'),porton(0,3.2,1.85,'#4a3a30','chapaVertical')]]}),
 ...cerca(1548,0,'F1548',{wall:[1.75,.26,'#efe9db','viejo',canto],seto:[2.05,.5,.24,.4],pilar:dos(),huecos:[porton(20.4,3.4,1.95,'#7d848a','chapaVertical'),hoja(50,1.2,2,'#7d848a','lisa')]}),
 ...[...Array(8).keys()].flatMap(i=>cerca(1607,0,'F1607',{id:'abcdefgh'[i],desde:i*14.8,hasta:i===7?undefined:(i+1)*14.8,wall:[1,.26,'#dcc48e','sillar',canto],...blancas(.9),pilar:[5,.42,1.95,ladrillo,canto],pierFinish:'ladrillo',casas:[7.6,[hoja(0,1.1,1.85,'#2e2b29'),porton(0,3,1.85,'#2e2b29','chapaVertical')]]})),
 ...cerca(1608,0,'E',{wall:[.95,.24,blanco,'viejo'],top:[.85,'lamas','#8b9298',1.8],noRim:true,pilar:dos(),huecos:[porton(7,3.8,1.85,'#4a4e52','chapaVertical'),hoja(16,1.1,1.8,'#4a4e52','lisa')]}),
 ...cerca(1609,0,'F1609',{...muro(1.45,'#f0cf7a'),pilar:dos('#f0cf7a'),huecos:[porton(4,3.2,1.8,hierro,'barras'),hoja(9.4,1.1,1.75)]}),
 ...cerca(1615,0,'F1615',{wall:[.85,.26,'#dcbf92','viejo','#dcbf92'],...blancas(1),pilar:dos('#dcbf92'),huecos:[porton(10,3.4,1.85,lama,'lamasBlancas'),hoja(43,1.1,1.8,lama,'lamasBlancas')]})
]
// Pistas de Vistabella: malla verde.
const pistas=[
 ...cerca(1550,1,'F1550',{wall:[.35,.22,'#cfc8b8'],top:[2.2,'tenis','#4f7a5a',2.4],noRim:true,huecos:[hoja(5,1.2,2,'#4f7a5a')]}),
 ...cerca(1550,0,'F1550',{wall:[.35,.22,'#cfc8b8'],top:[2.2,'tenis','#4f7a5a',2.4],noRim:true}),
 ...cerca(1551,0,'F1551',{wall:[.35,.22,'#cfc8b8'],top:[2.2,'tenis','#4f7a5a',2.4],noRim:true,huecos:[hoja(8,1.2,2,'#4f7a5a'),porton(35,3.4,2,'#4f7a5a','barras')]})
]
// Avenida y Vicent Andrés Estellés.
const estelles=[
 ...cerca(1565,0,'E',{...verde(1.9),pilar:dos(),huecos:[porton(8,3.6,1.85,hierro,'barras')]}),
 // La Sardana: muro blanco que baja en medias lunas con reja verde.
 ...cerca(1566,0,'F1566',{wall:[.8,.32,blanco,'viejo'],top:[.85,'barras',verdes,1.75],noRim:true,pilar:[3.3,.75,1.75,blanco,blanco],huecos:[hoja(6.6,1.2,1.7,verdes),porton(42.5,3.4,1.75,verdes,'barras')],numeros:[[12,.5,'LA SARDANA',.14,'#4b4945',blanco]]}),
 // La línea catastral da aquí un quiebro sobre la calzada: se cierra en recto.
 ...cerca(1567,1,'E',{id:'q',puntos:[[-470.7,-1327.35],[-464.8,-1327.45]],...muro(1.7,crema)}),
 ...cerca(1567,1,'F1567',{id:'e',desde:7.15,...muro(1.7,crema),pilar:dos(crema),casas:[15,[porton(0,3.6,1.9,'#4b5052','barras'),hoja(0,1.1,1.85,'#4b5052','lisa')],[3]]}).map(oficina),
 ...cerca(1567,0,'F1567',{...muro(1.7,crema),pilar:dos(crema),huecos:[porton(9.4,4,1.95,'#4b5052','puntas')],numeros:[[13.2,1.35,'RESIDENCIAL ZEUS',.15,'#8a6b1c','#f3dc6a']]}),
 ...cerca(1573,0,'F1573',{wall:[.55,.26,'#c9a78e','viejo'],top:[1,'celosia','#b5563c',1.6],noRim:true,pilar:[5,.42,1.7,'#c9a78e',canto],huecos:[porton(15.6,3.4,1.75,'#8b9298','barras')]}),
 ...cerca(1611,0,'E',{...verde(1.95),pilar:dos(),huecos:[porton(12,3.6,1.85,hierro,'barras'),hoja(46,1.2,1.8)]}),
 ...cerca(1574,0,'E',{...verde(1.9),pilar:dos(),huecos:[porton(8,3.6,1.8,'#e8e6df','lamasBlancas')]}),
 ...cerca(1575,0,'F1575',{...verde(1.9),pilar:dos(),huecos:[porton(12,3.6,1.8,'#e8e6df','lamasBlancas'),hoja(34,1.2,1.75,'#e8e6df')]}),
 ...cerca(1576,0,'F1576',{wall:[.95,.3,'#8f8073','sillar',canto],...blancas(.9),pilar:[0,.6,2,'#8f8073',canto],pierFinish:'sillar',huecos:[hoja(6,1.1,1.95,'#f6f5f0','lisa'),porton(14,3.4,1.9,lama,'lamasBlancas')],numeros:[[7.05,1.5,'6',.2,'#33383a']]}),
 ...cerca(1577,0,'F1577',{wall:[.6,.28,crema,'viejo',canto],...barrotes(.9),seto:[1.35,.8,.4,.5],pilar:[6.5,.5,1.75,crema,canto],huecos:[porton(18,4,1.7,hierro,'barras'),hoja(40,1.3,1.7)]}),
 ...cerca(1577,1,'F1577',{wall:[.6,.28,crema,'viejo',canto],...barrotes(.9),seto:[1.35,.8,.4,.5],pilar:[6.5,.5,1.75,crema,canto],huecos:[porton(30,4,1.7,hierro,'barras')]})
]
// Suècia, Dinamarca y la Rambla, con las casitas amarillas.
const amarilla=(cp,o)=>cerca(cp,0,'F'+cp,{...verde(1.7,.6,'#efe2c0'),pilar:[0,.4,1.8,blanco,canto],...o})
const poniente=[
 ...cerca(1570,0,'F1570',{wall:[.85,.24,blanco,'viejo'],...blancas(.95),pilar:[0,.4,1.95,blanco,canto],casas:[13,[porton(0,3.4,1.9,lama,'lamasBlancas'),hoja(0,1.1,1.85,lama,'lamasBlancas')]]}),
 ...cerca(1578,0,'F1578',{wall:[1,.26,blanco,'viejo',canto],top:[.8,'barras',blanco,1.8],noRim:true,seto:[1.8,.6,.4,.9],pilar:[4.6,.42,1.95,blanco,canto],huecos:[porton(9.4,3.4,1.9,blanco,'barras'),hoja(24.6,1.1,1.85,blanco)]}),
 ...cerca(1578,1,'F1578',{wall:[1,.26,blanco,'viejo',canto],top:[.8,'barras',blanco,1.8],noRim:true}),
 ...amarilla(1579,{huecos:[hoja(3.4,1.1,1.65,verdes),porton(26,3.2,1.7,verdes,'barras')]}),
 ...amarilla(1581,{huecos:[hoja(6,1.1,1.65,verdes),porton(14,3.2,1.7,verdes,'barras')]}),
 ...amarilla(1582,{huecos:[hoja(26.4,1.1,1.65,verdes),porton(9.4,3.2,1.7,verdes,'barras')]}),
 ...amarilla(1583,{huecos:[hoja(3,1.1,1.65,verdes),porton(8.4,3,1.7,verdes,'barras')]}),
 ...amarilla(1584,{huecos:[hoja(3,1.1,1.65,verdes),porton(9.4,3.2,1.7,verdes,'barras')]}),
 ...amarilla(1585,{huecos:[hoja(3,1.1,1.65,verdes),porton(9.4,3.2,1.7,verdes,'barras')]}),
 // Vista de noviembre de 2024: murete salmón con reja gris.
 ...cerca(1595,0,'V2024',{wall:[.85,.24,'#dba98f','viejo','#dba98f'],...barrotes(.9,'#8f979b'),pilar:dos('#dba98f'),huecos:[porton(8,3.4,1.85,nogal,'chapaVertical')]}),
 ...cerca(1595,1,'E',{...muro(1.6,crema),pilar:[0,.42,1.95,crema,canto],casas:[12,[porton(0,3.4,1.85,nogal,'chapaVertical'),hoja(0,1.1,1.8,nogal,'liston')]]}),
 ...cerca(1596,0,'E',{...muro(1.65)}),
 // Rodeno con paños blancos.
 ...cerca(1596,1,'F1596',{wall:[1,.3,'#a8705f','mamposteria',canto],...blancas(.85),pilar:[3.6,.5,1.95,'#a8705f',canto],pierFinish:'mamposteria',huecos:[porton(20,4,1.9,'#5d4038','barras'),hoja(8,1.1,1.8,'#5d4038','liston')]}),
 ...cerca(1600,0,'F1600',{...verde(2.1,.4),pilar:dos(),huecos:[porton(12.6,3.8,1.8,'#7d848a','barras')]}),
 ...cerca(1601,0,'V2024',{wall:[.95,.26,'#e0d3b6','viejo',canto],...blancas(.75),pilar:[4.6,.5,1.9,'#d8c8a4',canto],pierFinish:'mamposteria',huecos:[porton(5.7,3.4,1.85,nogal,'chapaVertical'),porton(34,3.4,1.85,nogal,'chapaVertical'),hoja(39,1.1,1.8,nogal,'liston')]}),
 ...cerca(1606,0,'E',{...muro(1.55,crema),pilar:[0,.42,1.9,crema,canto],huecos:[porton(9,3.4,1.85,nogal,'chapaVertical'),porton(31,3.4,1.85,nogal,'chapaVertical'),hoja(38,1.1,1.8,nogal,'liston')]})
]
// Avenida, lado del mar: torre, hileras y club de tenis.
const club=[
 ...cerca(1626,0,'F1626',{wall:[.75,.24,blanco,'viejo',canto],top:[.9,'celosia',blanco,1.6],noRim:true,seto:[2,.8,.35,.6],pilar:[5.4,.42,1.8,blanco,canto],huecos:[porton(20,4,1.75,'#8a8f92','barras'),hoja(30,1.3,1.7)]}),
 ...cerca(1627,0,'F1627',{...verde(1.7,.5),pilar:dos(),huecos:[porton(22,4,1.75,hierro,'barras'),hoja(32,1.2,1.7)]}),
 // Al Micalet solo se cierra la polideportiva: el pádel y la fila de coches
 // dan al camino. Al Puig, seto alto recortado (fotos de 2008, 2019 y 2024).
 ...cerca(1637,0,'V2019',{desde:69.4,wall:[.3,.2,'#c9a79c'],top:[2.6,'tenis','#4f7a5a',2.4],noRim:true,huecos:[hoja(71.5,1.3,1.9,'#4f7a5a')]}),
 ...cerca(1637,1,'V2008',{wall:[.4,.24,'#e6e0d2'],noRim:true,seto:[2.8,.8,.4,.3],huecos:[porton(48,3.6,1.9,'#4f7a5a','barras'),hoja(59.5,1.4,1.9,'#4f7a5a')]}),
 ...cerca(1679,0,'E',{...verde(1.8,.45),pilar:dos(),huecos:[paso(12.25,5.2),hoja(77,1.2,1.75)]})
]
export const limitesPoniente=[...hileras,...guarner,...pistas,...estelles,...poniente,...club]
