import {villa,finca,F,E,lados,ciego,TEJA,NUEVA,ROJA,PARDA,OSCURA,BLANCO,CREMA,OCRE,NEGRO,PARDO,MIEL,GRIS,PIEDRA,roca} from './taller.js'
// Monte arriba, junto a la carretera del Desert (casillas −25,9, −25,10 y −24,10).

// El edificio de la carretera, con el local de Bruno en el bajo (src/miradores.js).
villa(210,E,{tone:'#f1ede2',trim:'#d9c9ac',teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2',v:PARDO,tejas:[3447,3448,3449,3452],vol:{3451:{lados:ciego},3446:{lados:ciego}}})
villa(2089,F,{tone:'#ecd08a',trim:'#f6e6b8',teja:'ridge',barro:TEJA,w:'V1.2',alta:'V1.2 B2',porche:'W3',hierro:NEGRO,v:PARDO,hoja:'mallorquina',tejas:[4949,4951],zocalo:roca(.9),vol:{4948:{lados:lados(r=>({b:r.length>2.6?'~A1.8#f6e6b8':''}))}}})
villa(2092,F,{tone:BLANCO,trim:'#b9775f',teja:'hip',barro:PARDA,w:'V1.2',alta:'V1.2',v:PARDO,zocalo:['#a9aaa6',1.2]})
villa(2265,F,{tone:'#e2b14f',trim:'#f4e2b4',teja:'hip',barro:NUEVA,w:'V1.2',porche:'W3.4',tejas:[5542,5545],cocheras:[5542]})
villa(2266,F,{tone:'#ecdfc2',trim:'#b9775f',marco:'#b9775f',teja:'hip',barro:TEJA,w:'R1.2',reja:NEGRO,tejas:[5547],zocalo:roca(1)})
villa(2275,F,{tone:BLANCO,teja:'hip',barro:PARDA,w:'O2.2#8a5a3c V1.2',alta:'V1.2 L1.4#f8f6ee',alero:.5,tejas:[5569],v:PARDO,vol:{5570:{azotea:'#cbc7c0'},5568:{lados:ciego}},zocalo:roca(1)})
villa(2268,F,{tone:BLANCO,trim:'#b9775f',teja:'hip',barro:PARDA,w:'V1.2',alta:'T3 V1.2',tejas:[5550],vol:{5549:{lados:lados(r=>r.length>2?{b:'N1.4',a:'V1'}:{b:'',a:''})}},zocalo:roca(1)})
