// La costa avanza hacia el mar en dos sitios: 80 m entre Z 800 y 868,8, y
// 115 m en el espigón de Vallet Chornet, entre Z 1207,6 y 1275,4. La cota del
// llano depende de la distancia al mar y esos salientes dejaban lomas que no
// existen, con cuestas del 11 % y del 47 % en Ferrocarril y del 18 % en Jaume I.
// Tierra adentro se mide desde la cuerda que une los dos extremos. La playa,
// al este de X = −200, no cambia.
const salientes=[[[-70.8,800],[9.6,868.8]],[[-57.2,1207.6],[-52,1275.4]]]
export function sinEntrante(x,z,costa){
 if(x>-200)return 0
 for(const [desde,hasta] of salientes)if(z>desde[1]&&z<hasta[1]){
   const t=(z-desde[1])/(hasta[1]-desde[1])
   return costa-(desde[0]+(hasta[0]-desde[0])*t)
 }
 return 0
}
