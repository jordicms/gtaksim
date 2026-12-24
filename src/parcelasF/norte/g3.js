import {villa,hilera,vanos,lados,F,E} from './taller.js'
// Grupo 3 · de l'Albors a la Gran Avinguda Jaume I y a Bailén.
const BLANCO='#f3f1ea',CREMA='#ecdcb0',PARDO='#6b4430',MADERA='#a5633f',GRIS='#4a4f53'
const TEJA='#c39877',CLARA='#c7a88c',ROJA='#b97f66',OSCURA='#8d7a6c',PIZARRA='#4c535c'
const PIEDRA=['#b7a68c',.9,'mamposteria']
const varios=(ids,v)=>Object.fromEntries(ids.map(b=>[b,v]))
const arcos=(ancho=2.2,min=3)=>({lados:lados(r=>({b:r.length>min?`~A${ancho}`:''}))})

// ── La Gran Avinguda y Alcalà de Xivert (casilla −4,11)
// Dieciocho casas de ladrillo gris con visera de madera, detrás de un seto.
villa(4298,F,{tone:'#cfc0a4',trim:'#7a5a44',teja:'shed',caida:.2,barro:'#a98f7c',v:PARDO,puerta:'n',w:'H1.8',alta:'V1.4 B2',hierro:PARDO})
villa(4316,F,{tone:'#cbb08c',obra:'ladrillo',trim:'#e9e1d2',teja:'hip',alero:.6,barro:OSCURA,v:GRIS,puerta:'n',w:'V1.2',alta:'V1.1'})
villa(4317,F,{tone:BLANCO,teja:'ridge',barro:CLARA,v:MADERA,hoja:'mallorquina',zocalo:PIEDRA,puerta:'n',d:'D1',w:'V1.4',alta:'V1.6',cocheras:[14021]})
villa(4336,F,{tone:'#e6e4da',trim:'#c9c6b8',teja:'shed',caida:.25,barro:'#b9b0a0',puerta:'s',w:'V2.2',alta:'L1.4#blanco V1.2'})
villa(4345,F,{tone:'#e9e4d6',teja:'hip',alero:.8,barro:CLARA,v:PARDO,hierro:PARDO,baranda:'madera',puerta:'e',w:'R1.6',alta:'B2.6 V1.1',zocalo:['#b7a68c',.5,'mamposteria']})
villa(4346,F,{tone:BLANCO,teja:'hip',alero:.7,barro:CLARA,v:PARDO,puerta:'n',d:'D1.4',w:'R1.6',tejas:[14235,14232]})
villa(4347,F,{tone:'#e2ddd2',trim:'#b0583e',azotea:'#cfcac0',hierro:'blanco',puerta:'n',w:'H2.4',alta:'V1.4 B2.6',lados:lados(r=>r.length>6?{b:'P1 H2.4',a:'~V1.3 B2.4',extra:{strips:[[.3,.7,'#b0583e']]}}:{b:'',a:r.length>3?'V1.1':''})})
villa(4350,F,{tone:'#e9cf8c',trim:'#f1ece0',teja:'hip',alero:.6,barro:OSCURA,baranda:'balaustre',puerta:'n',w:'A2.4',alta:'V1.4 B2.4',vol:varios([14258],arcos())})
villa(4432,F,{tone:'#f1efe8',teja:'hip',alero:.8,barro:'#a98f7c',v:PARDO,puerta:'n',w:'V1.4',tejas:[14670,14672],vol:{14670:{},14672:{}},zocalo:['#b7a68c',.7,'mamposteria']})
villa(4434,F,{tone:'#c9a586',obra:'ladrillo',trim:'#f1efe8',teja:'hip',alero:.8,barro:OSCURA,v:PARDO,puerta:'n',d:'D1.2',w:'H2',alta:'V2'})
// La casa de la teja verde.
villa(4435,F,{tone:'#f3f1ec',trim:'#2f5a46',teja:'hip',alero:.6,barro:'#3f7a5e',v:PARDO,hoja:'mallorquina',baranda:'madera',hierro:'#7a4434',puerta:'e',w:'R1.6',alta:'B2.4 R1.2'})
villa(4437,F,{tone:BLANCO,teja:'hip',alero:.7,barro:'#d2ccc0',v:PARDO,puerta:'n',d:'D1.2',w:'V1.8',zocalo:['#a9a294',.6,'mamposteria']})
villa(4442,F,{tone:'#f3f2ee',teja:'hip',alero:.6,barro:CLARA,puerta:'o',w:'V1.4',alta:'B2.4 V1.2',baranda:'mate'})
villa(4444,F,{tone:'#d08a56',trim:'#7a5a44',teja:'hip',alero:.6,barro:'#a98f7c',v:PARDO,hoja:'mallorquina',puerta:'s',w:'H1.8',alta:'V1.4'})
villa(4526,F,{tone:'#f3f2ee',teja:'ridge',barro:CLARA,puerta:'o',w:'v.8 V1.2',alta:'V1.2'})

// ── El camping, l'Albors y Francisco de Quevedo (casilla −4,12)
villa(4224,F,{tone:'#d9a586',trim:'#f1efe8',azotea:'#cfcac0',puerta:'n',w:'H2.2',alta:'V1.4',planas:[13284,13288]})
villa(4225,F,{tone:'#b0664b',obra:'ladrillo',trim:'#f1efe8',teja:'ridge',caida:.2,barro:TEJA,v:PARDO,puerta:'s',w:'V1.4',tejas:[13289,13290,13295],vol:varios([13289,13290,13295],{})})
villa(4226,F,{tone:'#b5564e',trim:'#b5564e',obra:'pelado',teja:'shed',caida:.22,barro:'#c9a284',v:PARDO,puerta:'s',w:'V1.3',alta:'V1.2'})
// Cuatro casas blancas en fila con chimenea y testero a la avenida.
villa(4314,F,{tone:'#f3f3f0',teja:'ridge',barro:CLARA,v:'#8a5a38',hoja:'mallorquina',puerta:'e',w:'V1.2',alta:'V1.2 B2.2'})
villa(4315,F,{tone:'#ece7da',teja:'ridge',caida:.2,barro:CLARA,v:PARDO,puerta:'s',d:'D1.4',w:'v.8'})
villa(4318,F,{tone:'#f1efe8',teja:'hip',barro:OSCURA,v:'#c4935c',hoja:'mallorquina',puerta:'e',w:'V1.3',alta:'V1.5'})
villa(4319,F,{tone:'#ece9e0',obra:'pelado',teja:'ridge',barro:CLARA,v:'#8a6a50',hoja:'mallorquina',puerta:'o',w:'A3.2 v.8',alta:'V1.2 B1.8'})
villa(4335,F,{tone:'#ecdcb8',trim:'#f1ead8',teja:'hip',alero:.7,barro:TEJA,v:GRIS,puerta:'n',w:'R1.4',alta:'R1.4',vol:{14184:{teja:'hip',barro:TEJA,lados:lados(r=>({b:r.length>5?'~O2.6#8a5a38':''}))},14183:arcos(),14180:arcos()}})
hilera([4343,4344],F,{tone:'#f1ece0',teja:'ridge',alero:.6,barro:TEJA,v:PARDO,hoja:'mallorquina',hierro:PARDO,puerta:'s',w:'V1.4',alta:'B2.6 V1.2'})
hilera([4457,4458],F,{tone:BLANCO,teja:'hip',barro:ROJA,puerta:'n',w:'R1.3'})
villa(4459,F,{tone:'#f3f1ec',teja:'hip',alero:.7,barro:CLARA,baranda:'mate',hierro:GRIS,v:GRIS,puerta:'n',d:'D2.2',w:'N2.6',alta:'Q3.2 V1.4'})
hilera([4461,4462,4463,4464],F,{tone:'#f3f1ec',teja:'ridge',alero:.6,barro:TEJA,v:MADERA,hoja:'mallorquina',hierro:'blanco',puerta:'n',w:'V1.6',alta:'B3 V1.2'},{4462:{cocheras:[14787]},4463:{cocheras:[14789]},4464:{v:PARDO}})

// ── De Borriol al Sigalero y Cabanes (casilla −4,13)
const CABANES={tone:'#f0ece0',teja:'ridge',barro:ROJA,puerta:'o',w:'V1.2',alta:'V1.2'}
hilera([4126,4127,4128,4129],F,CABANES,{4129:{puerta:'n',baranda:'balaustre',w:'P1 S2.2',cocheras:[12724]}})
villa(4130,F,{tone:BLANCO,teja:'hip',barro:ROJA,v:PARDO,puerta:'n',w:'R1.4',tejas:[12725]})
villa(4132,F,{tone:'#f1efe8',teja:'ridge',barro:ROJA,v:PARDO,hoja:'mallorquina',puerta:'e',w:'S2.2 V1',alta:'V1.2 N2.4'})
hilera([4138,4139],F,{tone:'#f3f2ee',teja:'shed',barro:ROJA,hierro:'blanco',puerta:'n',w:'V1.2',alta:'V1.2 B1.8'},{4138:{zocalo:['#6b4a3e',.6,'laja'],planas:[12761]},4139:{zocalo:PIEDRA}})
villa(4140,F,{tone:'#ece7da',teja:'ridge',barro:OSCURA,v:MADERA,hoja:'mallorquina',puerta:'s',w:'A2.4',alta:'V1.3'})
villa(4141,E,{tone:BLANCO,teja:'ridge',barro:ROJA,puerta:'s',w:'V1.2',alta:'V1.2'})
// Cuatro casas en cadena, amarilla y ocre alternas.
villa(4142,F,{tone:'#e6dba0',teja:'ridge',barro:CLARA,puerta:'n',w:'V1.2',alta:'V1.2',vol:varios([12776,12777,12778,12779,12789,12791,12792],{tone:'#c98a3e'})})
villa(4143,F,{tone:'#ecdfa4',trim:'#f1ece0',teja:'ridge',alero:.7,barro:CLARA,zocalo:PIEDRA,puerta:'e',w:'v.8 V1.2',alta:'V1.2',vol:{12796:{teja:'shed',barro:CLARA,lados:lados(r=>({b:r.length>3?'v.8':''}))}}})
hilera([4144,4145],F,{tone:'#f1efe8',teja:'ridge',barro:ROJA,baranda:'balaustre',puerta:'o',w:'R1.6',alta:'B3 V1.2'},{4144:{cocheras:[12800]},4145:{cocheras:[12807]}})
villa(4147,E,{tone:BLANCO,teja:'ridge',barro:ROJA,puerta:'e',w:'V1.2',alta:'V1.2'})
villa(4221,F,{tone:'#ecd9ac',teja:'hip',alero:.8,barro:CLARA,v:PARDO,hierro:PARDO,puerta:'n',w:'N2.6',alta:'Q3.2 V1.6',vol:varios([13271,13272,13273],{lados:lados(r=>r.length>1.5?{b:'N1.8',a:vanos('Q',r,3.2,.24)}:{b:'',a:''})})})
villa(4222,E,{tone:'#e9e4d6',teja:'ridge',barro:CLARA,puerta:'s',w:'R1.2',alta:'V1.1'})
villa(4223,F,{tone:'#f1efe8',teja:'ridge',barro:ROJA,v:PARDO,hoja:'mallorquina',puerta:'s',w:'V1.5',alta:'V1.2',cocheras:[13276]})
// Tres casas bajas de tejados grandes en Borriol; la primera, de pizarra.
villa(4228,F,{tone:'#f3f1ec',teja:'hip',alero:.8,barro:'#5a5d62',cubre:'pizarra',puerta:'s',w:'V1.8',tejas:[13308,13310,13311],vol:varios([13308,13310],{}),planas:[13312]})
villa(4229,F,{tone:'#f1efe8',teja:'shed',caida:.18,barro:'#b9a08a',v:PARDO,puerta:'s',w:'V1.6',tejas:[13314,13317],vol:varios([13314,13317],{})})
villa(4230,F,{tone:'#f3f1ec',trim:'#9c4a3e',teja:'hip',alero:.8,barro:'#a5604a',v:PARDO,puerta:'s',w:'V1.4',tejas:[13321,13323,13325],vol:varios([13321,13323,13325],{})})
villa(4231,F,{tone:'#b9c9a4',trim:'#f1efe8',azotea:'#cbbfae',baranda:'balaustre',puerta:'s',w:'H1.8',alta:'V1.4',planas:[13328],vol:{13328:{}}})
// Urbanización amarilla con porches de teja.
villa(4232,F,{tone:'#ecd6a2',trim:'#f1ece0',teja:'hip',alero:.7,barro:CLARA,puerta:'n',w:'V1.4',alta:'V1.4 B2.4',baranda:'balaustre'})
villa(4233,F,{tone:'#e9d08c',trim:'#f1ece0',teja:'hip',alero:.6,barro:CLARA,baranda:'balaustre',puerta:'n',w:'A2.2',alta:'V1.4 B2.4'})
villa(4234,F,{tone:'#dcbd7c',azotea:'#8d8f90',puerta:'s',d:'P1#6b4430',w:'L1.2#6b4430'})

// ── El camping de Mas dels Andreus y Culla (casilla −4,14)
hilera([3793,3794],F,{tone:'#f1efe8',azotea:'#cbbfae',v:MADERA,baranda:'balaustre',puerta:'n',w:'N2.4',alta:'V1.6 B2.4'})
// Adosados de tres plantas: naranja, crema y granate, con barandas azules.
villa(3884,F,{tone:'#e6b48c',trim:'#ecdcb0',teja:'shed',caida:.14,barro:CLARA,hierro:'#3d5a8c',puerta:'n',w:'H1.6',alta:'V1.4 B2.2',tejas:[11098,11102,11103,11106],vol:{...varios([11097,11100],{tone:'#ecdca4'}),...varios([11101,11105],{tone:'#d98f6c'})}})
villa(4019,F,{tone:'#f3f1ec',trim:'#2f62b0',azotea:'#dcdbd5',puerta:'s',w:'V1.6',planas:[11943,11945,11948,11946,11944,11947],vol:{...varios([11943,11945,11948],{}),...varios([11944,11946,11947],{lados:lados(r=>({b:r.length>4?'~V1x.8 P1':''}))})}})
villa(4116,F,{tone:'#f3f1ec',teja:'ridge',caida:.18,barro:CLARA,puerta:'n',d:'D1',w:'R1.6'})
villa(4117,F,{tone:'#f1ece0',teja:'hip',alero:.8,barro:TEJA,zocalo:['#c9b590',1.2,'mamposteria'],puerta:'n',w:'V1.4',alta:'Q3 V1.4'})
villa(4124,F,{tone:'#ece9e2',trim:'#ece9e2',liso:true,azotea:'#dcdbd5',v:'#2f3336',hoja:'vidrio',puerta:'s',w:'H2.4',alta:'V1.4x.6',lados:lados(r=>r.length>5?{b:'P1 H2.4',a:'~V1.2x.6',extra:{strips:[[.1,1.8,'#3b4048']]}}:{b:'',a:r.length>3?'V1x.6':''})})
villa(4125,F,{tone:'#f1efe8',teja:'ridge',barro:ROJA,v:PARDO,puerta:'s',w:'R1.4',alta:'V1.2',vol:{12704:{teja:'ridge',barro:ROJA}}})
hilera([4133,4134,4135],F,{tone:'#f1efe8',teja:'ridge',barro:ROJA,puerta:'e',w:'V1.2',alta:'V1.2'},{4134:{tone:'#e0ac68',w:'P1 S2.2',baranda:'balaustre'},4135:{tone:'#d9a586'}})
villa(4146,F,{tone:'#f3f1ec',teja:'hip',barro:TEJA,v:PARDO,puerta:'s',w:'R1.2',tejas:[12808,12809],vol:varios([12808,12809],{})})
villa(4148,F,{tone:'#f3f1ec',teja:'hip',alero:.6,barro:CLARA,v:PARDO,hoja:'mallorquina',puerta:'s',d:'D1.2',w:'V1.4',alta:'V1.5'})

// ── Agustina d'Aragó y Bailén (casilla −5,13)
// Casas de los setenta, dos a dos: escalera fuera, terraza arriba y porche debajo.
export const AGUSTINA={tone:'#f1ece0',teja:'ridge',alero:.6,barro:'#a5604a',v:PARDO,hoja:'mallorquina',hierro:PARDO,puerta:'n',w:'N2.6',lados:lados(r=>r.length>9?{b:'V1.4 P1 V1.4',a:'~V1.3 V.7'}:r.length>5?{b:'P1 N3',a:vanos('Q',r,3.4,.3)}:{b:'',a:r.length>2?'V1':''})}
hilera([3899,3900,3901,3902],F,AGUSTINA,{3899:{tone:'#e0ab6c'},3901:{tone:'#f3f1ec',barro:'#b9a08a'}})
hilera([4020,4021,4022,4023,4024,4025],F,{...AGUSTINA,hoja:'persiana',v:'blanco',hierro:'blanco'},{4020:{v:'#3b4048'},4021:{tone:'#d49a98'},4022:{tone:'#dc9a92',hoja:'mallorquina'},4023:{tone:'#9fadba'},4024:{tone:'#a5743e',hoja:'mallorquina'},4025:{tone:'#dfe0d8'}})
hilera([4026,4027,4028,4029,4030,4031],F,{...AGUSTINA,barro:'#a5705a',hoja:'persiana'},{4026:{tone:'#e6d6a2'},4027:{tone:'#e6d9ac',trim:'#a5503f'},4028:{tone:'#ecdcb0',hoja:'mallorquina',v:'#8a4a48'},4029:{tone:'#e2e0da',v:'blanco'},4030:{tone:'#e3cba0',v:'blanco'},4031:{tone:'#f3f1ec'}})
hilera([3917,3918,3919,3920],F,{...AGUSTINA,puerta:'o',hoja:'persiana'},{3917:{tone:'#f1efe8',v:'#7a6a60'},3918:{tone:'#ecdcb0'},3919:{tone:'#e9e4d6',v:'blanco'},3920:{tone:'#efe6cf'}})
// La misma casa mirando a la Gran Avinguda, con la terraza corrida.
const AVINGUDA={...AGUSTINA,tone:'#f3f1ec',barro:'#b08a74',lados:lados(r=>r.length>9?{b:'V1.4 P1 V1.4',a:'~V1.3 V.7'}:r.length>5?{b:'P1 V1.8',a:vanos('Q',r,3.4,.24)}:{b:'',a:r.length>2?'V1':''})}
hilera([3921,3922,3923,3924,3925,3926,3927,3928],F,AVINGUDA,{3923:{baranda:'balaustre',hierro:'blanco'},3924:{baranda:'balaustre',hierro:'blanco'},3921:{hierro:GRIS},3926:{hierro:'blanco',v:'blanco'},3925:{v:'blanco',hoja:'persiana',hierro:GRIS}})
villa(3945,F,{tone:'#e6c04a',teja:'ridge',barro:ROJA,v:'#2f5a4a',hoja:'mallorquina',puerta:'o',w:'R1.2',alta:'V1.2'})
villa(4137,F,{tone:'#f1efe8',teja:'ridge',barro:ROJA,puerta:'n',w:'V1.3',alta:'V1.2',vol:{12758:{tone:MADERA,obra:'liston',teja:'ridge',barro:OSCURA}}})
villa(4157,F,{tone:'#c48a64',obra:'ladrillo',trim:'#ecdcb0',teja:'hip',alero:.6,barro:CLARA,puerta:'n',w:'V1.4',alta:'V1.4 B2.2',vol:{13011:{teja:'ridge',barro:CLARA}}})
export const POU={tone:'#ecd9b4',trim:'#d9a07c',teja:'shed',barro:'#b9a08a',puerta:'s',w:'V1.4',alta:'V1.2'}
villa(4393,F,{...POU,cocheras:[14476,14480]})
villa(4469,F,{tone:'#f3f2ee',teja:'ridge',barro:CLARA,puerta:'s',w:'V1.4',alta:'V1.3 B2.2',cocheras:[14855]})
villa(4470,F,{tone:'#ecd9c0',trim:'#c9a284',teja:'hip',alero:.8,barro:CLARA,v:GRIS,puerta:'s',w:'A1.8',alta:'V1.6 B2.4'})
villa(4476,F,{tone:'#b9785a',obra:'ladrillo',trim:'#ecdcb8',teja:'hip',alero:.7,barro:OSCURA,v:GRIS,puerta:'e',w:'H1.8',alta:'V1.4 B2',planas:[14918]})
villa(4477,F,{tone:'#f1efe8',teja:'hip',barro:CLARA,puerta:'s',w:'A2.4',alta:'V1.1'})
villa(4478,F,{tone:'#ecc4a0',trim:'#f1ece0',teja:'ridge',barro:CLARA,puerta:'n',w:'V1.4',alta:'V1.2',vol:varios([14936,14941],{tone:'#d9964e'})})
export const TERRAZAS={tone:'#e9e2d0',trim:'#f1efe8',teja:'hip',alero:.6,barro:CLARA,baranda:'mate',puerta:'s',w:'H1.8',alta:'V1.4 B2.4'}
villa(4486,F,TERRAZAS)

// ── De Enric Valor a Bailén (casilla −5,14)
// Tres hileras amarillas con torrecillas y terrazas corridas.
villa(3792,F,{tone:'#e6cf7c',trim:'#f1ece0',teja:'ridge',barro:CLARA,baranda:'balaustre',puerta:'n',w:'H1.6',lados:lados(r=>r.length>6?{b:'~P1 H1.8',a:'~V1.3 B2.4'}:{b:r.length>4?'V1.2':'',a:r.length>3?'V1.2':''}),tejas:[10417,10418,10423,10416,10419,10422]})
villa(3896,F,{tone:'#dcae3c',trim:'#a5604a',teja:'ridge',barro:CLARA,hierro:'#a5604a',baranda:'mate',puerta:'n',w:'H1.6',alta:'V1.4 B2.2'})
villa(3912,F,{tone:'#e3bd4e',teja:'ridge',barro:ROJA,hierro:PARDO,v:PARDO,puerta:'n',w:'A2.2',alta:'A1.6 V1'})
villa(3913,F,{tone:'#f1ece0',teja:'ridge',barro:ROJA,baranda:'balaustre',puerta:'s',w:'N2.8',alta:'B2.6 V1.2'})
hilera([3914,3915,3916],F,{...AGUSTINA,puerta:'e',hoja:'persiana'},{3914:{tone:'#e9c49c'},3915:{tone:'#ece7d6',v:'blanco'},3916:{tone:'#f3f2ee',v:'blanco',bajo:['#c9a878',2.4,'ladrillo']}})
hilera([3929,3930,3931,3932],F,AVINGUDA,{3932:{tone:'#e9d690',hierro:'#7fa88c'},3929:{tone:'#e6cfa4'}})
// Las hileras de Méchain: hastiales crema y arcos con balaustre.
villa(3941,F,{tone:'#e6c49c',trim:'#f1e6d2',teja:'ridge',barro:TEJA,baranda:'balaustre',puerta:'n',w:'H1.6',alta:'A2 V1',lados:lados(r=>r.length>7?{b:'~P1 H1.8 V1',a:'~A2 V1'}:r.length>3?{b:'P1',a:'A2'}:{b:'',a:''}),tejas:[11459,11460,11461,11462,11463,11464,11465,11466,11467,11468,11469,11470,11471],planas:[11458,11457],
 vol:{11472:{tone:'#ecc97c',azotea:'#cfcac0',lados:lados(r=>r.length>7?{b:'~N2.4',a:'~V1.2 B2.4'}:{b:'',a:r.length>3?'V1.1':''})}}})
// La Cabaña: tablas de madera a dos aguas.
villa(4136,F,{tone:'#6b4632',trim:'#4a3226',obra:'liston',teja:'ridge',barro:'#6d5a4e',v:PARDO,puerta:'n',d:'D1.2',w:'V1.4',alta:'V1'})
