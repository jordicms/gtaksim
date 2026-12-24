// Cierres de La Bartola. F: visto en la foto del Catastro. E: estimado por la ortofoto.
const negro='#34383a',tapa='#e9e6dd',rodeno='#e6c9bb',careada='#f7f3ea'
const T='.',piedra=(c,h)=>({muro:[h,.413,c,'mamposteria']})
export const vallas=new Map([
 [215,{source:'F',calle:T,st:piedra(careada,1.813),puertas:''}],
 [181,{source:'F',calle:T,st:piedra(rodeno,.813),puertas:''}],
 [188,{source:'F',calle:T,st:{muro:[.513,.313,'#d9cfb4'],reja:[1.013,'barras',negro,1.513]},puertas:''}],
 [211,{source:'E',calle:T,st:piedra(careada,.613),puertas:''}]
])
