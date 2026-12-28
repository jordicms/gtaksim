import {villa,hilera,lados,cada,F} from './taller.js'
// Grupo 8 · las masías, casetas y naves sueltas entre la carretera y el Camí del
// Palmeral (X de −7 a −2). 3761, 3629, 4035 y 4048 ya las había medido otra zona.
const BLANCO='#f7f5ef',PARDO='#6b4430',NEGRO='#3b3a38',GRIS='#8d9193',TEJA='#cfa184',TEJA2='#c4b0a4',BLOQUE='#b9bcbc'
const base={tone:BLANCO,trim:BLANCO,teja:'ridge',caida:.22,barro:TEJA,v:PARDO,hoja:'persiana',hierro:'blanco',porche:'W3',w:'R1.2',alta:'V1.2'}
// Caseta de campo: una puerta y un ventanuco. Casi todas son de cubierta plana.
const caseta=(tone,o={})=>({tone,trim:tone,franja:undefined,azotea:'#b8b2a4',v:GRIS,hoja:'media',lados:lados({b:'',a:''}),...o})
const hueco=(k,l='P1#6b4a36')=>({...lados({b:'',a:''}),[k]:{b:l,a:''}})
const todo=(bus,l)=>cada(bus,{lados:l})

// ── Casas habitadas
villa(3287,F,{...base,tone:'#ecd58e',trim:BLANCO,puerta:'o',zocalo:['#c79f8b',.7,'ladrillo'],alta:'V1.2 B1.6'})
villa(3160,F,{...base,puerta:'s',alta:'V1.2 B1.4'})
villa(3002,F,{...base,tone:'#efe2b8',puerta:'n',barro:TEJA2,tejas:[7343]})
villa(2585,F,{...base,puerta:'o',tejas:[6421,6422,6425],vol:{6424:{azotea:'#c98a6a',lados:lados(r=>r.length>3?{b:'~W3'}:{b:''})}}})
villa(2817,F,{...base,puerta:'e',tejas:[7132],vol:{7132:{lados:lados(r=>r.length>5?{b:'~A1.8#475057'}:{b:''})}}})
villa(2595,F,{...base,puerta:'o',barro:TEJA2,lados:lados(r=>r.length>10?{b:'~R1.2'}:r.length>2.4?{b:'R1.2'}:{b:''})})
villa(2867,F,{...base,puerta:'o',zocalo:[GRIS,.8],tejas:[7144]})
villa(3963,F,{...base,puerta:'s',zocalo:[GRIS,.8]})
// La torre de mampostería, con su ala larga y el porche.
villa(2280,F,{tone:'#cdb896',trim:'#dcc8a2',obra:'mamposteria',teja:'ridge',caida:.2,barro:TEJA2,v:PARDO,hoja:'mallorquina',hierro:NEGRO,tejas:[5579,5580,5581,5584],
 lados:lados(r=>r.length>10?{b:'~R1.1',a:'~V1'}:r.length>4.5?{b:'P1.1 R1.1',a:'~V1'}:r.length>2.4?{b:'R1',a:'V.9'}:{b:'',a:''}),vol:{...cada([5579,5580,5581,5582,5584,5585],{}),5583:{azotea:'#c98a6a',lados:lados(r=>r.length>3?{b:'',a:'V.8'}:{b:'',a:''})}}})
// Nave blanca y plana con la cancela de malla.
villa(2603,F,{...caseta(BLANCO),lados:lados(r=>r.length>7?{b:'~G2.6 v.6'}:r.length>3.5?{b:'P1'}:{b:''})})
villa(2590,F,{...caseta(BLANCO),lados:lados(r=>r.length>6?{b:'P1 R1.1'}:r.length>3?{b:'R1.1'}:{b:''})})

// ── Casetas y cobertizos
villa(2850,F,{...caseta('#a89a88'),vol:todo([7134],hueco('s','G2.4#6b4a36 v.6'))})
villa(2861,F,{...caseta(BLOQUE),vol:todo([7142],hueco('s','P.9'))})
villa(2859,F,{...caseta(BLOQUE),vol:todo([7140],hueco('s','P.8'))})
villa(2878,F,{...caseta('#dcc58c'),vol:todo([7146],{...hueco('o','P1'),n:{b:'v.6',a:''}})})
villa(2842,F,{...caseta('#cdb896',{obra:'mamposteria',teja:'ridge',barro:TEJA2}),vol:todo([7133],hueco('e','P1 v.6'))})
villa(2863,F,{...caseta(BLANCO,{teja:'ridge',caida:.14,barro:TEJA2}),vol:todo([7143],hueco('s','P1 v.6'))})
villa(3031,F,{...caseta('#a9a59c'),vol:todo([7359],hueco('e','G2.4#8d9193'))})
villa(3032,F,{...caseta('#c3d3dc'),vol:todo([7360],hueco('s','P1'))})
villa(3035,F,{...caseta('#a9acad'),vol:todo([7361],hueco('s','P.8'))})
villa(2460,F,{...caseta('#a9a59c'),vol:todo([6044],lados(r=>r.length>8?{b:'N1.2 N2'}:{b:'v.6'}))})
villa(2608,F,{...caseta('#8a6f60'),vol:todo([6433],{...hueco('e','P1'),n:{b:'v.6 v.6',a:''}})})
villa(2594,F,{...caseta('#8a6f60'),vol:todo([6428],hueco('s','P1 v.6'))})
villa(2579,F,{...caseta('#cdb896',{obra:'mamposteria',teja:'ridge',barro:TEJA2}),vol:todo([6419,6420],hueco('e','P1'))})

// ── Ruinas: paredes sin puertas ni ventanas y la cal caída.
const ruina=(tone,obra='pelado')=>({...caseta(tone,{obra,azotea:'#9c927f'}),lados:lados(r=>r.length>4?{b:'N1.1'}:{b:''})})
villa(2854,F,ruina('#cbbda4'))
// Solo queda el arranque de los muros.
villa(2532,F,{...ruina('#cbbda4'),liso:true,azotea:'#94896c',planas:[6284],puerta:'n',extra:{storeys:[1,1]},lados:lados({b:'',a:''})})
hilera([2610,2597],F,ruina('#e6e2d8'))
// De estas dos solo quedan piedras. El Catastro aún da el volumen.
hilera([2860,2334],F,ruina('#cdb896','mamposteria'))
