import {villa,finca,lotes,F,E,lados,ciego,TEJA,ROJA,PARDA,CLARA,OSCURA,BLANCO,CREMA,AMARILLO,OCRE,NEGRO,PARDO,GRIS,PIEDRA,LADRILLO,roca} from './taller.js'
// Melodia, Quinta Avinguda y Mimosas (casilla −17,19).
villa(1809,F,{tone:BLANCO,teja:'ridge',barro:OSCURA,w:'V1.4',porche:'G2.6#7d2a3c V1.4',alta:'V1.4 T3',zocalo:roca(.6,'#7f8586'),tejas:[4084,4086]})
villa(1810,F,{tone:'#ece9e0',teja:'hip',barro:CLARA,w:'R1.2',porche:'N3 V1.2',alta:'K3#eef0ee V1.2',bajo:['#cfc6b2',3.05,'mamposteria'],tejas:[4089,4091],cocheras:[4087]})
villa(1812,F,{tone:'#d9c9a6',trim:BLANCO,teja:'hip',barro:OSCURA,alero:1,liso:true,w:'V2',porche:'W5 V2',v:'negro',cocheras:[4094]})
villa(1813,F,{tone:'#f3e3da',trim:BLANCO,teja:'ridge',barro:ROJA,w:'V1.4#8a4a34',porche:'N3 G2.8#8d4a34',alta:'V.9#8a4a34 V1.4#8a4a34',hoja:'lamas',tejas:[4096,4098,4100,4101]})
villa(1814,F,{tone:BLANCO,teja:'hip',barro:ROJA,w:'V1.8#3c3a38',porche:'G4.4#8d979d V1.8#3c3a38',tejas:[4103],cocheras:[4103]})
villa(1821,F,{tone:'#e2c95c',trim:CREMA,teja:'ridge',barro:ROJA,w:'V1.2',porche:'N3 V1.2',alta:'V1.2',tejas:[4128,4129,4130]})
villa(1822,F,{tone:BLANCO,teja:'ridge',barro:CLARA,w:'V1.2#6b3f2c',porche:'W3 V1.2#6b3f2c',zocalo:roca(.9),tejas:[4132]})
// La urbanización interior de la Quinta Avinguda: once casas en una sola finca. Las
// cubiertas y los porches salen de la ortofoto; de la calle solo se ven las tapias.
const casa=(bus,s)=>{
 const l=lotes.get(1823).filter(v=>!v.hecho&&!bus.includes(v.bu))
 for(const v of l)v.hecho=true
 villa(1823,E,{w:'V1.4',porche:'P1 V1.6',alta:'V1.4 T2.6',trim:BLANCO,hierro:GRIS,...s})
 for(const v of l)v.hecho=false
}
casa([4133,4134,4135,4136,4137],{tone:CREMA,teja:'hip',barro:CLARA,tejas:[4133,4135]})
casa([4138,4139,4141,4143,4144],{tone:BLANCO,azotea:'#7f938c',liso:true,w:'V1.8',v:'negro'})
casa([4140,4142,4145,4146,4147],{tone:'#e6ddd2',teja:'ridge',barro:OSCURA,tejas:[4140]})
casa([4148,4150,4152],{tone:'#ecdcc0',teja:'hip',barro:CLARA,tejas:[4152]})
casa([4149,4151,4153,4154,4155],{tone:'#d9a05c',teja:'ridge',barro:ROJA,tejas:[4149,4153,4154]})
casa([4156,4158,4159,4162,4163,4164],{tone:BLANCO,teja:'ridge',barro:PARDA,tejas:[4158,4163,4164]})
casa([4157,4160,4161,4165,4166],{tone:CREMA,teja:'ridge',barro:CLARA,tejas:[4160,4165,4166]})
casa([4167,4170,4171],{tone:BLANCO,azotea:'#cdb79c',liso:true,w:'V1.8',v:'negro'})
casa([4168,4169,4172,4173,4174],{tone:'#ead9b4',teja:'hip',barro:ROJA})
casa([4175,4176,4177,4179,4180,4183,4184],{tone:BLANCO,teja:'hip',barro:OSCURA,tejas:[4177],cocheras:[4175,4176]})
casa([4178,4181,4182,4185,4186],{tone:'#e6c79c',teja:'hip',barro:CLARA,tejas:[4178,4185]})
villa(1871,F,{tone:'#dd9f6a',teja:'ridge',barro:ROJA,w:'V1.4',porche:'V1.4 V1.4 P1',alta:'V1.6 V1.2',tejas:[4286,4287],cocheras:[4289],g:'blanco'})
villa(1872,F,{tone:BLANCO,teja:'ridge',barro:ROJA,w:'V1.4#6b4436',porche:'W4 V1.4#a9702f',zocalo:roca(1.2),tejas:[4291]})
villa(1873,F,{tone:BLANCO,trim:'#d6ac62',teja:'hip',barro:ROJA,w:'V1.4#4a332a',porche:'W3 V1.4#4a332a',tejas:[4297],cocheras:[4295]})
villa(2017,F,{tone:'#e9dfb6',teja:'ridge',barro:ROJA,w:'V1.4#8a5f48',porche:'W3 V1.4#8a5f48',alta:'V1.6#8a5f48',hoja:'lamas',tejas:[4722,4724],zocalo:roca(1)})
villa(2030,F,{tone:'#ece5c4',teja:'hip',barro:CLARA,w:'V1.4#f2f0e8',porche:'H1.6#f2f0e8 H1.6#f2f0e8',hoja:'lamas',tejas:[4769,4771,4772],cocheras:[4771],zocalo:roca(.4)})
villa(2031,F,{tone:'#efe0dc',trim:CREMA,teja:'hip',barro:CLARA,w:'V1.4#4a3c36',porche:'P1#2f3030 V2#4a3c36',alta:'V3#4a3c36',tejas:[4774,4775]})
villa(2032,F,{tone:'#edeae2',teja:'hip',barro:CLARA,w:'V1.4#5b4038',porche:'V.8#5b4038 V1.6#5b4038',tejas:[4777,4778,4779],cocheras:[4777],g:'claro'})
villa(2033,F,{tone:'#efeadd',teja:'hip',barro:OSCURA,w:'V1.4#a9753f',porche:'O2.2#a9753f N2.4 V1.4#a9753f',alta:'V1.6#8a5a3a',hoja:'lamas',tejas:[4781]})
finca(2034,E,{tone:BLANCO,azotea:'#e6e4dd',lados:lados('~W3')})
