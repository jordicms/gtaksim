// Punto dentro de un contorno.
export const inside=(p,x,z)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const [a,b]=p[i],[e,f]=p[j];if(b>z!==f>z&&x<(e-a)*(z-b)/(f-b)+a)c=!c}return c}
