import {bloque,villa,vanos,entre,lados,corto,mar,rumbo,torre,por,F} from './taller.js'
// Grupo 1 · franja del mar, de la avenida de Mohíno a Rafael Balaguer.
const BLANCO='#f5f3ec',CREMA='#ecdfc0',HUESO='#efe8d6',PARDO='#6b4430',MARRON='#8a5f48',ROJO='#a8463c'

// ── Mohíno y el Serradal (casillas 1,18 y 2,18)
// Adosados blancos de aire ibicenco: cubos escalonados y viseras de teja.
villa(3603,F,{tone:'#f7f5ef',trim:'#f7f5ef',azotea:'#c9a893',v:PARDO,hoja:'persiana',hierro:'blanco',puerta:'s',alta:'B1.6 V.9',alero:.2,
 vol:Object.fromEntries(por(3603,v=>v.levels===3).map(b=>[b,{azotea:'#c98a63',lados:lados(r=>({b:'',a:r.length>1.8?'v.6':''}))}]))})
// Bloque de miradores acristalados corridos, de seis y nueve plantas.
bloque(3952,F,{tone:'#f1f1ee',trim:'#c4c7c8',azotea:'#a8614d',hierro:'#8d9193',v:'#5d6469',tapia:BLANCO,
 cara:torre('K3','V1.2 v.6'),terraza:{letra:'K',mirador:'blanco',slab:'#c4c7c8'}})
// Dos torres de ladrillo y crema con barandillas rojas.
bloque(3953,F,{tone:'#c08c6c',obra:'ladrillo',trim:CREMA,franja:CREMA,azotea:'#a06e5c',hierro:ROJO,dentro:CREMA,tapia:CREMA,
 cara:torre('T3','V1.2 V.7x.9'),terraza:{tone:CREMA,obra:undefined,slab:CREMA}})
bloque(3954,F,{tone:'#f0e3b6',trim:MARRON,franja:MARRON,azotea:'#b08a72',hierro:'blanco',dentro:'#f0e3b6',tapia:BLANCO,
 cara:r=>r.length>9?mar(r)?{b:'~N2.6',a:entre(r,'T3','V1.2',4),hondo:1.3}:{b:'~R1.1',a:'~V1.2 V.7x.9'}:corto(r),terraza:{slab:MARRON}})
bloque(3955,F,{tone:'#e6e2d6',trim:'#d3cebf',azotea:'#cfcdc6',hierro:'#c9b277',tapia:BLANCO,
 cara:torre('K2.8','V1.2 V.7x.9',{desde:5.5}),terraza:{letra:'K',mirador:'#c9b277',slab:'#d3cebf'}})
// Villa con porche de arcos y balaustre.
villa(4036,F,{tone:BLANCO,teja:'hip',barro:'#cfa78c',baranda:'balaustre',puerta:'e',w:'V1.2',alta:'B1.6 V1',cocheras:[11988],vol:{11990:{baranda:'balaustre',lados:lados(r=>r.length>2.5?{b:'~A2',a:vanos('T',r,3.4,.3),hondo:1.6}:{b:'',a:''})}}})
// La Choza en los bajos; terrazas curvas y persianas verdes.
bloque(4037,F,{tone:'#f6f5f0',trim:'#f6f5f0',azotea:'#a8614d',v:'#4f7a5c',hoja:'persiana',baranda:'balaustre',hierro:'blanco',tapia:BLANCO,
 cara:torre('T3','V1.2 V.7x.9',{desde:5.5}),terraza:{baranda:'balaustre',slab:'#f6f5f0'},locales:[12000,12004,11996],anejo:{tone:'#f6f5f0',hueco:'~N2.6'}})
bloque(4049,F,{tone:'#f3f0e8',trim:'#c99a56',franja:'#c99a56',azotea:'#b0705a',hierro:'#5a4438',tapia:'#a86a50',
 cara:torre('T3','V1.3 V.7x.9',{desde:5.5,extra:{strips:[[.5,1.2,MARRON]]}}),terraza:{letra:'K',mirador:'#5a4438',slab:'#c99a56'}})
// Dos torres crema con franjas y barandillas rojas, sobre lamas de madera.
bloque(4038,F,{tone:'#eee2c6',trim:ROJO,franja:ROJO,azotea:'#9c5548',hierro:ROJO,tapia:CREMA,
 cara:torre('T3','V1.2 V.7x.9'),terraza:{slab:ROJO}})
bloque(4039,F,{tone:'#ece0c4',trim:'#d9c9a4',azotea:'#ad7f6c',hierro:'#3b3a38',dentro:'#d9c9a4',tapia:CREMA,
 cara:torre('T3','V1.2 v.6'),terraza:{slab:'#d9c9a4'}})

// ── El Bassot y Pintor Tasio (casillas 1,19 y 2,19)
// Cuatro hileras crema con teja, persianas oscuras y puertas negras.
const casas=por(3604,v=>v.levels>=3&&v.area>30)
villa(3604,F,{tone:'#efe2c2',trim:BLANCO,teja:'ridge',tejas:casas,caida:.3,barro:'#c4b0a4',v:'#4a4038',hoja:'persiana',hierro:'#3b3a38',
 lados:lados(r=>r.length>4?{b:'P1#2f2e2c R1.3',a:'B1.6 V1'}:r.length>2.6?{b:'R1',a:'V1'}:{b:'',a:''})})
// Apartamentos Viena.
bloque(3951,F,{tone:'#eee0c2',trim:'#b98672',franja:'#b98672',azotea:'#c39a7d',baranda:'balaustre',hierro:'blanco',dentro:'#eee0c2',tapia:CREMA,remate:['ático',.6,6,'#c4835e'],
 cara:torre('T3','V1.2 V.7x.9',{desde:5.5})})
bloque(3804,F,{tone:'#ecdcba',trim:HUESO,azotea:'#c9a184',hierro:'blanco',dentro:'#d8c49c',tapia:CREMA,
 cara:r=>r.length>5?{b:'~N2.4',a:mar(r)?vanos('T',r,3.6,.35):'~V1.2',hondo:1.6}:r.length>2.7?mar(r)?{b:'N2',a:vanos('T',r,3,.3),hondo:1.4}:{b:'R1.1',a:'V1.1'}:corto(r)})
bloque(3805,F,{tone:'#ddceb0',trim:'#cbb992',azotea:'#b5705a',hierro:'#4a4038',dentro:'#8a7a62',tapia:BLANCO,
 cara:torre('T3.2','V1.2 V.7x.9',{desde:6,hondo:1.7})})
bloque(3810,F,{tone:'#dfe0dc',trim:BLANCO,franja:BLANCO,azotea:'#b98f76',hierro:'blanco',dentro:'#cfd0cc',tapia:BLANCO,remate:['ático',.9,2,BLANCO],
 cara:torre('T3','V1.2 V.7x.9',{desde:5.5}),terraza:{slab:BLANCO}})
bloque(4040,F,{tone:'#ecdfc4',trim:MARRON,azotea:'#6a6260',hierro:MARRON,dentro:'#d9c49c',tapia:'#e9c3a2',
 cara:torre('T3','V1.2 V.7x.9',{b:'~N3',desde:5.5}),locales:[12039],anejo:{tone:'#ecdfc4',hueco:'~N2.6'}})

// ── Rafael Balaguer y Fleming (casillas 2,20 a 4,21)
bloque(3808,F,{tone:'#c98f72',obra:'ladrillo',trim:BLANCO,franja:BLANCO,azotea:'#b98470',hierro:'blanco',dentro:BLANCO,tapia:CREMA,
 cara:torre('T3','V1.2 V.7x.9',{desde:5.5})})
bloque(3811,F,{tone:'#f4f2ec',trim:'#f4f2ec',azotea:'#8f949a',hierro:PARDO,dentro:PARDO,tapia:BLANCO,
 cara:torre('T3','V1.2 V.7x.9',{desde:5.5,hondo:1.6})})
bloque(3806,F,{tone:'#dcd8cc',trim:'#dcd8cc',azotea:'#c09582',baranda:'vidrio',hierro:'#8d9193',v:'#5d6469',tapia:CREMA,
 cara:r=>r.length>5.5?mar(r)?{b:'~N2.6',a:vanos('T',r,4.2,.35),hondo:1.5,extra:{strips:[[.5,1,'#8a5a48']]}}:{b:'R1.2',a:'~V1.3 V.7x.9'}:r.length>3.4?{b:'R1.1',a:'V1.2'}:corto(r)})
// Bar Richard y otros bajos con toldo; torre crema con galerías amarillas.
bloque(3807,F,{tone:'#e8d3a2',trim:'#d9b25e',azotea:'#a9604f',baranda:'balaustre',hierro:'blanco',tapia:'#ecd58e',
 cara:torre('T2.8','V1.2 V.7x.9',{desde:4.4}),terraza:{letra:'K',mirador:'#d9b25e',slab:'#d9b25e'},locales:[10533],anejo:{tone:'#ecd58e',hueco:'~N2.8'}})
bloque(3681,F,{tone:'#c8917c',obra:'ladrillo',trim:BLANCO,azotea:'#b98a72',hierro:'blanco',dentro:BLANCO,
 cara:torre('T3','V1.2 V.7x.9',{desde:4.6}),terraza:{tone:BLANCO,obra:undefined,slab:BLANCO}})
bloque(3683,F,{tone:'#eceae2',trim:'#eceae2',liso:true,azotea:'#a08d80',baranda:'vidrio',hierro:'#7fa596',v:'#5d6469',hoja:'vidrio',dentro:'#dcdad2',
 cara:torre('T3','H1.4 V1.1',{desde:4.6}),terraza:{slab:'#eceae2'}})
bloque(3800,F,{tone:'#ecdfc0',trim:MARRON,franja:MARRON,azotea:'#b5705f',hierro:'#3b3a38',dentro:'#d9c49c',tapia:'#e8d3a4',remate:['ático',.6,6,'#c4835e'],
 cara:torre('T3','V1.2 V.7x.9')})
bloque(3801,F,{tone:'#f4f4f1',trim:'#f4f4f1',liso:true,azotea:'#9a8f88',baranda:'vidrio',hierro:'#6fb0ae',v:'#5d6469',hoja:'vidrio',dentro:'#e4e4e0',
 cara:torre('T3','H1.4 V1.1',{desde:4.6}),terraza:{slab:'#f4f4f1'}})
bloque(3803,F,{tone:'#eee0c2',trim:'#4f78a4',azotea:'#a87f72',hierro:'#4f78a4',dentro:'#e2d2ae',tapia:BLANCO,remate:['ático',.8,3,'#4f78a4'],
 // Las dos torres de los toldos azules (vista pública de 2024): el azul va en el
 // antepecho de las terrazas, que doblan la esquina del mar.
 peto:1.02,frente:'#2f56a3',cara:r=>r.length>6.5?rumbo(r.mira)==='e'?{b:'~N2.6',a:'T4.4 V.9x1.1 V.9x1.1 T5.2',hondo:1.4}
   :rumbo(r.mira)==='s'?{b:'~N2.6',a:entre(r,'T3.2','V1.2 V.7x.9',4.4),hondo:1.4}
   :rumbo(r.mira)==='n'?{b:'~R1.1',a:'T3.6 '+entre(r,'V.8x1','V.8x1 V.7x.9',5),hondo:1.3}:{b:'~R1.1',a:entre(r,'V1.2','V1.2 V.7x.9',4.4)}
   :r.length>3.4?{b:'R1.1',a:mar(r)?'T3.2':'V1.2 v.6',hondo:1.4}:corto(r),
 locales:[10502],anejo:{tone:BLANCO,hueco:'~N2.6'}})
