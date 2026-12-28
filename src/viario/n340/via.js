import {trazado,perfil} from '../carretera/trazado.js'
import {explanacion} from '../carretera/explanacion.js'

// La N-340 pasa muy en diagonal sobre la vía del tren (Z 3732…3852). La nacional sube en
// terraplén y la vía baja a una trinchera con muros; por la boca norte la tapa una losa y por
// la sur, vigas al aire. Planta del mapa y vista aérea; las cotas son estimadas: el relieve
// público no trae ninguno de los dos desniveles.
// Entre las dos bocas el terreno es el de arriba: por debajo no pasa nadie.
export const BOCAS=[3732,3852],ANCHO=5
export const ejeVia=trazado([[-1477.85,3185.5],[-1456,3737],[-1454.35,3842.65],[-1454.75,3916.9],[-1455.35,3940.5],[-1458.4,4012.9]])
export const ejeN=trazado([[-1386.6,3467.8],[-1410.8,3600.6],[-1441.5,3737.5],[-1455.2,3791.9],[-1469.1,3845.1],[-1486.5,3905.3],[-1492.6,3924.9],[-1530,4040.6],[-1564.1,4133.8]])
export const cotaN=perfil([[3540,24.85],[3580,25.2],[3640,26.55],[3700,27.8],[3750,28.35],[3800,28.4],[3850,27.85],[3912,26.1],[3980,24.1],[4040,22.45],[4085,21.4],[4110,21.05]])
export const cotaVia=perfil([[3440,27.1],[3480,26.65],[3520,26],[3600,24.55],[3680,23.1],[3732,22.25],[3790,22],[3852,21.95],[3917,21.95],[3941,21.85],[3980,21.2]])
const suave=(a,b)=>t=>{const f=Math.max(0,Math.min(1,(t-a)/(b-a)));return f*f*(3-2*f)}
const enZ=e=>z=>{let a=0,b=e.length;for(let i=0;i<30;i++){const m=(a+b)/2;e.at(m)[1]<z?a=m:b=m}return a}
export const viaEnZ=enZ(ejeVia),nEnZ=enZ(ejeN)
export const xVia=z=>ejeVia.at(viaEnZ(z))[0],xN=z=>ejeN.at(nEnZ(z))[0]
// Muros de la trinchera, por Z. Más allá la tierra baja en talud.
export const MUROS=[[3640,BOCAS[0]],[BOCAS[1],3905]]
const entra=suave(3540,3560),sale=suave(4110,4090),baja=suave(3440,3480),sube=suave(3980,3950)
export const obraVia=explanacion([
 {nombre:'N-340 sobre la vía',eje:ejeN,semi:[7.4,7.4],talud:.5,manda:true,cota:s=>cotaN(ejeN.at(s)[1]),fuerza:s=>{const z=ejeN.at(s)[1];return entra(z)*sale(z)}},
 {nombre:'vía',eje:ejeVia,semi:[ANCHO,ANCHO],talud:.5,desmonte:.7,cota:s=>cotaVia(ejeVia.at(s)[1]),fuerza:s=>{const z=ejeVia.at(s)[1];return baja(z)*sube(z)},
   vale:(x,z)=>z<BOCAS[0]||z>BOCAS[1],
   pie:s=>{const z=ejeVia.at(s)[1];return z>MUROS[0][0]&&z<MUROS[1][1]?90:z>3500&&z<=MUROS[0][0]?Math.max(0,3-(MUROS[0][0]-z)*.15):0}}
])
export const cercaVia=(x,z,r=0)=>x> -1592-r&&x< -1358+r&&z>3420-r&&z<4125+r
// La malla del borde va a doble paso, menos junto a las bocas, donde se juntan muros y calzada.
export const enMediaVia=(x,z)=>!BOCAS.some(b=>Math.abs(z-b)<12&&Math.abs(x-xVia(b))<18)
// Ni árboles ni matas en la trinchera ni sobre las losas.
export const enTrinchera=(x,z,r=0)=>z>3450&&z<3965&&Math.abs(x-xVia(z))<ANCHO+1.2+r
// Lo que se ve de los carriles y del barranco: se cortan donde pasan por debajo.
export const corta=(a,b,dentro)=>{
 const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*4)),en=t=>[a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n],o=[];let d
 for(let i=0;i<=n;i++){const si=!dentro(...en(i));if(si)d??=i;if(d!==undefined&&(!si||i===n)){const f=si?i:i-1;if(f>d)o.push([en(d),en(f)]);d=undefined}}
 return o
}
export const libraNacional=linea=>{
 const [k,a,b,...resto]=linea
 if(k!=='rail'||a[0]>-1440||a[0]<-1475||Math.max(a[1],b[1])<BOCAS[0]||Math.min(a[1],b[1])>BOCAS[1])return [linea]
 return corta(a,b,(x,z)=>z>=BOCAS[0]&&z<=BOCAS[1]).map(([p,q])=>[k,p,q,...resto])
}
export const barrancoVisto=(a,b)=>cercaVia(...a)||cercaVia(...b)?corta(a,b,(x,z)=>ejeN.project(x,z).d<13):[[a,b]]
