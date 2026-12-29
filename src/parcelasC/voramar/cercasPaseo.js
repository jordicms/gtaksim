import {cerca,hoja,porton} from './cercas.js'
import {post} from '../../parcelasB5/huecos.js'

// Cierres al Passeig Marítim de Pilar Coloma, de sur a norte. Leídos en las
// panorámicas de septiembre de 2018 (P…) y en las fotografías catastrales (F…).
const blanco='#f8f6f0',canto='#e9e6dd',hierro='#33383a',verde='#5b7a4c',turquesa='#2f9f94',piedra='#cdbb9d'
const rejaBaja=(c,h=1.05,m='barras')=>({top:[h,m,c,1.75],noRim:true})
// CP 1653 y 1652 · seto recortado sobre zócalo de piedra; puertas blancas y negra.
const torres=[
 ...cerca(1653,1,'P2',{wall:[.55,.32,piedra,'mamposteria'],noRim:true,seto:[1.75,.95,.05,.5],pilar:[0,.42,1.75,blanco,canto],huecos:[hoja(21.4,1.25,1.7,'#f4f3ee','lisa')],palmeras:[[7,6,11],[32,5,12]]}),
 ...cerca(1652,1,'F1652',{wall:[.3,.32,blanco],noRim:true,seto:[1.75,.95,.05,.25],pilar:[0,.42,1.9,blanco,canto],huecos:[hoja(11.6,1.5,1.7,hierro)],palmeras:[[5,5,12],[18,6,11]]})
]
// CP 1651 · pilares blancos, seto y puerta verde junto a la 1650.
const villas=[
 ...cerca(1651,1,'P1',{wall:[.42,.28,'#efe6d2'],noRim:true,seto:[1.45,.7,.3,.3],pilar:[3.7,.38,1.75,blanco,canto],huecos:[hoja(19.6,1.5,1.7,'#3d6b52','lisa')],palmeras:[[4,5,11],[13,6,12]]}),
 ...cerca(1650,0,'P1',{wall:[1.25,.24,blanco,'viejo',canto],pilar:[0,.42,1.95,blanco,canto],huecos:[porton(2.6,3.4,1.75,'#d8cdbb','lamasBlancas'),hoja(12.6,1.1,1.7,'#f1efe8','lisa')],palmeras:[[9,6,10]]}),
 ...cerca(1649,0,'P1',{hasta:14.1,wall:[.55,.26,'#efe6d2',null,canto],top:[1.1,'chapa','#4b5458',1.9],noRim:true,pilar:[0,.36,1.75,'#efe6d2',canto],huecos:[hoja(7.6,1.4,1.65,'#4b5458','lisa')],palmeras:[[4,4,11],[11,5,10]]}),
 ...cerca(1649,0,'F1649',{id:'c',desde:14.1,wall:[1.55,.24,'#efe6d2','viejo',canto],pilar:[4.2,.36,1.8,'#efe6d2',canto],huecos:[porton(48,3.2,1.8,'#6b4a36','liston')]})
]
// CP 1672 · seto continuo sobre murete, con dos pilares de piedra clara en la
// entrada; sigue por la calle Baladres. CP 1671 · verja turquesa de lanzas.
const norte=[
 ...cerca(1672,0,'P3',{wall:[.4,.3,piedra,'mamposteria'],noRim:true,seto:[1.7,.95,.05,.3],pilar:[0,.75,1.85,'#e6dbc4',canto],huecos:[porton(20,3.6,1.75,'#e8e6df','lamasBlancas'),hoja(81.5,1.6,1.7,'#5a4a3c','barras')],palmeras:[[69,5,12],[75,7,13],[88,5,12],[96,6,13],[103,5,12]]}),
 ...cerca(1671,1,'F1671',{wall:[.75,.3,blanco],...rejaBaja(turquesa,1.35),seto:[1.75,.8,.45,.4],pilar:[5.2,.13,2.25,turquesa,turquesa,'pico'],huecos:[hoja(15.9,1.4,2,turquesa)],palmeras:[[6,5,12],[10,7,12]]}),
 // CP 1670 · verja negra de piñas sobre zócalo blanco.
 ...cerca(1670,0,'F1670',{wall:[.35,.3,blanco],...rejaBaja('#2a2b2c',1.25),seto:[1.35,.7,.4,.2],pilar:[2.45,.12,1.75,'#2a2b2c','#2a2b2c','bola'],huecos:[hoja(4.4,1.7,2.15,'#2a2b2c','barras')]}),
 // CP 1669 · pilares de piedra con seto y verja oscura.
 ...cerca(1669,0,'P4',{hasta:10.8,wall:[.4,.3,piedra,'mamposteria'],...rejaBaja(hierro,.95),seto:[1.5,.7,.4,.3],pilar:[2.9,.44,1.75,piedra,'#d9cbb0'],pierFinish:'mamposteria',huecos:[hoja(1.9,1.3,1.65,hierro)],palmeras:[[6,6,10],[9,5,11]]}),
 ...cerca(1668,1,'P4',{desde:.3,wall:[.38,.3,'#e2d6bd','mamposteria'],noRim:true,seto:[1.65,.9,.05,.3],pilar:[0,.44,1.7,piedra,'#d9cbb0'],huecos:[hoja(9.2,1.7,1.65,hierro)],palmeras:[[4,5,9]]}),
 ...cerca(1667,1,'P4',{wall:[.42,.3,blanco],noRim:true,seto:[1.6,.8,.1,.35],pilar:[0,.36,1.7,blanco,canto],huecos:[hoja(5.4,1.5,1.65,hierro)],palmeras:[[2.4,5,12],[7.6,5,12]]}),
 // CP 1666 · verja turquesa; CP 1674 y 1665 · pilares blancos y verja verde.
 ...cerca(1666,1,'P5',{wall:[.42,.3,blanco],...rejaBaja(turquesa,1.05),pilar:[0,.16,1.6,turquesa,turquesa],huecos:[hoja(4.8,1.6,1.55,turquesa)],palmeras:[[2.2,6,13],[7.3,6,13]]}),
 ...cerca(1674,1,'P5',{wall:[.42,.3,blanco],...rejaBaja('#3f9a4d',1.05),seto:[1.35,.7,.4,.3],pilar:[2.6,.36,1.7,blanco,canto],huecos:[hoja(1.35,1.3,1.6,'#3f9a4d')]}),
 ...cerca(1665,1,'P5',{wall:[.42,.3,blanco],...rejaBaja('#3f9a4d',1.05),seto:[1.4,.7,.4,.3],pilar:[2.7,.36,1.75,blanco,canto],huecos:[hoja(3,2,1.6,'#3f9a4d')],palmeras:[[8,6,11]]}),
 // CP 1664 · estacas verdes oscuras en todo el frente.
 ...cerca(1664,1,'P6',{wall:[.25,.3,'#e3d9c4'],top:[1.25,'liston','#37564a',1.8],noRim:true,seto:[1.65,.6,.35,.2],pilar:[2.9,.1,1.6,'#2f4a40','#2f4a40'],huecos:[hoja(8.9,1.9,1.55,'#37564a','liston')],palmeras:[[3,5,10],[13,5,12],[15.5,8,12]]})
]
// Manzana del Hotel Voramar. Pilares crema con bola de barro y madera parda.
const crema='#f0e2bf',barro='#bd7a58',madera='#7d4a35'
const estacas={wall:[.6,.3,crema,null,'#c98a68'],top:[1.35,'liston',madera,1.9],noRim:true}
const manzana=[
 ...cerca(1710,0,'F1710',{id:'mar',desde:54.2,wall:[.9,.28,blanco,'viejo',canto],top:[.7,'barras',hierro,1.75],noRim:true,pilar:[3.1,.4,1.75,blanco,canto],huecos:[hoja(60.6,1.3,1.65,hierro)]}),
 ...cerca(1710,0,'F1710',{id:'calle',hasta:13.3,wall:[.75,.26,blanco,'viejo',canto],top:[.55,'barras',hierro,1.75],noRim:true,pilar:[3.2,.6,1.6,blanco,canto],huecos:[hoja(6.2,1.1,1.65,hierro),porton(11.2,3.3,1.65,hierro,'barras')]}),
 ...cerca(1709,1,'P7',{...estacas,wall:[.6,.3,'#f0db94',null,'#c98a68'],pilar:[3.1,.42,1.95,'#f0db94','#c98a68'],huecos:[hoja(8.1,1.4,1.75,madera,'liston')]}),
 ...cerca(1708,1,'P7',{...estacas,pilar:[0,.4,2,crema,barro,'bola'],huecos:[hoja(2.4,1.2,1.8,madera,'liston')]}),
 ...cerca(1707,0,'P7',{hasta:38.6,...estacas,pilar:[3.4,.46,2.1,crema,barro,'bola'],huecos:[porton(7.3,2.5,1.95,madera,'liston',{single:false})],numeros:[[5.5,1.6,'2',.14,'#2e4f8f',blanco]]}),
 ...cerca(1707,0,'F1707',{id:'calle',desde:38.6,wall:[1,.28,'#e2bd8d',null,'#c98a68'],top:[1,'liston',madera,1.9],noRim:true,pilar:[4.6,.44,2.05,'#e2bd8d',barro,'bola'],huecos:[hoja(68,1.2,1.85,madera,'liston')]})
]
// CP 1663 · Villa Elisa, por las panorámicas de agosto de 2024: verja baja de rombos con
// su cancela ante el porche, entre machones de piedra; a los lados, murete y barrotes. Deja libres
// los dos pasos del paseo, en 2,7 y 69,2 m. Las adelfas van en coastal.js.
const machon=u=>post(u,.75,2.05,'#ddceb2','#c9b893','bola'),flanco={wall:[.5,.3,'#e6dcc6'],...rejaBaja('#2f3d39',1.05)}
const elisa=[
 ...cerca(1663,0,'V2024',{desde:4.5,hasta:28.2,...flanco,piers:[machon(23.3)]}),
 ...cerca(1663,0,'V2024',{id:'porche',desde:28.2,hasta:43.9,wall:[.1,.2,'#d8d0bf'],top:[1.1,'tijera','#35524b',1.1],noRim:true,seto:[.5,.8,.4,.05],huecos:[porton(36.6,3.4,1.3,'#35524b','tijera',{single:false})]}),
 ...cerca(1663,0,'V2024',{id:'norte',desde:43.9,hasta:67.4,...flanco,piers:[machon(.4),machon(23.1)]})
]
export const limitesPaseo=[...torres,...villas,...norte,...manzana,...elisa]
void verde
