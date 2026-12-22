import {finca,marquesina,casita,casa,vanos} from './taller.js'
// Villas de Cervantes, Ametlers, Albacete, Romerets y Quatre Vents.
const F='Catastro, foto de fachada de abril y mayo de 2017'
const NOGAL='#6b4430',BLANCO='#f4f2ea'
const cada=(l,s)=>Object.fromEntries(l.map(b=>[b,s]))

// ── Casitas iguales de una planta, a dos aguas y con porche en esquina ──
// El garaje estrecho del lindero abre a la calle de cada finca.
const garaje=(calle,c='#efeee8',s={})=>({tone:BLANCO,teja:undefined,azotea:'#b9795c',zocalo:undefined,lados:Object.fromEntries('neso'.split('').map(k=>[k,k===calle?{b:'G2.2'+c}:{b:''}])),...s})
const modelo=(cp,bu,calle,s={},tejado={},vol={})=>casita(cp,F,bu,{tone:BLANCO,trim:'#e9e5d8',v:NOGAL,hoja:'mallorquina',p:NOGAL,lados:casa('V1.4',calle+'e'),...s,vol},tejado)
const CLARO={barro:'#d8b08c'},PARDO={barro:'#a98e74'}
modelo(5053,17393,'n',{tone:'#d6d8d4',v:'#4d8a5c'},{...CLARO,pilar:'#8a5f4a'})
modelo(5054,17395,'n',{},PARDO,{17394:garaje('n')})
modelo(5055,17397,'n',{tone:'#cb9068',zocalo:['#f3e8d2',.55,'mamposteria']},{...PARDO,pilar:'#b9ab94',grueso:.42},{17396:garaje('n')})
modelo(5056,17398,'n',{tone:'#93585a',zocalo:['#f3e8d2',.5,'mamposteria']},CLARO,{17399:garaje('n')})
modelo(5057,17401,'n',{tone:'#c08f8f',v:BLANCO},PARDO,{17400:garaje('n')})
modelo(5061,17412,'s',{reja:'blanco',lados:casa('R1.4','se'),zocalo:['#f3e8d2',.4,'mamposteria']},CLARO,{17411:garaje('s','#53575a')})
modelo(5062,17414,'s',{},CLARO,{17413:garaje('s')})
modelo(5064,17420,'s',{zocalo:['#a9a7a0',.45,'laja']},PARDO,{17418:garaje(''),17419:garaje('s')})
modelo(5066,17424,'s',{tone:'#c9b795'},PARDO,{17423:garaje('s','#8f3436')})
modelo(5020,17219,'n',{},CLARO,{17218:garaje('n')})
modelo(5021,17221,'n',{lados:casa('V1.4','ne',{porche:'H2.8#blanco'})},CLARO,{17220:garaje('n')})
modelo(5022,17222,'n',{lados:casa('V1.6','n')},PARDO)
modelo(5023,17225,'n',{tone:'#e6d7a8',reja:'blanco',lados:casa('R1.4','ne')},CLARO,{17224:garaje('n','#efeee8',{tone:'#e6d7a8'}),17223:garaje('')})
modelo(5024,17227,'n',{zocalo:['#f3e8d2',.5,'mamposteria']},PARDO,{17226:garaje('n')})
// Renovada en blanco, con cuerpo auxiliar moderno
finca(5058,F,{tone:'#f7f6f2',trim:'#e6e6e2',teja:'hip',tejas:[17402],caida:.2,barro:'#a98e74',v:'#eceeed',hoja:'vidrio',lados:casa('V1.6#blanco','ne',{d:'H1.8#blanco'}),
 vol:{17403:{azotea:'#d9d7d0',lados:{n:{b:'P1#blanco'}}},17404:{azotea:'#d9d7d0',lados:{o:{b:'H2.2#blanco'},n:{b:''},s:{b:''},e:{b:''}}}}})
// Dos plantas con buganvilla y terraza de balaustres
finca(5063,F,{tone:BLANCO,trim:'#e9e5d8',teja:'hip',tejas:[17416],caida:.2,barro:'#a98e74',v:NOGAL,hoja:'mallorquina',lados:casa('V1.4','se'),vol:{17415:garaje(''),17417:garaje('s','#d8d7d0')}})
finca(5065,F,{tone:BLANCO,trim:'#e9e5d8',teja:'hip',tejas:[17422],caida:.2,barro:'#b0957a',v:'#4a3127',hoja:'mallorquina',lados:casa('V1.5','se',{d:'P1#blanco'}),vol:{17421:garaje('s')}})
finca(5018,F,{tone:'#e9e8e2',trim:'#dcd9ce',teja:'ridge',tejas:[17213],caida:.16,barro:'#a98e74',v:NOGAL,lados:casa('V1.1','e'),vol:{17214:{azotea:'#c9c5ba',lados:{e:{b:'P.9#8a5a3a'},n:{b:''},s:{b:''},o:{b:''}}}}})
finca(5019,F,{tone:'#efeee8',trim:'#ddd6c6',teja:'hip',tejas:[17216],caida:.2,barro:'#b9957a',v:'#8fa19a',hoja:'vidrio',baranda:'barras',hierro:'blanco',
 lados:casa('V1.6','n',{alta:'V1.5'}),vol:{17216:{lados:{...casa('V1.6','',{alta:'V1.5'}),n:{b:'~H2.2 P1',a:'~Q2.6',extra:{dado:['#c9b89c',2.6,'mamposteria']}}}},17217:garaje('e'),17215:garaje('n')}})
finca(5059,F,{tone:'#d39c78',trim:'#e3d3b9',teja:'hip',tejas:[17406],caida:.2,barro:'#d3a684',v:BLANCO,reja:'blanco',zocalo:['#e6dcc6',.5,'laja'],lados:casa('R1.4','ne',{porche:'W3'}),vol:{17405:garaje('n','#d9d7d0',{tone:'#d39c78'})}})

// ── Cervantes, acera norte, y Romerets ──
finca(5011,F,{tone:'#dcc79a',trim:'#c9ae7c',obra:'ladrillo',teja:'hip',tejas:[17196,17197,17198],caida:.17,barro:'#a98468',v:BLANCO,hoja:'mallorquina',
 lados:casa('V1.4','s',{porche:'W3.4',alta:'V1.2'}),vol:{17198:{lados:{e:{b:'S3.4#blanco'},n:{b:''},s:{b:''},o:{b:''}}}}})
finca(5012,F,{tone:'#f6f5f1',trim:'#e3e2dd',teja:'hip',tejas:[17199],caida:.16,barro:'#dc9d7a',v:'#3f4448',hoja:'persiana',lados:casa('V1.5','s',{porche:'W3.2'}),
 vol:{17200:{azotea:'#dedcd5',lados:{e:{b:'V1.6 V.7x.9'},s:{b:'H1.8#3f4448'},n:{b:'V1'}}},17201:{azotea:'#dedcd5',lados:{s:{b:'P1#gris'},n:{b:''},e:{b:''},o:{b:''}}}}})
finca(5013,F,{tone:'#dfe2c8',trim:'#ece9d8',teja:'hip',tejas:[17202,17203,17204],caida:.18,barro:'#cf8f72',v:'granate',hoja:'mallorquina',lados:casa('V1.4','s',{porche:'W3'})})
finca(5015,F,{tone:'#d8a53f',trim:'#e6bd62',teja:'ridge',caida:.2,barro:'#d2b48e',v:NOGAL,hoja:'media',lados:casa('V1.4','s',{porche:'W3.4',alta:'V1.3'})})
finca(5016,F,{tone:BLANCO,trim:'#e9e5d8',teja:'ridge',tejas:[17209],caida:.2,barro:'#d99f7a',v:NOGAL,lados:casa('V1.4','s',{alta:'V1.2'}),
 vol:{17206:{teja:undefined,lados:{s:{b:'W2.4'},e:{b:'N2.6'}}},17207:{lados:{s:{b:'P1'},n:{b:''},e:{b:''},o:{b:''}}}},salta:[17208]})
marquesina(5016,F,[17208],{losa:'#8a8d8b',poste:'#5d625f'})
finca(5051,F,{tone:'#f0dfa4',trim:'#f6eccb',teja:'hip',tejas:[17392],caida:.2,barro:'#b0957a',v:BLANCO,hoja:'persiana',baranda:'balaustre',hierro:'blanco',
 lados:{...casa('V1.4','n',{alta:'V1.2'}),s:{b:'~W3.2',a:'V1.2 V1.2 T3.4'}},vol:{17391:{teja:'alero',lados:{s:{b:'~N2.6'},e:{b:''},o:{b:''}}}},salta:[17390]})
marquesina(5051,F,[17390],{losa:'#a5745a',poste:'#8a5f45'})

// ── Albacete, Ametlers y Jaume I (-3,4) ──
finca(5025,F,{tone:'#f7f6f2',trim:'#eceae2',azotea:'#d9d5ca',v:NOGAL,hoja:'mallorquina',baranda:'balaustre',hierro:'blanco',arco:.8,hondo:1.8,
 remate:['ático',.45,undefined,'#f7f6f2'],lados:{n:{b:'~A2 V1.3',a:'T3.4 V1.3'},e:r=>({b:r.length>4?'A2.2 V1.2':'V1',a:r.length>4?'T3':'V1'}),s:{b:'V1.3 P1',a:'V1.3 V1'},o:r=>r.length>2?{b:'V1.2',a:'V1.1'}:{b:'',a:''}},
 vol:{17228:garaje('n','#efeee8',{azotea:'#d9d5ca'}),17230:{lados:{e:{a:['','v.7']},n:{a:['','v.7']},s:{a:''},o:{a:''}}}}})
finca(5027,F,{tone:'#f5f3ec',trim:'#b5674c',teja:'hip',tejas:[17238],caida:.16,barro:'#c9a07e',v:NOGAL,baranda:'calado',hierro:'#c98a72',hondo:2,
 lados:{e:r=>r.length>6?{b:'~W3.4',a:'~T4.2'}:{b:'V1.2',a:''},n:{b:'V1.3 P1 V1.3',a:'V1.3 V1.3'},s:{b:'V1.3 V1.3',a:'V1.3 V1.3'},o:r=>r.length>2?{b:'V1.1',a:'V1.1'}:{b:'',a:''}},
 vol:{17239:{lados:{o:{b:'G2.4#blanco'},n:{b:''},s:{b:''}}}}})
finca(5028,F,{tone:'#f7f6f2',trim:'#eceae2',azotea:'#d6d1c4',v:NOGAL,hoja:'mallorquina',remate:['ático',.4,undefined,'#f7f6f2'],zocalo:['#f3e8d2',.4,'mamposteria'],lados:casa('V1.4','e',{porche:'W3'}),
 vol:{17242:{lados:{e:{b:'~W3.2'},s:{b:'N1.6'},n:{b:'N1.6'}}},17243:{lados:{e:{b:'P1'},n:{b:''},s:{b:''},o:{b:''}}}}})
finca(5060,F,{tone:'#f6f6f4',trim:'#dfe0de',azotea:'#c4c6c6',v:'#3f4448',hoja:'vidrio',liso:true,baranda:'mate',hierro:'#cfd6d6',pared:'#f1f1ee',
 lados:{n:'V1.6x1',o:r=>r.length>3?{b:'V1.2',a:'V1.6x1'}:{b:'',a:''},e:r=>({b:'',a:'H3 H1.4'}),s:{b:'H2.6',a:'V1.6x1'}},
 vol:{17410:{tone:'#8f9292',azotea:'#a3a6a6',lados:{e:{b:'~H3.2 P1.4#8f4034'},s:{b:'H2.4'},n:{b:'V1.6x1'}}},17408:{tone:'#8f9292',lados:{o:{b:'V1.6x1'},n:{b:''}}}},salta:[17409]})
marquesina(5060,F,[17409],{losa:'#e4e4e0',poste:'#4a4e50'})
finca(5179,F,{tone:'#f7f5ee',trim:'#e9e2d2',teja:'hip',caida:.2,barro:'#dcb48e',v:'#7a3c2c',hoja:'mallorquina',lados:casa('V1.5','sn',{porche:'W2.8'}),vol:{18095:{lados:{e:{b:'~W3.2'},s:{b:'N1.8'},n:{b:'N1.8'}}}}})
finca(5181,F,{tone:'#f5f3ec',trim:'#e6dfcf',teja:'ridge',caida:.18,barro:'#c39f80',v:'#a0744c',hoja:'mallorquina',bajo:['#a87862',2.9,'ladrillo'],baranda:'barras',hierro:'#6b4a36',hondo:1.7,
 lados:{e:{b:'~W3.2 V1.3',a:'~T3 V1.3'},s:r=>({b:r.length>4?'W3 P1':'V1',a:r.length>4?'T3 V1':'V1'}),n:r=>({b:r.length>2?'V1.2':'',a:r.length>2?'V1.2':''}),o:r=>({b:r.length>2.4?'V1.3 P1':'',a:r.length>2.4?'V1.3':''})}})
finca(5182,F,{tone:'#f6f5f1',trim:'#e9e8e3',azotea:'#d9d6cc',v:'#d3d5d2',hoja:'vidrio',liso:true,remate:['ático',.6,2,'#f6f5f1'],
 lados:{n:r=>({b:'',a:r.length>4?'V.8x1.1 V.8x1.1':''}),o:{b:'V.8x1.1',a:'V.8x1.1'},s:r=>({b:r.length>6?'H2.4 P1 V.8x1.1':'P1',a:'V1.6x1.1 V1.6x1.1'}),e:r=>({b:r.length>6?'H2.4 V.8x1.1':'',a:r.length>3?'H2.2':''})}})

// ── Quatre Vents y Albacete (-4,4) ──
finca(5026,F,{tone:'#ecdfbd',trim:'#f3ead2',teja:'hip',tejas:[17233,17234,17235,17236,17237],caida:.18,barro:'#a98e74',v:NOGAL,lados:casa('V1.3','ens',{d:'A1.6#6b4430',porche:'A1.7#6b4430 A1.7#6b4430'}),
 vol:{17232:{azotea:'#b9795c',lados:{e:{b:'P1'},n:{b:''},s:{b:''},o:{b:''}}}}})
// Pareadas rosas: frontón y balcón blanco sobre columnas mirando a la calle
const rosa=[17279,17281,17282,17286,17284,17290,17294,17301,17292,17295,17306,17307,17311]
finca(5039,F,{tone:'#e6bfb2',trim:'blanco',marco:'blanco',teja:'hip',tejas:[...rosa,17309,17314],caida:.2,barro:'#a19a92',v:'blanco',hoja:'persiana',baranda:'tijera',hierro:'blanco',dentro:'#e6bfb2',hondo:1.5,azotea:'#b9958a',
 lados:casa('V1.4','o',{d:'D1#blanco',alta:'V1.2'}),
 vol:Object.fromEntries([17279,17281,17282,17286].map(b=>[b,{teja:'ridge',hilera:0,lados:{...casa('V1.4','',{alta:'V1.2'}),o:r=>r.length>3?{b:'W3',a:vanos('T',r,5)}:{b:'',a:''}}}]).concat(
  [17280,17285,17287,17289].map(b=>[b,{lados:{...casa(''),o:{b:'G2.4#blanco D1#blanco'}}}])))})
finca(5041,F,{tone:'#efe3c4',trim:'#f6eedb',teja:'hip',tejas:[17327,17332,17326,17330],caida:.18,barro:'#c9a07e',v:NOGAL,hoja:'media',lados:casa('V1.3','s',{alta:'V1.2'}),
 vol:{17328:{lados:{s:{b:'G2.3#5b3f33'},n:{b:'V1'}}},17329:{lados:{s:{b:'G2.3#5b3f33'},n:{b:'V1'}}},17326:{lados:{s:{b:'W2.8'}}},17330:{lados:{s:{b:'W2.8'}}}}})
finca(5042,F,{tone:'#c3a196',trim:'#efe6da',teja:'hip',caida:.17,barro:'#b99478',v:'blanco',hoja:'vidrio',zocalo:['#b7a48e',.7,'laja'],lados:casa('V1.3','n',{d:'P1#blanco',alta:'V1.2'}),
 vol:{17335:{lados:{n:{b:'S2.6#blanco'},o:{b:''}}},17338:{lados:{n:{b:'S2.4#blanco'},o:{b:''}}},17337:{lados:{n:{b:'P1#blanco'},o:{b:''}}},17339:{lados:{n:{b:'S2.4#blanco'},e:{b:'v.7 v.7'},s:{b:''}}}}})
finca(5050,F,{tone:'#c4a570',trim:'#efe0b8',marco:'#efe0b8',franja:'#efe0b8',teja:'hip',tejas:[17372,17375,17378,17381,17385,17389],caida:.2,barro:'#8f9194',cubre:'pizarra',v:'blanco',hoja:'persiana',zocalo:['#6d6a66',.6],
 azotea:'#a9a49a',baranda:'balaustre',hierro:'#efe0b8',lados:casa('V1.4','s',{d:'D1#blanco',alta:'V1.2'}),
 vol:cada([17374,17377,17380,17383,17387,17388],{teja:'alero',lados:{s:{b:'N2.6'},e:{b:'~N2.4'},n:{b:''},o:{b:'N2.4'}}})})

// Ferrandis Salvador 52. La casa de 2017 ya no está en la ortofoto actual: es un
// solar. Sigue en el plano del Catastro y retirarla toca datos comunes.
finca(5277,F,{tone:'#f4f1e8',trim:'#e9e5d8',teja:'ridge',tejas:[18578],caida:.15,barro:'#c9a07e',v:NOGAL,hoja:'mallorquina',azotea:'#c9c5ba',lados:casa('V1.5','s'),
 vol:{18577:{lados:{s:{b:'G2.4'},n:{b:''},e:{b:'P1'},o:{b:''}}},18580:{teja:'alero',lados:casa('')},18581:{teja:'alero',lados:casa('V1.2','e')}},salta:[18579]})
marquesina(5277,F,[18579],{losa:'#b9b8b2',poste:'#c9c8c2'})
