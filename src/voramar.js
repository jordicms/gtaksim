// Hotel Voramar. Las ocho secciones catastrales comparten una sola malla. El
// norte termina a tres alturas y la terraza del sur se abre hacia Pilar Coloma.
// Colores, galerías con balaustrada, antepecho calado y costado norte según la
// fotografía catastral de la finca y las panorámicas del paseo de 2018.
export function voramar({b,cyl,rail,column,windowAt,stone,tile,wood,iron,glass}){
 const crema='#f4e7c6',claro='#f8f0da',losa='#efe2c0',hueco='#5b4434',postigo='#b0713d',pardo='#6d4937',faja='#ccd3d3'
 // Antepecho de balaustres. `eje`: 'z' corre a lo largo de la playa.
 function balaustrada(x,z,y,l,eje='z',paso=.33){
   const at=(u,c,h,v,w,d)=>eje==='z'?b(c,x,y+v,z+u,d,h,w):b(c,x+u,y+v,z,w,h,d)
   at(0,claro,.13,.065,l,.24);at(0,claro,.13,.93,l,.27)
   const n=Math.max(2,Math.round(l/paso))
   for(let i=0;i<n;i++){
     const u=((i+.5)/n-.5)*l
     at(u,losa,.3,.28,.17,.17);at(u,losa,.46,.64,.11,.11)
   }
 }
 // Remate calado: paño macizo con dos filas de huecos en sombra.
 function calado(x,z,y,l,eje='z',lado=1){
   const at=(u,c,h,v,w,d,out=0)=>eje==='z'?b(c,x+out*lado,y+v,z+u,d,h,w):b(c,x+u,y+v,z+out*lado,w,h,d)
   at(0,crema,1.16,.58,l,.24);at(0,claro,.12,1.2,l+.1,.36)
   const k=Math.max(1,Math.round(l/3.2)),p=l/k
   for(let i=0;i<k;i++){
     const m=Math.floor((p-.7)/.36)
     for(let j=0;j<m;j++)for(const v of [.42,.78])at((i+.5)*p-l/2+(j-(m-1)/2)*.36,'#a58f66',.24,v,.24,.03,.125)
   }
 }
 function bay(x,z,w,d,h,y=0){
   b(crema,x,y+h/2-.048,z,w,h+.16,d)
   b(losa,x,y+h,z,w+.492,.198,d+.471)
   b(claro,x,y+h+.223,z,w+.126,.311,d+.135)
 }
 // Habitación a la playa: fondo en sombra, cristal y postigos abiertos.
 function galeria(x,z,y,k){
   b(hueco,x+.1,y+1.55,z,.12,2.62,2.86)
   b(glass,x+.18,y+1.5,z-.12,.06,2.4,1.5)
   for(const u of [-.87,-.12,.63])b(pardo,x+.22,y+1.5,z+u,.05,2.44,.07)
   b(postigo,x+.3,y+1.5,z+1.02,.09,2.4,.66);b(postigo,x+.3,y+1.5,z-1.22,.09,2.4,.4)
   for(let j=-5;j<=5;j++)b('#935b30',x+.36,y+1.5+j*.21,z+1.02,.03,.05,.58)
 }
 function calle(x,z,y,k){
   b(losa,x-.064,y+1.56,z,.164,2.766,2.77)
   b(wood,x-.142,y+1.591,z,.108,2.572,2.511)
   b(k%3?'#74969b':glass,x-.208,y+1.599,z,.057,2.415,2.327)
   for(const u of [-.599,0,.599])b(pardo,x-.257,y+1.561,z+u,.041,2.479,.052)
   b(pardo,x-.264,y+2.298,z,.028,.059,2.321)
   for(const u of [-1.34,1.34])b(postigo,x-.303,y+1.57,z+u,.124,2.657,.392)
   if(y>0){
     b(losa,x-.47,y+.239,z,1.027,.185,2.987)
     balaustrada(x-.95,z,y+.33,3.1)
   }
 }
 bay(-1.527,-4.931,15.77,12.612,12.981)
 bay(-1.531,-17.832,15.737,13.323,9.748)
 bay(-6.14,5.301,7.368,7.923,13.009)
 bay(-5.914,.303,6.897,3.17,15.413)
 bay(-10.063,-12.63,1.469,23.929,6.428)
 bay(1.947,5.318,8.819,7.89,6.52)
 bay(2.46,12.225,9.852,6.185,6.496)
 b(stone,-1.558,.258,-11.518,16.222,.708,26.253)
 for(let row=0;row<4;row++){
   const y=row*3.234,n=row===3?6:10
   for(let j=0;j<n;j++){
     const z=7.712-j*3.193
     if(row<2||j>=2)galeria(6.345,z,y,j+row)
     else galeria(-2.446,z,y,j+row)
     const x=j<3?-9.793:row<2?-10.813:-9.373
     calle(x,z,y,j+row)
   }
   for(let j=0;j<2;j++)windowAt(-7.848+3.41*j,y+1.692,9.289,1.716,2.502)
   b(crema,-6.173,y+.217,10.119,8.11,.34,1.934)
   if(row>0)balaustrada(-6.173,10.941,y+.388,7.997,'x')
   // Galería corrida: losa, pilares entre habitaciones y balaustrada.
   const zMax=row<2?9.341:1.482,zMin=row===3?-11.111:-24.449
   b(claro,7.249,y+.16,(zMax+zMin)/2,1.987,.313,zMax-zMin)
   for(let z=zMax-.2,first=true;z>zMin+.1;z-=3.193,first=false){
     b(crema,7.98,y+1.62,z,.36,3.05,first?.42:.36)
     b(claro,7.98,y+3,z,.46,.16,.46)
     const l=Math.min(3.193,z-zMin)-.4
     if(l>.5)balaustrada(7.98,z-.2-l/2,y+.32,l)
   }
   b(crema,7.98,y+1.62,zMin+.18,.36,3.05,.36)
   if(row<3)balaustrada(7.15,zMin+.12,y+.32,1.3,'x')
   if(row>=2){
     for(const x of [-.949,1.977,4.845])windowAt(x,y+1.729,1.383,1.971,2.399)
     b(claro,1.971,y+.191,2.333,9.067,.366,2.228)
     balaustrada(1.965,3.393,y+.383,9.042,'x')
   }
 }
 for(const i of [-1,0,1])windowAt(-5.847+i*1.713,14.379,1.901,1.033,1.505)
 b(claro,-5.913,15.72,.132,7.3,.34,3.6);b(crema,-7.7,16.5,-.3,1.5,1.4,1.3)
 cyl(claro,-6.1,17.3,-.3,.24,2.9);cyl(claro,-6.1,18.8,-.3,.36,.3)
 // Cubiertas de la galería sobre la última planta.
 b(claro,6.959,9.782,-17.955,2.272,.329,13.66)
 b(claro,6.947,13.076,-4.774,2.277,.346,13.121)
 // Terraza del cuerpo norte, a tres alturas, con su antepecho calado.
 calado(6.23,-17.9,9.95,12.95,'z');calado(-1.53,-24.36,9.95,15.6,'x',-1)
 calado(-9.3,-17.9,9.95,12.95,'z',-1);calado(-1.5,1.3,13.2,9,'x')
 calado(6.25,-4.95,13.2,12.4,'z')
 for(let j=0;j<4;j++)for(const y of [1.737,4.995])windowAt(-1.114+2.406*j,y,15.322,2.109,2.557)
 b(crema,2.388,3.38,16.663,10.911,.219,2.842)
 balaustrada(2.328,17.963,3.488,10.834,'x')
 b(tile,2.392,6.57,15.684,10.727,.226,2.547,0,.173)
 b(wood,2.391,6.366,16.901,10.775,.221,.169)
 // Pérgola de la playa y bar del lado de levante.
 b(losa,4.821,3.138,17.47,15.747,.291,4.572)
 b(claro,10.194,3.115,8.527,5.026,.255,14.087)
 b(pardo,4.82,3.609,19.666,15.737,.791,.153)
 b(pardo,12.617,3.584,10.533,.176,.784,18.384)
 for(let j=0;j<=5;j++)column(-2.816+j*3.049,19.387,3.037,0,.108)
 for(let j=0;j<=4;j++)column(12.37,2.023+j*3.398,3.025,0,.117)
 for(let j=0;j<=5;j++){
   b(glass,8.498,1.508,2.982+j*1.979,.27,2.899,1.912)
   b(crema,8.544,1.557,3.935+j*1.977,.391,2.898,.117)
 }
 // Costado norte: paño liso para el rótulo, dos ventanillas y la calle de
 // balcones con barandilla blanca. Toldo crema sobre la terraza.
 b(faja,6.05,4.9,-24.52,.3,9.7,.06);b(faja,-1.55,9.55,-24.52,15.5,.3,.06)
 for(const y of [4.95,8.15]){
   windowAt2(1.35,y,.62,1.15)
   b(hueco,-1.75,y,-24.53,2.5,2.35,.08);b(glass,-1.5,y-.03,-24.58,1.1,2.2,.05)
   for(const u of [-2.55,-.62])b(postigo,u,y-.03,-24.61,.62,2.2,.07)
   b(claro,-1.75,y-1.32,-25.02,3.3,.2,1.1);b(claro,-1.75,y+1.38,-25.02,3.3,.2,1.1)
   for(const v of [-.24,-1.16])b('#f6f6f1',-1.75,y+v,-25.52,3.3,.05,.05)
   for(let j=0;j<=16;j++)b('#f6f6f1',-3.38+j*.204,y-.7,-25.52,.03,.92,.03)
   for(const u of [-3.38,-.12])b('#f6f6f1',u,y-.24,-25.02,.05,.05,1)
 }
 function windowAt2(x,y,w,h){b(losa,x,y,-24.53,w+.2,h+.2,.08);b(postigo,x,y,-24.58,w,h,.06);b(glass,x,y,-24.61,w-.16,h-.16,.04)}
 for(let i=0;i<4;i++)b(i%2?'#efe8d6':'#f8f3e4',4.3-i*3.5,3.02-.02*i,-26.7,3.5,.07,4.4,0,-.12)
 for(const x of [6,-1,-8]){cyl('#efe8d6',x,1.35,-28.7,.055,2.7);cyl('#efe8d6',x,1.35,-24.7,.055,2.7)}
 for(const x of [4.4,1,-4.6,-7.6])b(hueco,x,1.6,-24.53,2.2,2.4,.08)
 // Cinco banderas en la terraza.
 const banderas=[['#3f9a4d','#f4f4ef','#c23b34'],['#2f4d8f','#f4f4ef','#c23b34'],['#c23b34','#e8b93a','#c23b34'],['#2f4d8f','#2f4d8f','#2f4d8f'],['#4a7ab5','#f4f4ef','#4a7ab5']]
 banderas.forEach((c,i)=>{
   const x=-3.2-i*1.1;cyl('#f4f4ef',x,12.6,-23.9,.035,3.2)
   c.forEach((v,j)=>i===2||i===4?b(v,x-.4,13.95-j*.17,-23.9,.75,.17,.03):b(v,x-.16-j*.25,13.78,-23.9,.25,.52,.03))
 })
}
