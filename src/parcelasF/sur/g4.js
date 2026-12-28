import {villa,hilera,lados,por,F} from './taller.js'
// Grupo 4 · alrededor de Sant Joan de Moró. Las casas de Antonio Machado
// (3547 a 3570) y las de Riu Millars (3522 a 3528) ya tenían su diseño.
const BLANCO='#f7f5ef',PARDO='#6b4430',NEGRO='#3b3a38',GRIS='#8d9193',TEJA='#cfae96',TEJA2='#c4b0a4',PIEDRA=['#efe7d8',.8,'mamposteria']
const tira=(alto,comun)=>({...comun,lados:lados(r=>r.length>3.4?alto:r.length>2.4?{b:'R1',a:'V.9'}:{b:'',a:''})})
const de=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i)

// ── Adosados de tres plantas (casilla −1,19)
// Castellnovo y Castellfort: paños de ladrillo entre las ventanas y balcones corridos.
hilera(de(3486,3494),F,tira({b:'P.9 G2.2',a:'B2.4'},{tone:BLANCO,trim:BLANCO,teja:'ridge',caida:.18,barro:'#cfa78c',v:'blanco',baranda:'barras',hierro:'blanco',extra:{strips:[[.44,.56,'#c08c78']]}}),
 {3486:{tone:'#eee0b8',baranda:'balaustre'},3487:{tone:'#efe6cc'},3490:{hierro:'#4f78a4'},3493:{tone:'#e8d09a'},3494:{tone:'#efe8c8',baranda:'balaustre',extra:undefined}})
// Riu Millars y Bellido Mor: cubos blancos con el alero de teja muy corto.
hilera(de(3495,3517),F,tira({b:'P.9 G2.2',a:['B2.4','V1.1 V1.1']},{tone:BLANCO,trim:BLANCO,teja:'ridge',caida:.12,alero:.15,barro:'#cfa78c',v:'blanco',hoja:'persiana',hierro:'blanco'}),
 {3502:{hierro:'#a65a5e'},3503:{hierro:'#a65a5e'},3506:{hierro:'#a65a5e'},3512:{hierro:GRIS},3517:{hierro:NEGRO}})
// Riu Millars y Porcar: esquinas en chaflán, galería arriba y persianas de madera.
hilera([...de(3688,3697),...de(3708,3717)],F,tira({b:'P.9 G2.2',a:['T2.4','V1.1 Q1']},{tone:BLANCO,trim:BLANCO,teja:'ridge',caida:.2,barro:TEJA2,v:'#8a5f48',hoja:'mallorquina',hierro:'blanco'}),
 {3692:{baranda:'balaustre'},3697:{tone:'#f3ece2',hierro:PARDO},3709:{tone:'#d9ac98'},3712:{tone:'#ecd9a0',hierro:NEGRO},3717:{tone:'#f3ece2',v:PARDO}})
// Cubos ibicencos con el remate escalonado.
hilera([3518,3519],F,{tone:BLANCO,trim:BLANCO,azotea:'#cfa78c',liso:true,puerta:'s',v:'blanco',hierro:NEGRO,alta:'V1.3'},{3519:{tone:'#f0e6c8',trim:'#f0e6c8'}})
villa(3520,F,{tone:'#f0e8cc',teja:'ridge',barro:TEJA2,zocalo:PIEDRA,puerta:'n',v:NEGRO,alta:'V1.4x1'})
// Dos promociones: blanca con viseras pardas, y crema con torres blancas.
villa(3537,F,{tone:BLANCO,trim:'#a07c6e',teja:'ridge',caida:.18,tejas:por(3537,v=>v.levels>=3&&v.area>=20),barro:TEJA2,v:PARDO,hoja:'persiana',hierro:NEGRO,
 lados:lados(r=>r.length>3.6?{b:'P.9 R1.2',a:'V1.2 B1.4'}:r.length>2.4?{b:'R1',a:'V.9'}:{b:'',a:''})})
villa(3538,F,{tone:'#ecdcae',trim:BLANCO,teja:'ridge',caida:.18,tejas:por(3538,v=>v.levels>=2&&v.area>=22),barro:TEJA,v:'blanco',hoja:'persiana',hierro:'blanco',
 lados:lados(r=>r.length>3.6?{b:'P.9 R1.2',a:'V1.4 V1'}:r.length>2.4?{b:'R1',a:'V.9'}:{b:'',a:''}),
 vol:Object.fromEntries(por(3538,v=>v.levels===2&&v.area<5).map(b=>[b,{tone:BLANCO,lados:lados({b:'',a:'v.5'})}]))})

// ── Casas con jardín (casilla −1,19)
villa(3718,F,{tone:'#f1e8d4',teja:'ridge',barro:TEJA2,zocalo:PIEDRA,puerta:'n',v:'blanco',w:'G2.4#b09a78',alta:'V1.3x1.5'})
villa(3720,F,{tone:'#efe2b4',teja:'ridge',barro:TEJA,puerta:'n',v:'blanco',hierro:NEGRO,alta:'V1.1 B1.4'})
villa(3721,F,{tone:'#d8a99c',trim:'#efe2d8',teja:'ridge',barro:TEJA2,puerta:'n',v:'blanco'})
villa(3723,F,{tone:'#ecdcaa',teja:'ridge',barro:TEJA,zocalo:['#efe7d8',2.4,'mamposteria'],puerta:'n',v:PARDO,hierro:NEGRO,alta:'V1.1 B1.4'})
villa(3742,F,{tone:'#ecdfc4',teja:'hip',barro:TEJA,zocalo:['#efe7d8',2.4,'mamposteria'],puerta:'s',porche:'N3',v:PARDO,baranda:'balaustre',hierro:PARDO,alta:'K3 V1.2'})
villa(3743,F,{tone:'#ecdcaa',teja:'hip',barro:TEJA,zocalo:PIEDRA,puerta:'s',porche:'N3',v:PARDO,hoja:'mallorquina',hierro:PARDO,alta:'K3 V1.2'})
villa(3745,F,{tone:'#d9c6a8',obra:'ladrillo',trim:'#c4a890',teja:'hip',barro:'#b9998a',puerta:'s',v:NEGRO,cocheras:[9920]})
villa(3746,F,{planas:[9924],tone:'#efe2c0',trim:'#a65a5e',azotea:'#a65a5e',liso:true,extra:{storeys:[1,2.7]},lados:{...lados({b:''}),s:{b:'v.5 S.9#eceae4'}}})
villa(3747,F,{tone:BLANCO,trim:'#d8d2c6',azotea:'#cfc7ba',puerta:'s',v:'blanco',hoja:'rejilla'})
villa(3748,F,{tone:BLANCO,teja:'ridge',barro:TEJA,puerta:'s',v:'blanco',w:'H1.2'})
villa(3749,F,{tone:'#ecd9a0',trim:BLANCO,teja:'ridge',barro:'#cfa78c',puerta:'s',v:NEGRO,hoja:'mallorquina'})

// ── Sant Joan de Moró, hacia el Palmeral (casillas −2,18 y −2,19)
villa(3605,F,{tone:'#f0e8d6',teja:'ridge',barro:TEJA2,zocalo:['#e2d5bb',1,'piedra'],puerta:'o',porche:'W3',v:'blanco',hoja:'mallorquina',baranda:'balaustre'})
// Las Sombrillas: galería acristalada y dos franjas ocres.
villa(3606,F,{tone:BLANCO,trim:'#dfbf82',franja:'#dfbf82',azotea:'#cfc7ba',puerta:'n',v:'blanco',lados:lados(r=>r.length>5?{b:'P1 R1.4',a:['M3.4','V1.4']}:r.length>2.4?{b:'R1',a:'V1'}:{b:'',a:''})})
const moro=(c,o)=>({tone:c,teja:'ridge',caida:.22,...o,lados:lados(r=>r.length>3.6?{b:'P1 R1.3',a:'B1.6 V.9'}:r.length>2.4?{b:'R1',a:'V1'}:{b:'',a:''})})
villa(3628,F,{...moro('#d6a48c',{obra:'ladrillo',trim:'#ecdcaa',barro:TEJA2,v:GRIS,hierro:GRIS}),tejas:por(3628,v=>v.levels>=3)})
villa(3751,F,{...moro('#e0b8a6',{trim:'#e8cfc2',barro:'#a99384',v:'#b98a5c',hoja:'mallorquina',hierro:NEGRO}),tejas:por(3751,v=>v.area>=20)})
villa(3759,F,{tone:BLANCO,trim:PARDO,teja:'ridge',barro:TEJA,puerta:'s',porche:'W3',v:PARDO,hoja:'mallorquina',alero:.7})
villa(3272,F,{tone:'#e9e6dd',teja:'ridge',barro:TEJA2,puerta:'s',v:PARDO,w:'V.9x1.1'})
// Seis pareados blancos y tres ocres de la misma promoción.
const pareado={tone:BLANCO,teja:'ridge',barro:'#cfa78c',v:PARDO,hoja:'persiana',hierro:'blanco',porche:'W3',alta:'V1.4 V1.1'}
hilera([3375,3376],F,{...pareado,puerta:'n'})
hilera([3377,3378],F,{...pareado,puerta:'e'},{3377:{v:'blanco',baranda:'balaustre',alta:'T3 V1.1'},3378:{cocheras:[8090]}})
hilera([3379,3380],F,{...pareado,puerta:'s'},{3380:{porche:'H2.8'}})
hilera([3360,3361,3362],F,{...pareado,tone:'#ecd9a0',puerta:'n',baranda:'balaustre',alta:'T3 V1.2'},{3360:{v:'blanco',hoja:'mallorquina'}})
villa(3368,F,{tone:'#ece0c4',teja:'hip',barro:'#cfa78c',zocalo:['#c79f8b',.6,'ladrillo'],puerta:'e',porche:'A2',v:'blanco'})
villa(3395,F,{tone:'#d8a390',teja:'hip',barro:TEJA,puerta:'e',porche:'W3',v:'blanco',hierro:NEGRO})
// Dos casas nuevas: una de cubos blancos y otra con la planta alta de pizarra.
villa(3540,F,{tone:'#f7f7f4',trim:'#f7f7f4',liso:true,azotea:'#dad9d3',puerta:'s',v:NEGRO,hoja:'vidrio',w:'H2',alta:'V1.2x1'})
villa(3626,F,{tone:BLANCO,teja:'ridge',barro:'#8d7a6c',zocalo:PIEDRA,puerta:'s',baranda:'balaustre',v:'blanco',alta:'T3 V1.3'})
villa(3627,F,{tone:'#9aa1a6',trim:'#8a9095',liso:true,azotea:'#b9b8b2',puerta:'s',v:NEGRO,hoja:'vidrio',w:'H1.8',alta:'V1.4x.9'})
