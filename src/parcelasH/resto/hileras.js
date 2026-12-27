import {resto,E,lados} from './taller.js'
// Traseras y costados de las hileras que ya tienen su frente hecho a mano. El frente no se
// toca. Las caras que faltaban llevan el color de la casa y los huecos de sus vecinas ya
// medidas; ninguna se ve en la foto del Catastro, así que todas son estimadas.
const BLANCO={tone:'#f7f4ea'},PARDO='#6b4430',LADRILLO={tone:'#a5583f',obra:'ladrillo'}
// Detrás, puerta y ventana abajo y una ventana arriba; un costado corto va liso.
const trasera=(baja='P1 R1.1',alta='V1.2',corta='V.9')=>lados(r=>r.length>9?{b:'',a:'V.9'}:r.length>4.4?{b:baja,a:alta}:r.length>2.7?{b:'R.9',a:corta}:{b:'',a:''})
// Trasteros y cocheras pegados a la tapia: pared lisa, con una puerta si cabe.
const trastero=lados(r=>({b:r.length>4.5?'P.9@.5':'',a:''})),liso=lados({b:'',a:''})

// Joaquín Turina y Pablo Sarasate: cuerpos bajos del jardín.
for(const [cp,cuales]of [[3306,{7808:[0,1,3]}],[3321,{7855:[1,2,4]}],[3323,{7861:[2]}],[3324,{7864:[0]}],[3325,{7866:[0]}],[3327,{7872:[7,8]}],[3330,{7881:[1]}],[3331,{7884:[2]}],[3333,{7890:[0,1,3]}],[3335,{7895:[10],7896:[7,8]}],[3338,{7904:[1],7906:[2]}]])
 resto(cp,E,cuales,{...BLANCO,azotea:'#c9c4b8',lados:trastero})

// Miguel Delibes y Antonio Machado.
const delibes=(cp,cuerpo,bajos={},s={})=>resto(cp,E,{...cuerpo,...bajos},{...BLANCO,v:PARDO,lados:trasera('R1.1','V1.1'),...s,vol:Object.fromEntries(Object.keys(bajos).map(b=>[b,{azotea:'#c99b7e',lados:trastero}]))})
delibes(3547,{8580:[4,5,6,8]},{8578:[0,1,2,3],8579:[0],8581:[3],8582:[0,2,4]})
delibes(3548,{8588:[0]},{8585:[7]})
delibes(3549,{8591:[4,12]},{8590:[0,1,5]})
delibes(3550,{8594:[0]},{8595:[1]})
delibes(3551,{8598:[14]})
delibes(3552,{8602:[0,4,5]},{8603:[1]})
delibes(3553,{},{8607:[2]})
delibes(3554,{8611:[0]})
delibes(3555,{8614:[3]},{8613:[0,1,2,19]})
delibes(3556,{8616:[0,2]},{8617:[1]})
delibes(3557,{8619:[11]},{8620:[2]})
delibes(3558,{8622:[1,3]},{8621:[1]})
delibes(3559,{8627:[5]},{8624:[0,1]})

// Riu Millars.
for(const [cp,cuales]of [[3523,{8485:[1,2,3],8486:[1]}],[3524,{8487:[2]}],[3525,{8488:[1]}],[3526,{8489:[2,3]}],[3527,{8490:[2]}]])
 resto(cp,E,cuales,{...BLANCO,lados:trasera(),vol:cp===3523?{8485:{azotea:'#b9b2a2',lados:trastero}}:{}})

// José Serrano: detrás, como las casas iguales de Óscar Esplá y Fortea (parcelasF/sur/g2.js).
const serrano={8722:[1,2],8723:[2],8724:[0,3],8725:[0,3],8726:[2,3],8728:[2,3],8729:[0,1,3],8730:[1,2],8731:[2],8732:[4],8733:[3],8735:[3],8736:[3],8737:[0,1]}
resto(3592,E,serrano,{tone:'#f3ecd9',trim:'#f3ecd9',v:PARDO,hierro:'#4a4038',lados:trasera('P1#6b4430 R1.4','V1.4 V.9')})

// Les Salines: ladrillo detrás, como sus vecinas (parcelasF/norte/g4.js).
const salines={...LADRILLO,trim:'#ecd58c',hierro:'#e6cf8c',lados:lados(r=>r.length>4.4?{b:'P1 R1.4',a:'V1.4 V.9'}:r.length>2.9?{b:'R1.1',a:'V1.1'}:{b:'',a:'V.9'})}
resto(3933,E,{11283:[1],11286:[1],11289:[2],11359:[0],11393:[2],11397:[0]},salines)
resto(3947,E,{11493:[5],11494:[3],11496:[5],11498:[0],11499:[3],11501:[5],11502:[2],11511:[1],11512:[0],11513:[3],11514:[0],11515:[0]},salines)

// Ramón y Cajal: un cenador y un resalte.
resto(3854,E,{10715:[1],10742:[0,1,3]},{...BLANCO,lados:liso})

// Pintor Ribera: los dos remates de la hilera.
resto(3357,E,{7949:[2,3],7950:[0,3],7951:[0,1],8017:[1,7,8],8018:[0,5,6],8019:[0],8020:[2,3]},{...BLANCO,lados:lados(r=>r.length>4?{b:'R1.1',a:'V1.2'}:r.length>3.2?{b:'R.9',a:'V.9'}:{b:'',a:''}),
 vol:{8017:{...LADRILLO,trim:'#efe8d8'},8018:{tone:'#e8b79c'},7951:{lados:liso},8019:{lados:liso},8020:{lados:liso}}})

// Carrer Ample: los cuerpos bajos de la entrada.
resto(1932,E,{4509:[0,2],4510:[0,1,3,5],4511:[0,2,3]},{...BLANCO,azotea:'#c9c4b8',lados:liso})
// Termes del Palasiet: pabellón bajo entre los pinos.
resto(1729,E,{3924:[0,1,2,4]},{tone:'#ead9bf',azotea:'#b9b2a4',lados:lados(r=>r.length>7?{b:'~R1.2',a:''}:{b:'P1@.5',a:''})})
