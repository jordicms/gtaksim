import {resto,F} from './taller.js'
// Calle ya medida por otra zona: aquí solo van los cuerpos de detrás, con su tono.
const T='Tono y altura de la fachada medida de la finca, y cubierta de la ortofoto PNOA. Traseras estimadas'
const NEGRO='#2c2a28'

// ── Casas del casco con la fachada sin medir
// Estatut 31: planta baja rojiza con zócalo de piedra y pretil con pináculos.
resto(5541,F,{tone:'#b8786c',trim:'#ece6da',b:'R2 P1#4a4038',reja:NEGRO,v:'nogal',zocalo:['#b3a392',1,'laja'],remate:['ático',.6,1]})
// Casa estrecha blanca de cinco plantas: ventanales oscuros en esquina.
resto(5631,F,{tone:'#e5ded2',trim:'#fcfaf2',aa:'V2.4#35332f',a:'V2.4#35332f',hoja:'media'})
// Casa de cuatro plantas color teja, con balcones de hierro y el restaurante abajo.
resto(5785,F,{tone:'#b5583c',trim:'#ecd9b4',b:'E3.4#2f3030',a:'B2.6',puerta:'persiana',bw:1.9,marcoBajo:'#3a332c',marco:'#f0e2c4',hierro:NEGRO,bb:'G2.4 P1#6b4a36',aa:'V1.2 V1.2',alero:.35,
 tejas:[20662],vol:{20663:{tone:'#ece4d4'},20666:{tone:'#ece4d4'},20665:{tone:'#ece4d4'}}})
resto(5814,F,{tone:'#d7cdb5',trim:'#e4d7b3',b:'P1.1#8a5a32 D1.1#b5342f P.9#8a5a32',a:['','T2.8'],bb:'P1#8a5a32',aa:['','T2.4'],hierro:NEGRO,v:'#8a5a32',tejas:[20771]})
resto(5834,F,{tone:'#cbc5bd',trim:'#e2ded1',bb:'P1',aa:'~V1.3',hoja:'media'})
// Fachada ocre con recercados blancos, bajo de piedra y garaje oscuro.
resto(5950,F,{tone:'#c98a50',trim:'#f4f0e6',b:'S1.74#4a2f25@.274 S.8#4a2f25@.49 S1.74#4a2f25@.71',a:'B1.74@.274 B1.74@.71',bajo:['#c3b39b',3.05,'piedra'],marco:'#f4f0e6',marcoBajo:'#c3b39b',puerta:'media',hoja:'media',hierro:NEGRO,aa:'~V1.3',alero:.45,
 tejas:[21326,21327],vol:{21326:{barro:'#c08a62'},21324:{tone:'#ece4d4'},21323:{tone:'#ece4d4'}}})
// Casa granate con balcones de vidrio y su comercio.
resto(5957,F,{tone:'#8f3b3f',trim:'#8f3b3f',b:'P.85#5c4a40@.075 V1.2@.29 H1.9@.71',a:'B1.9@.29 B1.9@.71',puerta:'persiana',v:'#5f5d57',marcoBajo:'#ffffff',baranda:'mate',hierro:'#a9cfc8',alero:.4,aa:'~V1.2',
 tejas:[21351],vol:{21351:{tone:'#ece4d4'},21352:{alero:.4}}})
resto(5983,F,{tone:'#d09c38',trim:'#ecd08f',b:'A1.5#2c2a28 R1.4',a:'B1.9@.3',reja:NEGRO,hierro:NEGRO,zocalo:['#c0902f',.7],alero:.35,tejas:[21450]})
resto(5984,F,{tone:'#f1efe8',trim:'#ffffff',b:'N1.7#3b3f45 R1.2',a:'M2.9',bajo:['#8d9aa5',3.05],mirador:'#f7f6f2',luz:'persiana',reja:'#4a5058',remate:['balaustre',.8,1],aa:'~V1.2'})
resto(5733,F,{tone:'#dc9180',trim:'#bdb5a8',alto:3.2,franja:'#c6b8ae'})
resto(5748,F,{tone:'#cc8060',trim:'#d6c9b3',obra:'ladrillo',alto:3.21,remate:['barras',.79,5,'#665852']})
resto(5749,F,{tone:'#d98966',trim:'#da906e',obra:'vertical',alto:3.213,remate:['barras',.6,6,'#bc896d']})
resto(5790,F,{tone:'#ab7457',trim:'#eee2c9',obra:'ladrillo',v:'#efe6cf',remate:['barras',.8,6,NEGRO]})
resto(6030,F,{tone:'#eee6d4',trim:'#f9f2de',v:NEGRO})
resto(6044,F,{tone:'#dcc3b1',trim:'#fffcf4',obra:'sillar'})

// ── Bloques grandes
resto(5072,T,{tone:'#d8d2c6',trim:'#f4f3ee',vuela:'~V2.2',mirador:'#f4f3ee',hoja:'media',bp:''})
resto(5198,T,{tone:'#e9e1d2',trim:'#f0ede5',aa:'~V1.4',a:'~V1.4'})
resto(5201,T,{tone:'#f5f2ea',trim:'#ffffff',alto:3.2,a:'~H1.7',aa:'~H1.7'})
resto(5317,T,{tone:'#d7a37d',trim:'#a5503c',alto:3.16,a:'~V1.5',aa:'~V1.5'})
resto(5318,T,{tone:'#c4764c',trim:'#ece2cf',obra:'ladrillo',alto:3.17})
resto(5324,T,{tone:'#d9d3e0',trim:'#87849c',alto:3.15})
resto(5325,T,{tone:'#c4a07a',trim:'#efe4cb',alto:3.18})
resto(5326,T,{tone:'#dfdcd5',trim:'#f5f3ed',alto:3.14})
resto(5413,T,{tone:'#efe6cf',trim:'#f7f3e8',alto:3.2,baranda:'mate',hierro:'#a9cfc8'})
resto(1318,T,{tone:'#d6cfc0',trim:'#e4dfd2',alto:2.98,baranda:'mate',hierro:'#a9c8c4',hoja:'vidrio',v:'plomo',
 b:'~H2',bb:'~H2',a:'~T4.6',aa:'~T4.6',vol:{1126:{tone:'#b9b5ab',b:'',bb:''}}})
// Hotel Trinimar: terrazas corridas en las dos caras largas y testeros claros.
resto(4236,'Catastro, foto de fachada, y ortofoto PNOA. Reparto de terrazas estimado',{tone:'#ebe1c6',trim:'#f8f3e4',losa:'#f8f3e4',b:'~H2.6',bb:'~H2.4',a:'~T3.2',aa:'~T3.2',bp:'~H2',ap:'~T3',hueco:.8,aire:.5,
 dentro:'#e6d3a6',v:'#d8b979',baranda:'barras',hierro:'#f4efe0',remate:['ático',.6,5],
 vol:{13383:{tone:'#ded8cb',b:'',bb:'',bp:''},13379:{tone:'#f3efe4',b:'P1 V1.2',bb:'V1.2'},13380:{b:'',bb:'',bp:''},13391:{b:'',bb:''},13392:{b:'',bb:'~H2.4'}}})
// Bloque de la esquina de Ferran el Catòlic: locales abajo y cuatro plantas de viviendas.
resto(5586,F,{tone:'#d2c8b5',trim:'#f1ebde',a:'~V1.4 V1.1',aa:'~V1.4 V1.1',hoja:'vidrio',v:'#2f5557',franja:'#f1ebde',baranda:'balaustre',hierro:'blanco',teja:'alero',vueloAlero:.5,
 bp:'~V1.2 P1',vol:{19929:{teja:undefined}}})
resto(5587,F,{tone:'#cf9f78',trim:'#e8d8ba',obra:'ladrillo',a:'B4.4 V2.2',aa:'B4.4 V2.2',puerta:'media',baranda:'mate',hierro:'#4d5f72'})
resto(6070,F,{tone:'#885439',trim:'#ebd2b7',obra:'ladrillo',b:'~G2.6#8d8a84 V1.3',bb:'~G2.6#8d8a84 V1.3',a:'~V1.4',aa:'~V1.4',vuela:'~V1.4',franja:'#ebd2b7',bajo:['#e3d3b4',3.05]})

// ── Cuerpos traseros del casco
resto(5552,T,{tone:'#ebc58b',trim:'#a5553f'})
resto(5562,T,{tone:'#f9f5eb',trim:'#f9f7f1',alto:3.2,v:'#4a4d4f',teja:'hip',tejas:[19860]})
resto(5585,T,{tone:'#e6cfae',trim:'#eee2c9'})
resto(5588,T,{tone:'#e8c599',trim:'#dcd1c2'})
resto(5601,T,{tone:'#b95046',trim:'#ffefdc'})
resto(5602,T,{tone:'#f3efe4',trim:'#f1eee8',vol:{19975:{bp:'',bb:'',b:''}}})
resto(5604,T,{tone:'#f0d7b8',trim:'#fffdf7'})
resto(5629,T,{tone:'#f7f3e8',trim:'#fffcf4'})
resto(5630,T,{tone:'#af3f42',trim:'#fcfaf2',tejas:[20063]})
resto(5640,T,{tone:'#e7e6e1',trim:'#faf9f1',v:'#3b3f42',a:'~V1.4',aa:'~V1.4'})
resto(5743,T,{tone:'#f6efdb',trim:'#efe6d5',alto:3.15,v:'#2f3f3a'})
resto(5759,T,{tone:'#aa6d52',trim:'#f1cd7a',obra:'ladrillo'})
resto(5760,T,{tone:'#965945',trim:'#f1e4ce',obra:'ladrillo',vuela:'~V1.4'})
resto(5763,T,{tone:'#f9f6ec',trim:'#f5efdf'})
resto(5767,T,{tone:'#f9f4e7',trim:'#f9f4e7',tejas:[20618]})
resto(5787,T,{tone:'#f4e3bf',trim:'#fcfaf2',b:'G2.4#6b4a36 P1#6b4a36 V1.1',a:'~B1.5',aa:'~V1.1',tejas:[20676,20681,20682]})
resto(5789,T,{tone:'#d9d4cd',trim:'#ebeae3'})
resto(5800,T,{tone:'#c57860',trim:'#794635',tejas:[20728]})
resto(5801,T,{tone:'#e0d3bd',trim:'#f3ecdd'})
resto(5808,T,{tone:'#f3efe6',trim:'#fffcfb'})
resto(5827,T,{tone:'#eceae4',trim:'#e9e9e8',tejas:[20803]})
resto(5841,T,{tone:'#f2bb6b',trim:'#fffefa',tejas:[20860]})
resto(5846,T,{tone:'#b3aa9c',trim:'#cfc8ba',alto:3.25,b:'~V1.2',bb:'~V1.2'})
resto(5916,T,{tone:'#ebc6a9',trim:'#f4ecdf',tejas:[21214]})
resto(5931,T,{tone:'#ecefee',trim:'#e9d8bd'})
resto(5935,T,{tone:'#e7d09e',trim:'#fcfaf2'})
resto(5938,T,{tone:'#fcfaf2',trim:'#f4efdf'})
resto(5949,T,{tone:'#e8e4db',trim:'#fffaf1'})
resto(5958,T,{tone:'#f1dda7',trim:'#f7f3e8',tejas:[21356]})
resto(5961,T,{tone:'#e7d0ac',trim:'#eee8dd',obra:'ladrillo'})
resto(5985,T,{tone:'#fbf2da',trim:'#fffcf4'})
resto(5986,T,{tone:'#b76849',trim:'#f2e7d6',obra:'ladrillo'})
resto(6036,T,{tone:'#cda580',trim:'#f2e7d6'})
resto(6048,T,{tone:'#dfb376',trim:'#fff3db'})
resto(6088,T,{tone:'#e3d6c1',trim:'#504236',a:'~V1.5',aa:'~V1.5'})
resto(6112,T,{tone:'#f8f7f5',trim:'#fffefa',a:'~V1.4',aa:'~V1.4'})

// ── Fuera del casco
resto(185,T,{tone:'#e6d3a4',trim:'#f5f3ec',v:'nogal',hoja:'mallorquina',tejas:[3429,3430]})
resto(702,F,{tone:'#f6f5f1',trim:'#efe8d8',v:'nogal',caida:.1,tejas:[3647]})
resto(1276,T,{tone:'#fbfaf3',trim:'#fbfaf3',bp:'~H2 P1'})
resto(3629,F,{tone:'#c09182',trim:'#7d2f35',obra:'ladrillo',b:'~V1.4 P1',bb:'~V1.4',teja:'hip',tejas:[9383]})
resto(216,F,{tone:'#d3ad8c',trim:'#b9a08c',b:'~V1.6',bb:'~V1.6',teja:'hip',tejas:[3477,3480,3481,3485]})
