import {finca} from './taller.js'
import {torre,marquesina} from './torres.js'
// Casilla -2,5 · Frares, Castell Sufera, Lluís Vives y Sant Pasqual.
// Las cuatro villas de Frares 4991 siguen en src/fraresHomes.js.
const F='Catastro, foto de fachada, y ortofoto PNOA'
const t=o=>(o??={},{...o})
const terr=(ids,o={})=>Object.fromEntries(ids.map(i=>[i,t(o)]))
const tira=(t,w,c,name,lo,hi)=>[t,w,c,name,lo,hi]

// Torre crema con tiras de ladrillo oscuro entre las ventanas
torre(4980,F,{tone:'#e6dabb',trim:'#efe6cd',b:'~N2.4#4f4a42',a:'~V1.15x1.15#blanco',aire:1.5,hoja:['persiana','media'],hierro:'#4b4640',peto:.32,hondo:1.9,dentro:'#efe5c8',azotea:'#b87a58',liso:false,
 terrazas:terr([16944,16945,16946,16950,16951]),cerradas:[3,5,6,9],
 marquesinas:{16941:marquesina('#a5583d'),16942:marquesina('#a5583d'),16943:marquesina('#a5583d')},
 cada:(v,r)=>[16947,16949].includes(v.bu)&&r.length>4?{extra:{ownTerraces:true,strips:Array.from({length:Math.max(1,Math.round(r.length/3.4))},(_,k,n=Math.max(1,Math.round(r.length/3.4)))=>tira((k+.5)/n,1.5,'#6d4a3c','ladrillo',1,v.levels))}}:undefined})
finca(4981,F,{tone:'#f4f3ef',trim:'#ebe8e1',b:'V1.6x1.1#5a3d30 V1.4x1.1#5a3d30',bb:'~V1.4x1.1#5a3d30',bp:'~V1.4x1.1#5a3d30 P1#5a3d30',hoja:'persiana',v:'#5a3d30',teja:'ridge',caida:.2,alero:.75,barro:'#e2a07c',
 vol:{16953:{b:'V1.3x1#5a3d30 N3.6#6a5f53 V1.3x1#5a3d30',bb:'N3#6a5f53'}}})
// Bloque en diente de sierra, de hormigón beige, con celosías y terrazas en punta
torre(4983,F,{tone:'#cbbd9d',trim:'#d6c9ab',b:'~N1.9#5b554b',a:'V1.25x1.25#blanco',aire:.9,hoja:['persiana','media'],hierro:'#4d4640',hondo:1.5,dentro:'#d9c48f',peto:.24,azotea:'#b57a5e',
 terrazas:terr([16957,16958,16960,16961,16962]),marquesinas:{16956:marquesina('#a5583d')},
 cada:(v,r,m)=>v.bu!==16959?undefined:r.edges[0]>=49&&r.edges[0]<=60&&r.length>1.7?{a:'T'+(r.length-.34).toFixed(2),hondo:1.7,hoja:'media'}:
   m==='NO'&&r.length>2.4?{a:'V.55x1.1#blanco@.86',extra:{ownTerraces:true,strips:[tira(.4,r.length*.6,'#b8a884','celosia',1,6)]}}:undefined})
finca(4994,F,{tone:'#f3f1ec',trim:'#5f7f9c',b:'R2.3x1.6#blanco S2.6#6e7a80',bb:'~R2x1.5#blanco',bp:'~V1.4x1.2#blanco P1',reja:'claro',hoja:'persiana',remate:['ático',.42,1,'#5f7f9c'],extra:{eave:.55},azotea:'#b9b3a8'})
// Los Ángeles: salmón con impostas blancas, esquina curva y pórtico en la azotea
torre(5097,F,{tone:'#dfae80',trim:'#f1e3cd',b:'~N2.2#5f564c',a:'~V1.15x1.1#blanco',aire:1.25,hoja:['persiana','media'],hierro:'blanco',baranda:'barras',hondo:1.6,peto:.14,dentro:'#e7bd92',franja:'#f1e6d4',azotea:'#b9764f',
 terrazas:terr([17511,17512,17513,17514,17515,17516,17517,17518,17519,17520,17521,17529,17530,17532,17510]),cerradas:[2,7],
 marquesinas:{17509:{b:'S2.6#blanco P1#blanco',bb:'S2.6#blanco',franja:undefined}},
 cada:(v,r)=>[17522,17523,17526,17531,17533].includes(v.bu)&&r.length>2.6?{extra:{ownTerraces:true,...(r.length>3.8&&{strips:[tira(.12,.75,'#f3efe6','lamas',1,9)]}),
   ...(r.length>8&&{roofFrame:[.5,r.length*.94,1.9,2.4,'#dfae80',3]})}}:undefined})
// Dos bloques crema con frentes macizos en las terrazas, sobre el garaje común
torre(5098,F,{tone:'#e8cf9e',trim:'#dcb987',b:'~N2.6#5d5547',a:'~V1.1x1.1#blanco B1.9#blanco V1.1x1.1#blanco',aire:1.1,hoja:['persiana','media'],baranda:'peto',vuelo:.6,hierro:'#7a6b48',hondo:1.5,peto:.55,dentro:'#ecd6aa',azotea:'#a86f56',
 terrazas:terr([17537,17538,17539,17540,17542,17543,17544,17545,17548,17549,17551,17552,17554],{baranda:'barras'}),cerradas:[4,6,8],
 marquesinas:{// Aparcamiento abierto sobre pilares, como en la foto.
  17535:{tone:'#dcd6c8',liso:true,b:'~W4.4',bb:'~W4.4',aire:.34,porche:3,diafano:true,dentro:'#8a8579',azotea:'#b3aca0'},17553:marquesina('#dcd6c8'),17555:{b:'~V1.4#blanco P1#blanco',tone:'#efece4'}},
 vol:{17546:{a:''},17547:{a:''}},
 cada:(v,r)=>[17536,17541,17550].includes(v.bu)&&r.length>7?{extra:{ownTerraces:true,strips:[tira(.2,1.1,'#cdbb92','celosia',1,9),tira(.72,1.1,'#cdbb92','celosia',1,9)]}}:undefined})
// Torre blanca de barandas y toldos azules
torre(5099,F,{tone:'#eef0ee',trim:'#dfe3e4',b:'~N2.4#5d646a',a:'~V1.15x1.15#blanco V.7x1.1#blanco',aire:1.2,hoja:['persiana','media'],hierro:'#4e7fae',hondo:1.7,peto:.2,dentro:'#dfe6e8',franja:'#e3e8ea',azotea:'#b57355',
 terrazas:terr([17556,17557,17558,17559,17560,17561,17562,17563]),cerradas:[3,6,8],
 cada:(v,r)=>v.bu>=17556&&v.bu<=17563&&r.length>3?{extra:{ownTerraces:true,shades:[[.5,r.length*.8,.95,'#3f6fb0',2,2],[.5,r.length*.8,.95,'#3f6fb0',5,5],[.5,r.length*.8,.95,'#3f6fb0',9,9]]}}:undefined})
// Dos torres crema con tiras teja y terrazas blancas, y los locales de Frares
torre(5101,F,{tone:'#ecdfb6',trim:'#f3ead0',b:'~N2.2#5b564c',a:'~V1.1x1.1#blanco',aire:1.35,hoja:['persiana','media'],hierro:'blanco',hondo:1.7,peto:.1,dentro:'#c97e64',azotea:'#a9604a',
 terrazas:{...terr([17584,17599,17589,17590,17591,17592]),...terr([17582,17583,17585,17586,17587,17588,17594,17597],{peto:.62,hierro:'#b9603f',hondo:1})},cerradas:[4,7,9],
 vol:{17600:{tone:'#e4c9a0',b:'S2.4#claro P1#pardo V1.6#blanco',bb:'S2.4#claro P1#pardo V1.6#blanco',bp:'~V1.4#blanco',teja:'hip',caida:.12,alero:.4},17581:{tone:'#e4c9a0',bp:'~V1.4#blanco P1#pardo',teja:'hip',caida:.12,alero:.4}},
 cada:(v,r)=>[17593,17596].includes(v.bu)&&r.length>4.05?{extra:{ownTerraces:true,strips:[tira(.08,.6,'#bd6b52',undefined,1,11)]}}:undefined})
finca(5102,F,{tone:'#9c4f3b',trim:'#8d4634',obra:'ladrillo',b:'G1.6#claro',bb:'G1.6#claro',bp:'G1.6#b9c4ca',liso:false,azotea:'#8f8a80'})
// Ladrillo blanco, columnas azules y petos crema, sobre un bajo de garaje
torre(5103,F,{tone:'#e6dfd2',trim:'#ecd5b1',obra:'ladrillo',b:'~G2.4#e9e4d8 V1.1x.9#carbon',a:'~V1.2x1.35#2c4563',aire:1.5,hoja:'media',hierro:'#2d4f73',hondo:1.5,peto:.5,dentro:'#d8cdb9',azotea:'#c08a6a',remate:['ático',.5,1,'#ecd5b1'],
 terrazas:terr([17603,17605,17607,17608,17609,17610,17611,17612,17616,17617,17618,17619,17620],{obra:undefined}),
 marquesinas:{17602:{...marquesina('#ecdcc0','#6f6a60')}},
 cada:(v,r)=>v.levels>3&&r.length>4&&![17606,17613,17615,17621,17604,17614].includes(v.bu)?{extra:{ownTerraces:true,pipes:undefined}}:undefined})
