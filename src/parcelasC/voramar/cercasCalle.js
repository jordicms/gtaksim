import {paso,cerca,hoja,porton} from './cercas.js'

// Cierres a la avenida de Barcelona, Baladres, Conde Bau, Gurugú, la Pedrera y
// el Pontazgo. F… = fotografía catastral; E = tipo corriente en la calle, sin
// una vista legible del tramo.
const blanco='#f8f6f0',canto='#e9e6dd',hierro='#33383a',piedra='#cdbb9d',crema='#efe6d2',nogal='#6b4a36'
const barrotes=(h=1,c=hierro)=>({top:[h,'barras',c,1.75],noRim:true})
const muro=(h=1.7,c=blanco)=>({wall:[h,.24,c,'viejo',canto]})
const verde=(h=1.8,low=.45,c='#e3dccb')=>({wall:[low,.28,c],noRim:true,seto:[h,.85,.05,low-.08]})
const dos=(c=blanco)=>[0,.42,1.95,c,canto]

// Avenida de Barcelona, lado del mar, de sur a norte.
const mar=[
 ...cerca(1673,0,'F1673',{id:'av',desde:1.2,hasta:28.7,...verde(1.9),pilar:[5.4,.42,1.85,blanco,canto],huecos:[porton(20,3.6,1.8,'#e8e6df','lamasBlancas')]}),
 ...cerca(1673,0,'F1673',{id:'ba',desde:32.6,...verde(1.9),pilar:[6.2,.42,1.85,blanco,canto],huecos:[hoja(74,1.4,1.75,hierro),porton(121,3.6,1.8,'#e8e6df','lamasBlancas')]}),
 ...cerca(1671,0,'E',{...muro(1.6),pilar:dos(),huecos:[porton(16,3.6,1.85,hierro,'chapaVertical'),hoja(20,1.1,1.8)]}),
 ...cerca(1676,0,'E',{...muro(1.5,crema),pilar:dos(crema),huecos:[porton(2.8,3.2,1.8,'#7d848a','chapaVertical'),hoja(5.8,1.1,1.8)]}),
 ...cerca(1661,0,'F1661',{wall:[.95,.26,'#b9714d','ladrillo',canto],...barrotes(.9),pilar:[3.1,.4,1.9,'#b9714d',canto],pierFinish:'ladrillo',huecos:[porton(8,3.6,1.9,'#8b9298','chapaVertical'),hoja(14,1.2,1.85)]}),
 ...cerca(1662,0,'F1662',{wall:[.95,.26,'#b9714d','ladrillo',canto],...barrotes(.9),pilar:[3.2,.4,1.9,'#b9714d',canto],pierFinish:'ladrillo',huecos:[porton(5,3.8,1.9,hierro,'barras'),hoja(13.6,1.2,1.85)]}),
 ...cerca(1668,0,'E',{...muro(1.6),pilar:dos(),huecos:[porton(5,3.4,1.85,nogal,'liston'),hoja(12.4,1.1,1.8,nogal,'liston')]}),
 ...cerca(1667,0,'E',{...verde(1.8),pilar:dos(),huecos:[porton(4.6,3.4,1.8,'#e8e6df','lamasBlancas'),hoja(12,1.1,1.75)]}),
 ...cerca(1666,0,'E',{wall:[1,.24,blanco,'viejo',canto],...barrotes(.75,'#2f9f94'),pilar:dos(),huecos:[porton(4.8,3.3,1.75,'#2f9f94','barras'),hoja(12,1.1,1.7,'#2f9f94')]}),
 ...cerca(1674,0,'E',{wall:[.95,.24,blanco,'viejo',canto],...barrotes(.8,'#3f7a4d'),pilar:dos(),huecos:[porton(3.4,3.2,1.75,'#3f7a4d','barras'),hoja(8,1.1,1.7,'#3f7a4d')]}),
 ...cerca(1665,0,'E',{...verde(1.8),pilar:dos(),huecos:[porton(4,3.4,1.8,'#3f7a4d','barras'),hoja(10.8,1.1,1.75,'#3f7a4d')]}),
 ...cerca(1664,0,'E',{...verde(1.9),pilar:dos(),huecos:[porton(6,3.6,1.8,'#37564a','liston'),hoja(16,1.1,1.75,'#37564a','liston')]}),
 // Las CP 1709 y 1708 dan a la calle con sus fachadas; solo se cierra lo libre.
 ...cerca(1709,0,'F1709',{...muro(1.7,'#f0db94')}),
 ...cerca(1708,0,'F1708',{...muro(1.7,'#e6cf8d')})
]
// Avenida de Barcelona, lado de la montaña.
const monte=[
 ...cerca(1631,0,'F1631',{id:'av',desde:59.8,wall:[.6,.28,piedra,'mamposteria'],...barrotes(1.1),seto:[1.7,.8,.4,.5],pilar:[5.2,.42,1.85,blanco,canto],huecos:[porton(78,3.6,1.8,hierro,'barras')]}),
 ...cerca(1544,0,'F1544',{...muro(1.75,'#ead9b8'),pilar:[7,.42,1.95,'#ead9b8',canto],huecos:[porton(17,3.6,1.9,'#4a2e24','chapaVertical'),hoja(22.4,1.15,1.85,'#4a2e24','lisa')],numeros:[[24.2,1.45,'109',.16,'#2e4f8f',blanco]]}),
 ...cerca(1543,0,'F1543',{hasta:16,wall:[.7,.24,blanco,'viejo'],top:[1.05,'lamasBlancas','#f3f1ea',1.8],noRim:true,pilar:[3.8,.4,1.9,blanco,canto]}),
 ...cerca(1543,0,'F1543',{id:'n',desde:20.6,...verde(1.95),pilar:dos(),huecos:[porton(30,3.6,1.85,'#e8e6df','lamasBlancas')]}),
 ...cerca(1542,0,'E',{...verde(1.95),pilar:dos(),huecos:[porton(14,3.6,1.85,hierro,'barras'),hoja(38,1.2,1.8)]}),
 ...cerca(1610,0,'F1610',{wall:[1.05,.26,'#efe8d8','viejo',canto],...barrotes(.75),seto:[1.7,.7,.4,.9],pilar:[6,.42,1.9,'#efe8d8',canto],huecos:[porton(13,3.6,1.85,'#6d2f2a','liston'),hoja(33,1.2,1.8,'#6d2f2a','liston')]}),
 ...cerca(1540,0,'F1540',{hasta:30.65,wall:[1,.28,piedra,'mamposteria',canto],...barrotes(.85),seto:[1.75,.7,.4,.8],pilar:[7.6,.45,1.95,piedra,canto],pierFinish:'mamposteria',huecos:[porton(20,3.6,1.9,nogal,'liston')]}),
 ...cerca(1540,0,'F1540',{desde:30.65,id:'b',wall:[1,.28,piedra,'mamposteria',canto],...barrotes(.85),seto:[1.75,.7,.4,.8],pilar:[7.6,.45,1.95,piedra,canto],pierFinish:'mamposteria',huecos:[hoja(41,1.2,1.85,nogal,'liston')]})
]
// Baladres y Conde Bau.
const conde=[
 ...cerca(1631,0,'F1631',{id:'ba',hasta:59.2,wall:[.6,.28,piedra,'mamposteria'],...barrotes(1.1),seto:[1.75,.8,.4,.5],pilar:[6,.42,1.85,blanco,canto],huecos:[hoja(30,1.4,1.8,hierro)]}),
 ...cerca(1632,0,'F1632',{wall:[.75,.28,crema,'viejo'],...barrotes(1),seto:[1.75,.8,.4,.65],pilar:[6.4,.42,1.9,crema,canto],huecos:[porton(34,3.6,1.85,hierro,'barras'),hoja(58,1.3,1.8),hoja(100,1.3,1.8)]}),
 ...cerca(1647,0,'F1647',{wall:[.7,.3,piedra,'mamposteria'],...barrotes(1.05,'#2a2b2c'),seto:[1.7,.7,.4,.6],pilar:[4.2,.42,1.95,blanco,canto],huecos:[hoja(9,1.25,1.85,'#2a2b2c'),porton(45.5,3.4,1.9,'#3d6b52','chapaVertical')]}),
 ...cerca(1648,0,'F1648',{...muro(2.05),huecos:[porton(8.4,3.4,2,'#e5e2da','persiana'),hoja(14,1.15,1.95,'#e5e2da','lisa')]}),
 ...cerca(1651,0,'E',{...muro(1.85),pilar:dos(),huecos:[porton(18,3.4,1.9,nogal,'liston')]}),
 ...cerca(1652,0,'E',{...verde(1.9),pilar:dos(),huecos:[porton(10,3.8,1.8,'#e8e6df','barras')]}),
 ...cerca(1653,0,'V2024',{wall:[.95,.32,'#cbbda3','laja'],noRim:true,seto:[1.95,.85,.05,.87],pilar:dos(),huecos:[porton(12,3.8,1.8,'#e8e6df','barras'),hoja(27,1.2,1.75,'#e8e6df')]}),
 ...cerca(1656,0,'V2024',{wall:[1.35,.24,blanco,'viejo',canto],...barrotes(.7,'#f4f3ee'),pilar:dos(),huecos:[hoja(1.7,1.15,1.8,'#f4f3ee'),porton(8.5,5.4,1.8,'#f4f3ee','barras')]}),
 ...cerca(1633,1,'V2024',{wall:[.35,.24,'#cfc8b8'],top:[1.35,'simple','#3f7a4d',2],noRim:true,pilar:dos(),huecos:[porton(2,2.9,1.9,'#2f7443','barras'),porton(37.6,3.2,1.85,hierro,'barras')]}),
 ...cerca(1634,1,'V2024',{wall:[.75,.24,blanco,'viejo',canto],top:[1.05,'simple','#c9ccc6',2],noRim:true,seto:[1.7,.6,.35,.6],pilar:dos(),huecos:[hoja(8.8,1.25,1.75,'#f4f3ee'),porton(15.7,2.9,1.75,'#f4f3ee','barras')]}),
 ...cerca(1628,0,'F1628',{...verde(2.3,.35),retiro:.1,pilar:dos(piedra),huecos:[porton(16,3.4,1.9,'#8b8478','chapaVertical')]})
]
// Gurugú alto y la Pedrera. La calle es estrecha y no tiene acera.
const pedrera=[
 ...cerca(1713,0,'F1713',{...verde(1.75,.5),retiro:.15,pilar:dos('#e2ddd0'),huecos:[porton(10.4,3.6,1.75,'#f4f3ee','barras'),hoja(18,1.1,1.7,'#f4f3ee')]}),
 ...cerca(1711,0,'F1711',{...verde(1.8,.5),retiro:.15,pilar:dos(),huecos:[porton(20,3.8,1.8,granate(),'liston')]}),
 ...cerca(1714,0,'F1714',{id:'p',desde:.8,hasta:24.2,wall:[.9,.3,piedra,'mamposteria',canto],top:[.9,'simple','#5f6d62',1.8],noRim:true,pilar:dos(piedra),huecos:[porton(15,3.6,1.85,hierro,'barras')]}),
 ...cerca(1714,0,'F1714',{id:'g',desde:24.5,retiro:.15,hasta:54.2,wall:[.9,.3,piedra,'mamposteria',canto],top:[.9,'simple','#5f6d62',1.8],noRim:true}),
 ...cerca(1714,0,'F1714',{id:'h',desde:60,retiro:.15,wall:[.9,.3,piedra,'mamposteria',canto],top:[.9,'simple','#5f6d62',1.8],noRim:true}),
 ...cerca(1716,0,'F1716',{...verde(2.2,.5,'#b9b3a5'),pilar:dos(),huecos:[porton(20,3.6,1.9,nogal,'liston'),hoja(5,1.1,1.8,nogal,'liston')]}),
 ...cerca(1732,1,'F1732',{desde:14,hasta:63.6,id:'g',wall:[.75,.3,'#cfc5b0','viejo'],top:[1.25,'cana','#a59a84',1.9],noRim:true,pilar:dos('#cfc5b0'),huecos:[porton(48,3.6,1.9,nogal,'liston')]}),
 ...cerca(1732,1,'F1732',{desde:81,hasta:155,id:'p',wall:[.75,.3,'#cfc5b0','viejo'],top:[1.25,'cana','#a59a84',1.9],noRim:true,pilar:dos('#cfc5b0'),huecos:[hoja(120,1.2,1.85,nogal,'liston')]}),
 ...cerca(1736,0,'F1736',{desde:82,hasta:122.8,wall:[1.1,.32,piedra,'mamposteria',canto],top:[.7,'barras','#eceae4',1.75],noRim:true,pilar:dos(),huecos:[porton(101,3.8,1.8,'#eceae4','barras'),hoja(108,1.2,1.75,'#eceae4')]}),
 // Por abajo la calzada dibujada entra en la CP 1736: sin cierre (viario.md).
 ...cerca(1738,0,'F1738',{hasta:25.6,wall:[1.35,.34,'#bcb09a','mamposteria'],pilar:dos(piedra),huecos:[porton(13,3.8,1.8,hierro,'barras')]}),
 ...cerca(1740,0,'F1740',{hasta:24.4,retiro:.1,wall:[1.9,.3,piedra,'mamposteria',canto],pilar:dos(),huecos:[hoja(3,1.4,1.95,hierro)],numeros:[[4.4,1.55,'20',.16,'#2e4f8f',blanco]]}),
 ...cerca(1745,0,'F1745',{retiro:.2,hasta:20.4,wall:[.95,.32,piedra,'mamposteria'],noRim:true,seto:[2.1,.8,.1,.85]}),
 ...cerca(1745,0,'F1745',{id:'g',retiro:.2,desde:27.5,hasta:42,wall:[1.15,.34,piedra,'mamposteria',canto],top:[.9,'barras',hierro,2],noRim:true,pilar:[0,.7,1.5,piedra,canto],pierFinish:'mamposteria',huecos:[porton(33,3.4,2.05,hierro,'barras')],numeros:[[30.6,1.2,'28',.16,'#2e4f8f',blanco]]})
]
// Carrer del Pontazgo.
const pontazgo=[
 ...cerca(1730,0,'F1730',{wall:[.9,.3,piedra,'mamposteria',canto],top:[.9,'barras','#efece4',1.8],noRim:true,pilar:dos(piedra),huecos:[porton(18.6,3.6,1.8,'#efece4','barras'),hoja(6,1.2,1.75,'#efece4')]}),
 ...cerca(1738,1,'E',{wall:[1.2,.32,piedra,'mamposteria',canto]}),
 ...cerca(1729,0,'F1729',{id:'o',hasta:38.6,...verde(2,.7,piedra),pilar:dos('#c39a6c')}),
 // El pretil de la carretera se interrumpe aquí: es el paso a pie al hotel.
 ...cerca(1729,0,'F1729',{id:'e',desde:64,hasta:97,...verde(2,.7,piedra),pilar:dos('#c39a6c'),huecos:[paso(73,2)]})
]
function granate(){return '#8e3b34'}
export const limitesCalle=[...mar,...monte,...conde,...pedrera,...pontazgo]
