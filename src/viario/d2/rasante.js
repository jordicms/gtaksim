// La línea de costa rodea el espigón de Els Terrers y avanza 77 m entre
// Z 868,8 y 918,8. La cota del llano depende de la distancia al mar, así
// que ese saliente dejaba una loma de casi dos metros desde Jaume I hasta
// la bolera, con un escalón del 21 % en el cruce de Ferrocarril. Tierra
// adentro se mide desde la cuerda que une los dos arranques. La playa y el
// propio espigón, al este de X = −200, conservan su relieve.
const norte=[9.6,868.8],sur=[15.4,934.2],punta=[92.7,918.8]
export function sinEspigon(x,z){
 if(x>-200||z<=norte[1]||z>=sur[1])return 0
 const a=z<punta[1]?norte:punta,b=z<punta[1]?punta:sur
 const costa=a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])
 const cuerda=norte[0]+(sur[0]-norte[0])*(z-norte[1])/(sur[1]-norte[1])
 return costa-cuerda
}
