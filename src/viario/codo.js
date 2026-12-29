// En el interior de una curva cerrada dos tramos de la misma calle quedan casi a la
// misma distancia y a cotas distintas. Con la del más próximo, el suelo daba un
// escalón de hasta un metro en la bisectriz: aquí se pasa de una a otra poco a poco.
// `l` son pares [distancia, cota] seguidos; devuelve la menor distancia y la cota.
export function codo(l){
 let r=1e9
 for(let i=0;i<l.length;i+=2)if(l[i]<r)r=l[i]
 const ancho=Math.min(4,r*.8)+.01
 let suma=0,peso=0
 for(let i=0;i<l.length;i+=2){
   const f=1-(l[i]-r)/ancho
   if(f>0){suma+=f*f*l[i+1];peso+=f*f}
 }
 return [r,suma/peso]
}
