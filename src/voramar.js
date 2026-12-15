// Las ocho secciones catastrales comparten una sola malla. El norte
// termina a tres alturas, la terraza del sur se abre hacia Pilar Coloma.
export function voramar({b,rail,roof,column,windowAt,milk,stone,tile,wood,iron,glass,sky}){
 const lining='#ebdfcb',verde='#226565',gray='#75918c',sash='#714637'
 const white='#fbfaf3'
 function bay(x,z,w,d,h,y=0){
   b(milk,x,y+h/2-.048,z,w,h+.16,d)
   b(lining,x,y+h,z,w+.492,.198,d+.471)
   b(white,x,y+h+.223,z,w+.126,.311,d+.135)
 }
 function cell(x,z,y,side,k){
   const sea=side>0
   function face(c,d,u,v,w,h,l){b(c,x+d*side,y+v,z+u,l,h,w)}
   face(lining,.064,0,1.56,2.77,2.766,.164)
   face(sea?gray:wood,.142,0,1.591,2.511,2.572,.108)
   face(k%3?sky:glass,.208,0,1.599,2.327,2.415,.057)
   for(const u of [-.599,0,.599])face(sea?milk:sash,.257,u,1.561,.052,2.479,.041)
   face(sea?milk:sash,.264,0,2.298,2.321,.059,.028)
   if(sea){
     face(iron,1.488,0,.631,.061,.936,.072)
     face(iron,1.491,1.55,.631,.084,1.1,.081)
     if((k%3)===0)face('#a4b9b4',.279,-.657,1.568,1.038,2.373,.04)
   }else{
     for(const u of [-1.34,1.34])face(wood,.303,u,1.57,.392,2.657,.124)
     if(y>0){
       face(lining,.47,0,.239,2.987,.185,1.027)
       face(iron,.961,0,1.27,3.151,.072,.077)
       face(iron,.966,0,.475,3.151,.056,.073)
       for(let j=-4;j<=4;j++)face(iron,.963,j*.352,.859,.051,.837,.056)
     }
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
     if(row<2||j>=2)cell(6.345,z,y,1,j+row)
     else if(j===0||j===1)cell(-2.446,z,y,1,j+row)
     const x=j<3?-9.793:row<2?-10.813:-9.373
     cell(x,z,y,-1,j+row)
   }
   for(let j=0;j<2;j++)windowAt(-7.848+3.41*j,y+1.692,9.289,1.716,2.502)
   b(milk,-6.173,y+.217,10.119,8.11,.34,1.934)
   if(row>0)rail(-6.173,y+.388,10.941,7.997,verde)
   const zMax=row<2?9.341:1.482,zMin=row===3?-11.111:-24.449
   b(white,7.249,y+.16,(zMax+zMin)/2,1.987,.313,zMax-zMin)
   b(verde,7.908,y+1.255,(zMax+zMin)/2,.094,.084,zMax-zMin)
   b('#a3bfba',7.902,y+.724,(zMax+zMin)/2,.052,.923,zMax-zMin)
   if(row>=2){
     for(const x of [-.949,1.977,4.845])windowAt(x,y+1.729,1.383,1.971,2.399)
     b(white,1.971,y+.191,2.333,9.067,.366,2.228)
     rail(1.965,y+.383,3.393,9.042,verde)
   }
 }
 for(const i of [-1,0,1])windowAt(-5.847+i*1.713,14.379,1.901,1.033,1.505)
 roof(-5.913,15.601,.132,7.768,4.041,1.28)
 b(white,6.959,9.782,-17.955,2.272,.329,13.66)
 b(white,6.947,13.076,-4.774,2.277,.346,13.121)
 for(let j=0;j<4;j++)for(const y of [1.737,4.995]){
   windowAt(-1.114+2.406*j,y,15.322,2.109,2.557)
 }
 b(milk,2.388,3.38,16.663,10.911,.219,2.842)
 rail(2.328,3.488,17.963,10.834,verde)
 b(tile,2.392,6.57,15.684,10.727,.226,2.547,0,.173)
 b(wood,2.391,6.366,16.901,10.775,.221,.169)
 // Pérgola de la playa y bar del lado de levante.
 b(lining,4.821,3.138,17.47,15.747,.291,4.572)
 b(white,10.194,3.115,8.527,5.026,.255,14.087)
 b(verde,4.82,3.609,19.666,15.737,.791,.153)
 b(verde,12.617,3.584,10.533,.176,.784,18.384)
 for(let j=0;j<=5;j++)column(-2.816+j*3.049,19.387,3.037,0,.108)
 for(let j=0;j<=4;j++)column(12.37,2.023+j*3.398,3.025,0,.117)
 for(let j=0;j<=5;j++){
   b(j%2?glass:sky,8.498,1.508,2.982+j*1.979,.27,2.899,1.912)
   b(milk,8.544,1.557,3.935+j*1.977,.391,2.898,.117)
 }
 b(milk,2.653,1.026,-24.722,5.883,1.056,.728)
 for(let j=0;j<5;j++)for(let row=0;row<3;row++){
   const x=-7.567+j*3.119,y=1.709+row*3.198
   b(sash,x,y,-24.526,1.734,1.961,.186)
   b(sky,x,y,-24.659,1.514,1.738,.087)
   b(white,x,y,-24.713,.069,1.756,.079)
 }
}
