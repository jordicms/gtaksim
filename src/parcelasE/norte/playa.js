import {finca} from './taller.js'
// Casilla -1,7 · villas de Ferrandis Salvador, entre la avenida y la playa.
const F='Catastro, foto de fachada, y ortofoto PNOA'

finca(4877,F,{mira:270,tone:'#e2d6c1',trim:'#eceae4',b:'R1.4x1.1#blanco P1#carbon R1.4x1.1#blanco',bb:'~H2.4#blanco',bp:'~V1.3x1.1#blanco',a:'~V1.15x1.5#blanco',aa:'T4.4 V1.3#blanco',ap:'~V1.1x1.3#blanco',reja:'blanco',hoja:'persiana',hierro:'blanco',hondo:1.6,peto:.3,teja:'ridge',caida:.12,alero:.75,barro:'#e2e0db',
 vol:{16621:{b:'S2.6#blanco',bb:'S2.6#blanco',bp:'V1#blanco',teja:undefined,azotea:'#e5e3dc'}}})
// Hormigón visto con dos cilindros terracota, el de la entrada y el de la escalera
finca(4876,F,{mira:270,tone:'#a9a49c',trim:'#bdb9b1',b:'V2.4x1.7#blanco P1#blanco V1x1.6#blanco',bb:'~H2.6#blanco',bp:'~V1.3x1.2#blanco',a:'v.6x1.4 V1.9x1#blanco V1x1#blanco',aa:'~H2.4#blanco',ap:'~V1.2x1.1#blanco',hoja:'persiana',liso:true,azotea:'#eceae5',remate:['ático',.4,1,'#a9a49c'],
 vol:{16618:{tone:'#cc8750',a:'',b:'',aa:'',ap:'',bb:'',bp:'',remate:['ático',.5,1,'#cc8750']},16620:{remate:['barras',.9,1,'blanco']}}})
finca(4871,F,{mira:270,tone:'#f0ede6',trim:'#dfd9cc',b:'~R1.5x1.5#negro',bb:'~H2.2#nogal',bp:'~R1.3x1.3#negro',a:'R1.7x1.7#negro _1.4 R1.6x1.6#negro',aa:'~V1.4x1.5#nogal',ap:'~R1.2x1.4#negro',reja:'negro',hoja:'media',teja:'hip',caida:.2,alero:.95,barro:'#b8bcaa',liso:false,
 vol:{16603:{b:'~R1.4x1.3#negro P1.2#nogal',bb:'~H2.4#nogal',barro:'#c4c0aa',caida:.13,alero:.7}}})
finca(4878,F,{mira:270,tone:'#f1f0ec',trim:'#e5e2da',b:'~V1.3x1.1#pardo',bb:'~H2.4#pardo',bp:'~V1.3x1.2#pardo P1#pardo',a:'v.7',aa:'V1.5x1.3#pardo T4',ap:'~V1.2x1.2#pardo',hoja:'mallorquina',hierro:'blanco',hondo:1.7,peto:.2,teja:'hip',caida:.13,alero:.7,barro:'#ada297',
 vol:{16625:{b:'S2.4#gris',bb:'~V1.2#gris',teja:undefined,azotea:'#d9d6ce'},16626:{b:'N3.3#6d675f',bb:'N3.2#6d675f',bp:'N3.2#6d675f',teja:'hip',caida:.24},16627:{b:'',bb:'N3.1#6d675f',bp:'N3#6d675f',teja:'hip',caida:.2}}})
// Muro curvo claro con cuatro huecos cuadrados arriba y paño de travertino abajo
finca(4880,F,{mira:270,tone:'#dcdfda',trim:'#cfd1cb',b:'',bb:'~H3.2#carbon',bp:'~V1.4#carbon P1#carbon',a:'v.45x.45',aa:'~H2.8#carbon',ap:'~V1.4x1.1#carbon',hoja:'vidrio',v:'carbon',liso:true,azotea:'#c9c8c1',remate:['ático',.45,1,'#dcdfda'],
 vol:{16629:{tone:'#bba27e',obra:'sillar',remate:['barras',.85,1,'#b9bdbd'],azotea:'#bdb6a8'},16631:{b:'~H3.4#carbon',bb:'~H3.4#carbon',remate:['mate',.95,1,'#cfe0e2']}}})
