import {finca} from './obra.js'
// Casilla -2,3 · Castell de Miravet, camino interior entre Jaume I y
// Ferrandis Salvador, y torres del fondo.
const F='Catastro, foto de fachada de abril de 2017, y ortofoto PNOA de 2024'
const blanca={tone:'#f2f0e9',trim:'#dcd9d0',v:'blanco',hoja:'persiana'}

finca(5452,F,{tone:'#bd5f57',trim:'#cf7a70',b:'R1.7x1.6#blanco A1.5#blanco R1.7x1.6#blanco',bp:'~V1.6#blanco H1.8#blanco',reja:'blanco',hoja:'media',v:'blanco',liso:true,remate:['ático',.587],azotea:'#c98a72',aire:1.6})
finca(5453,F,{tone:'#ecdfb9',trim:'#b8604a',b:'V1.2x1.4#blanco H2.2#blanco V1.2x1.4#blanco',bp:'~V1.4#blanco H1.8#blanco',marco:'#b8604a',hoja:'media',v:'blanco',teja:'hip',caida:.16,alero:.613,barro:'#d9ac7c',zocalo:['#b5a78d',.9,'mamposteria'],vol:{19409:{b:'',bp:'~N1.8'},19411:{bp:'~N3',b:'N4'}}})
finca(5454,F,{...blanca,b:'O2.8#nogal _1 O2.8#nogal',a:'V1.7#nogal B3.2#nogal',bp:'~V1.5#nogal',ap:'~V1.4#nogal',hoja:'mallorquina',v:'#b1763c',baranda:'liston',hierro:'blanco',teja:'ridge',caida:.17,alero:.487,barro:'#e3ddd2',zocalo:['#b3a58c',.9,'mamposteria']})
finca(5455,'Catastro, foto de fachada de abril de 2020, y ortofoto PNOA de 2024',{tone:'#d8c9ad',trim:'#c7b799',b:'L3.4x1.9#a59683 H4.6#pardo',a:'L3.4x1.7#a59683 H4.6#pardo',bp:'~H2.8#pardo',ap:'~H2.4#pardo',hoja:'vidrio',v:'#5b4c3f',liso:true,obra:'sillar',azotea:'#c9c2b4',remate:['ático',.387],bajos:{b:'~H3.6#pardo',bp:'~H3#pardo',remate:undefined}})

finca(5270,F,{...blanca,mira:270,b:'V1.9#nogal v.6x1.2 P2.2#nogal V2.2#nogal',bb:'~V1.7#nogal',bp:'~V1.6#nogal P1',hoja:'mallorquina',v:'#6e4630',reja:'negro',teja:'hip',caida:.15,alero:.587,barro:'#c79373',zocalo:['#c3b699',.8,'mamposteria'],bajos:{b:'V1.6#nogal'}})
finca(5271,F,{tone:'#edebe5',trim:'#f7f6f1',b:'V2#claro H1.8#claro',a:'V1.8#claro V1.6#claro',bp:'~V1.7#claro',ap:'~V1.5#claro',marco:'#fbfaf6',liso:true,azotea:'#d9d6cd',visera:[.313,.287,'#f7f6f1'],vol:{18549:{b:'S3',bp:'~N2.4'},18553:{b:'W3.6',bp:'~N2.8',visera:[.313,.413,'#f7f6f1']}}})
finca(5272,F,{tone:'#f1f1ee',trim:'#d5d6d4',b:'G2.4#aluminio G2.2#aluminio P1.1#nogal V2.6#humo',a:'T3.6 T4.4',bp:'~V2#humo',ap:'~V1.8#humo',baranda:'liston',hierro:'#9ea4a7',dentro:'#f1f1ee',hondo:1.613,liso:true,remate:['ático',.487],azotea:'#c9cac6',bajos:{b:'~N3.4',remate:undefined}})
finca(5273,F,{tone:'#f3f1ec',trim:'#f7f5ef',b:'V1.9x1.5#blanco V1.9x1.5#blanco',bp:'~V1.6#blanco P1#nogal',liso:true,remate:['ático',.713],azotea:'#cfa384',extra:{},vol:{18561:{b:'N3.4',teja:'hip',caida:.12,alero:.387,barro:'#a97f66',remate:undefined},18567:{teja:'ridge',caida:.14,alero:.387,barro:'#c39175',remate:undefined},18563:{teja:'hip',caida:.12,alero:.313,barro:'#c39175',remate:undefined}}})
// Aparcamiento y pista de la comunidad: dos naves abiertas con teja.
finca(5274,F,{...blanca,b:'V1.3#blanco P1#verde',bp:'~V1.3#blanco',teja:'ridge',caida:.17,alero:.413,barro:'#c98f6d',cocheras:{18568:{chapa:'#c98f6d',postes:'#f5f3ec',paso:4.4,top:2.713,tilt:0},18570:{chapa:'#c98f6d',postes:'#f5f3ec',paso:4.4,top:2.713,tilt:0}}})
finca(5281,'Ortofoto PNOA de 2024',{...blanca,b:'P.9#verde',bp:'v.5',liso:true,azotea:'#cfccc3'})
finca(5278,F,{tone:'#c49a5c',trim:'#4f7f5b',obra:'ladrillo',b:'L3.6#granate _1 V1.6#granate',bp:'~V1.8#granate P1#granate',hoja:'mallorquina',v:'#6f2b31',liso:true,visera:[.513,.787,'#4d8059'],azotea:'#8fa48f',cocheras:{18583:{chapa:'#d9dad7',postes:'#c9ccca',paso:4.6}}})

// Cuatro torres de ladrillo de 1973. Testeros con dos tiras de ventanas sobre
// fondo crema y, a los otros dos lados, terrazas con estructura metálica.
const crema='#ddd3b4',hueso='#efeade'
const testero={a:'V1.1#blanco@.33 V1.1#blanco@.64',b:'V1.1#blanco@.33 V1.1#blanco@.64',extra:{strips:[[.33,1.213,crema],[.64,1.213,crema]]}}
const terrazas=(lado)=>({a:lado?'T4.4@.74 V1.9#blanco@.17':'T4.4@.26 V1.9#blanco@.83',b:lado?'N4@.74 V1.9#blanco@.17':'N4@.26 V1.9#blanco@.83',extra:{strips:[[lado?.17:.83,2.613,crema]],friezes:[[lado?.4:.6,1.113,3.213,30.6,'calado']]}})
const oeste=[18619,18620,18622,18624],este=[18630,18621,18623,18625],nucleo=[18626,18627,18628,18629],vol={},caras={}
for(const bu of oeste){caras[bu+'/2']=testero;caras[bu+'/0']=terrazas(1);caras[bu+'/4']=terrazas(0)}
for(const [bu,n]of [[18630,10],[18621,9],[18623,9],[18625,9]]){caras[bu+'/0']=terrazas(0);caras[bu+'/'+n]=terrazas(1)}
for(const bu of este)vol[bu]={ap:'~V1.2#blanco'}
for(const bu of nucleo)vol[bu]={ap:'',bp:'',tone:hueso,obra:undefined}
for(let bu=18603;bu<=18618;bu++)vol[bu]={tone:hueso,obra:undefined,a:'T2.2',ap:'T3',b:'N2',bp:'N2',liso:true,hondo:1.2}
const sheds={}
for(const bu of [18585,18586,18587,18588,18589,18590,18591,18592,18593,18594,18595,18596,18597,18598,18599,18600,18601,18602,18631])sheds[bu]={paso:4.9,chapa:'#55534f',postes:'#8b8d8b',top:2.313}
finca(5279,F,{tone:'#ad5b42',trim:crema,obra:'ladrillo',b:'~V1.2#blanco',a:'~V1.2#blanco',bp:'~V1.2#blanco',ap:'~V1.2#blanco',baranda:'barras',hierro:crema,dentro:hueso,hondo:1.413,liso:true,azotea:'#c0a893',caras,
 vol:{...vol,18632:{tone:'#f0ece0',obra:undefined,b:'P1#blanco V1.4#blanco',bp:'~V1.3#blanco',teja:'hip',caida:.16,alero:.387}},cocheras:sheds})
