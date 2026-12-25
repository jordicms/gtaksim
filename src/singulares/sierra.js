// Cubierta en diente de sierra. Cada diente sube hacia el este y acaba en un paño
// vertical claro. Se dibuja con la fachada del edificio, igual de lejos que de cerca,
// y no cambia por dónde se pasa.
// paso: ancho del diente · alto: lo que sube · zonas: [de, a, desde, hasta] en metros
// sobre los dos ejes de la nave · tonos: chapa de cada zona.
const LUZ='#e3e3d8',HASTIAL='#7f97a6',CHAPA=['#a9b7bc','#a2b1b7','#afbbbf','#9caab0']
export function sierra({quad},{base,h},{origen:[ox,oz],eje:[ux,uz],paso,alto,zonas,luz=LUZ,hastial=HASTIAL,chapa=CHAPA},cerca){
 const top=base+h,en=(u,v,y)=>[ox+u*ux-v*uz,top+y,oz+u*uz+v*ux]
 zonas.forEach(([a,b,c,d,tono],k)=>{
   for(let i=Math.floor(a/paso+.01);i*paso<b-.05;i++){
     const l=Math.max(a,i*paso),r=Math.min(b,(i+1)*paso)
     // Una lasca de menos de un metro va con el diente anterior.
     if(r-l<1&&l>a)continue
     const fin=b-r<1?b:r,sube=u=>.06+alto*Math.min(1,(u-i*paso)/paso)
     const p=(u,v)=>en(u,v,sube(u)),n=cerca?Math.max(1,Math.round((d-c)/14)):1
     for(let j=0;j<n;j++){
       const v=c+(d-c)*j/n,w=c+(d-c)*(j+1)/n
       quad(tono??chapa[cerca?(i*3+j*2+k)%chapa.length:0],p(l,v),p(fin,v),p(fin,w),p(l,w))
     }
     quad(luz,en(fin,c,0),en(fin,d,0),p(fin,d),p(fin,c))
     if(sube(l)>.2)quad(hastial,en(l,c,0),en(l,d,0),p(l,d),p(l,c))
     for(const v of [c,d])quad(hastial,en(l,v,-.02),en(fin,v,-.02),p(fin,v),p(l,v))
   }
 })
}
