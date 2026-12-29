import {villa,finca,lados,ciego,F,E} from './taller.js'
import {TEJA,ROJA,PARDA,OSCURA,BLANCO,CREMA,NEGRO,PARDO,PIEDRA} from './tonos.js'
const reja={reja:NEGRO}
// Caseta de una planta: `b` para el lado largo, `c` para el corto.
const caseta=(b,c='')=>({lados:lados(r=>({b:r.length>7.5?b:r.length>2.6?c:''}))})

// ── Termalisme y el camino de les Santes
villa(1752,F,{tone:BLANCO,teja:'ridge',barro:PARDA,w:'V1.4',alta:'V1.2 T3',porche:'W4.4',baranda:'barras',hierro:NEGRO,zocalo:[PIEDRA,.9,'mamposteria']})
villa(1751,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.3',porche:'W3.2 W3.2',...reja})
villa(1749,F,{tone:CREMA,teja:'hip',barro:TEJA,w:'R1.3',alta:'V1.2 B2',porche:'W3 W3',hierro:NEGRO,...reja})
villa(1747,F,{tone:'#efe9df',trim:'#9a5a49',teja:'hip',barro:PARDA,w:'V1.4',franja:'#9a5a49'})
villa(1762,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.4',alta:'V1.2 B2.6',baranda:'madera',hierro:PARDO,v:'nogal',hoja:'mallorquina',p:'nogal'})
villa(1765,F,{tone:CREMA,trim:BLANCO,teja:'hip',barro:TEJA,w:'V1.4',alta:'V1.2 B2.4',baranda:'barras',hierro:NEGRO,cocheras:[3995]})
villa(1764,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.4',alta:'V1.2 T3',baranda:'barras',hierro:BLANCO})
villa(1760,F,{tone:'#f1f0ec',trim:'#b9b7b0',azotea:'#c4c2bb',w:'H2.4',alta:'H2.6 V1.4',hoja:'vidrio',v:'plomo',baranda:'mate',hierro:'#c3cccc',remate:['ático',.5,1],liso:true})
villa(1724,F,{tone:'#dba183',trim:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',...reja})
finca(1723,F,{tone:BLANCO,trim:'#e4e2da',azotea:'#c9a48c',v:'blanco',hoja:'persiana',g:'#a9c4d8',baranda:'barras',hierro:BLANCO,remate:['ático',.7,1],
 lados:lados(r=>({b:r.length>9?'~G2.6 P1':r.length>4?'V1.3 P1':r.length>2.2?'V1.1':'',a:r.length>4?'~B2.4 V1.1':r.length>2.2?'V1.1':''}))})
villa(1725,F,{tone:BLANCO,azotea:'#cdb9a6',w:'R1.2',alta:'V1.2 B2',hierro:NEGRO,remate:['ático',.9,1],cocheras:[3906],...reja})
finca(1696,F,{tone:CREMA,trim:'#f3eee2',azotea:'#a7a8a5',vuelo:.6,cubierta:true,liso:true,porche:1.6,...caseta('W3.4 V1.3','V1.3')})
// Casa de piedra y cal en el pinar, con alero verde, balcón y cochera.
villa(633,F,{tone:BLANCO,trim:'#4f7a5c',teja:'ridge',barro:OSCURA,alero:.7,w:'V1.4 G2.4',alta:'V1.4 B3',baranda:'barras',hierro:NEGRO,zocalo:[PIEDRA,2.6,'mamposteria'],g:'#ece9e0'})
// ── Al norte de la autopista
villa(1456,F,{tone:BLANCO,azotea:'#c98a83',w:'R1.2',porche:'W2.6 W1.4 W2.6',hierro:BLANCO,remate:['ático',.35,1,'#a4574c'],ciegos:[2091],vol:{2090:{azotea:'#b9b3a6'},2093:{tone:'#ddd8cb'}},...reja})
finca(1455,F,{tone:'#7f4c46',trim:BLANCO,azotea:'#c9a48c',cubierta:true,liso:true,v:'blanco',p:'blanco',...caseta('V1.3 P1 V1.3','V1.2')})
villa(1451,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.3',porche:'W3.4',vol:{2085:{tone:'#b4725a',obra:'ladrillo'}},...reja})
villa(1460,F,{tone:'#cf8f6d',trim:'#f0dfc4',teja:'hip',barro:TEJA,w:'V1.3 G2.6',porche:'W4',...reja})
finca(17,E,{tone:'#d8a06e',trim:CREMA,teja:'hip',barro:ROJA,cubierta:true,...caseta('V1.2 P1 V1.2','V1'),tejas:[368],azotea:'#b9b2a4'})
finca(21,E,{tone:'#e6dccb',trim:BLANCO,teja:'ridge',barro:'#c48a7d',cubierta:true,...caseta('V1.2 P1 V1.2','V1'),tejas:[374],azotea:'#b9b2a4'})
finca(513,F,{tone:BLANCO,teja:'hip',barro:TEJA,cubierta:true,zocalo:[PIEDRA,1.1,'mamposteria'],...caseta('A1.6#nogal V1.2 V1.2','V1.1'),tejas:[3577]})
// Nave de bloque de hormigón con su patio, y la masía ocre de al lado.
finca(19,E,{tone:'#bdbab2',trim:'#a9a69e',azotea:'#b58d76',cubierta:true,liso:true,g:'#8d9193',...caseta('v1 v1 v1 v1','G3 P1'),vol:{372:{extra:{storeys:[1,4.8]}}}})
villa(20,F,{tone:'#cfae7c',trim:'#b99a6c',teja:'ridge',barro:TEJA,w:'v.9 P1.2',alta:'V.9 V.9',v:'nogal',hoja:'mallorquina',p:'nogal'})
finca(367,F,{tone:'#d6c9ae',trim:'#c2b498',teja:'ridge',caida:.16,barro:'#a5a199',cubierta:true,liso:true,g:'#c9cdcc',v:'#6d6f6c',lados:lados(r=>({b:r.length>14?'v1.2x.8 v1.2x.8 v1.2x.8 v1.2x.8':'G3.6'})),vol:{3552:{extra:{storeys:[1,4.2]}}}})
villa(376,E,{tone:'#d9cfbd',trim:'#c2b8a4',teja:'hip',barro:PARDA,caida:.2,w:'V1.2 P1',alta:'V1.1 V1.1',v:'nogal'})
finca(378,F,{tone:'#cdbf9f',trim:'#bdb092',azotea:'#eceae4',cubierta:true,liso:true,...caseta('v1 P1 v1','G2.4')})
finca(394,F,{tone:'#a9a59c',trim:'#a4574c',azotea:'#b8a994',cubierta:true,v:'#5b5d5c',...caseta('R1.2 P1','G2.6'),remate:['ático',.25,1,'#a4574c']})
finca(398,F,{tone:'#b3b0a8',trim:'#a09d95',azotea:'#a7a39a',cubierta:true,liso:true,...caseta('v1 P1 v1 v1','G2.6#8d9193')})
finca(399,F,{tone:'#80504a',trim:'#d9d2c3',teja:'ridge',caida:.12,barro:'#a5a199',cubierta:true,...caseta('V1.2 P1 V1.2','V1'),v:'blanco'})
finca(415,F,{tone:'#e6e0d0',trim:'#d2ccbc',azotea:'#4a5563',cubierta:true,liso:true,v:'#5b6f63',p:'#5b6f63',...caseta('V1.4 P1 V1.4','P1 v1')})
// ── Entre la N-340 y la sierra
villa(757,F,{tone:'#b7a690',trim:'#a08f79',teja:'ridge',barro:TEJA,w:'v1 D1.8',alta:'V1 B1.6',v:'nogal',hoja:'mallorquina',hierro:NEGRO,ciegos:[3683],vol:{3682:{azotea:'#b9b2a4'}}})
finca(749,F,{tone:'#ece6d8',trim:BLANCO,teja:'hip',barro:TEJA,cubierta:true,zocalo:[PIEDRA,1.1,'mamposteria'],...caseta('W3.6 V1.3','V1.2'),...reja})
villa(717,F,{tone:BLANCO,teja:'ridge',barro:PARDA,w:'V1.2',alta:'V1',v:'azul',p:'azul',marco:'#35638b',marcoBajo:'#35638b',ciegos:[3661]})
finca(718,F,{tone:'#b3a391',trim:'#a08f79',teja:'lean',barro:TEJA,cubierta:true,...caseta('R1.2 H2x1.2 P1','V1'),...reja})
finca(39,F,{tone:'#b98f76',trim:'#a6806a',obra:'ladrillo',azotea:'#d9d4c8',cubierta:true,liso:true,p:'#8d9193',...caseta('G2.4#8d9193 P1','P1')})
finca(251,F,{tone:BLANCO,trim:'#d9d4c8',teja:'hip',barro:TEJA,cubierta:true,...caseta('v.9 P1','v.8'),lejos:80})
finca(762,F,{tone:BLANCO,trim:'#d9d4c8',teja:'lean',barro:ROJA,cubierta:true,...caseta('R1 P1 R1','R.9'),...reja})
// ── La sierra: la masía de les Santes, el Mas de Pere y las dos casas del pinar.
villa(305,E,{tone:'#e2d3b6',trim:'#cdbd9f',teja:'ridge',barro:PARDA,w:'V1.1',alta:'V1',porche:'W3',v:'verde',hoja:'mallorquina',p:'verde',tejas:[3545,3548]})
villa(24,E,{tone:'#d6c4a2',trim:'#c2b08e',teja:'ridge',barro:PARDA,w:'V1',alta:'V.9 V.9',v:'nogal',hoja:'mallorquina',p:'nogal',obra:'pelado',tejas:[3999,4001,4002,4003]})
finca(38,E,{tone:'#e2d6bf',teja:'hip',barro:PARDA,cubierta:true,...caseta('V1.1 P1 V1.1','V1')})
finca(37,E,{tone:'#ddceb0',teja:'ridge',barro:PARDA,cubierta:true,...caseta('V1.1 P1 V1.1','V1')})
// ── Montornés, la Ratlla y la playa
villa(1930,F,{tone:'#f6f4ee',teja:'hip',caida:.13,alero:.9,barro:'#a89a8c',w:'H2.4',alta:'H2.2',porche:'W5 W5',v:'nogal',hoja:'vidrio',tejas:[4506,4507,4508]})
finca(2107,F,{tone:'#9fb0ba',trim:'#d9dcdc',azotea:'#b9b9b4',cubierta:true,liso:true,...caseta('V1.2 P1','V1')})
finca(4548,F,{tone:'#aaa69d',trim:'#99958c',teja:'ridge',barro:TEJA,cubierta:true,...caseta('V1.1 P1','v.9')})
villa(3522,F,{tone:BLANCO,teja:'hip',barro:TEJA,w:'V1.2',alta:'V1.1',v:'verde',hoja:'mallorquina'})
// Las dos casetas del lado sur de la Ratlla: la de ladrillo, con puerta verde, y el
// transformador de hormigón con su torrecilla (en ./vistas.js).
finca(2799,F,{tone:'#a5614d',trim:'#8e5342',obra:'ladrillo',azotea:'#a9a69e',cubierta:true,liso:true,...caseta('P1','G2#4f7a52'),vol:{7129:{tone:'#b3b0a8',trim:'#a09d95',obra:undefined,v:'#8d9193'}}})
villa(2762,F,{tone:'#b9a98c',trim:'#a4967c',azotea:'#b3a184',w:'v1 A1.8#4b4844',v:'#4b4844',hoja:'carbon',liso:true})
// Caseta de cemento junto a la nacional, sin sus pintadas. La torrecilla va en ../vista.js.
finca(650,F,{tone:'#aaa598',trim:'#9b968a',azotea:'#c4c0b5',cubierta:true,liso:true,lados:ciego})
// Casetas y naves que quedaban con el dibujo general, sin sus pintadas. La torre de la 637 va en ../vista.js.
finca(637,F,{tone:'#d3cab8',trim:'#a8957f',azotea:'#c9bca8',cubierta:true,liso:true,lados:ciego})
finca(1692,F,{tone:'#cbc4b4',trim:'#b9b1a0',azotea:'#c6a58c',cubierta:true,liso:true,lados:ciego})
finca(957,F,{tone:'#b9ac98',trim:'#8a3f3c',azotea:'#dcdad4',cubierta:true,liso:true,v:'#5a5048',reja:NEGRO,lados:{...ciego,e:{b:'S2.2#c3d0d8 R1.3'}}})
finca(2325,F,{tone:'#e9e4d8',trim:'#c9bfae',tejas:[5731],teja:'hip',caida:.45,alero:.3,barro:'#c07a55',liso:true,extra:{storeys:[1,2.2]},lados:{...ciego,n:{b:'v.5#4b4844'}}})
finca(2422,F,{tone:'#938b80',trim:'#a59c90',azotea:'#d3d0c8',cubierta:true,liso:true,lados:{...ciego,n:{b:'v.7 v.7'}}})
finca(751,F,{tone:BLANCO,azotea:'#e4e2da',cubierta:true,liso:true,lados:{...ciego,e:{b:'V1'}}})
// 819: casa amarilla con esquinas de ladrillo blanco y su galería acristalada delante.
finca(819,F,{tone:'#e3cf8c',trim:'#efeae0',azotea:'#c9a184',liso:true,v:'blanco',hoja:'vidrio',tejas:[3701],teja:'ridge',barro:TEJA,lados:{n:{b:'V1',a:''},s:{b:'V1',a:''},o:{b:'V1',a:'V1'},e:{b:'',a:'V1 V1'}},vol:{3699:{tone:'#efeae0',lados:lados(r=>({b:r.length>5?'H2 P1.1 H2':'H1.6'}))}}})
// ── Las últimas casetas del campo
finca(618,F,{tone:BLANCO,trim:'#e4e2da',azotea:'#c4c2bb',cubierta:true,liso:true,lados:{...ciego,e:{b:'S1#8d8a84@.85'}}})
finca(433,F,{tone:'#e6e1d6',trim:'#cdbb8a',tejas:[3568],teja:'ridge',caida:.12,alero:.3,barro:'#b89478',liso:true,reja:NEGRO,puerta:'s',lados:lados(r=>({b:r.length>6?'R1.3 P1':'R1.5'}))})
finca(509,'Ortofoto PNOA. Fachada estimada',{tone:'#ddd3bf',trim:'#c9bfae',azotea:'#b4604a',cubierta:true,liso:true,lados:{...ciego,s:{b:'V1 P1'}}})
finca(724,F,{tone:'#e6dfce',trim:'#b9b1a0',azotea:'#c4c2bb',cubierta:true,liso:true,lados:{...ciego,e:{b:'v.5#4b4844@.2'}}})
// 2322: dos cuerpos en ruina, uno enlucido y otro negro.
finca(2322,F,{tone:'#cbb593',trim:'#b8a484',azotea:'#a89a84',cubierta:true,liso:true,lados:ciego,vol:{5730:{tone:'#4a4a4c',trim:'#4a4a4c'}}})
// 719: casa de cemento sin pintar, con la terraza delante y el porche alto a la derecha.
finca(719,F,{tone:'#a69c8d',trim:'#968c7e',azotea:'#b3aa9b',cubierta:true,liso:true,reja:NEGRO,hierro:NEGRO,lados:{...ciego,s:{b:'v.6 P1 R1 v.6',a:'V1.2'}},vol:{3665:{remate:['barras',.9]},3667:{lados:{...ciego,s:{b:'',a:'T2'},e:{b:'',a:'T3'}}}}})
