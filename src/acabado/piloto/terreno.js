import * as T from 'three'
import {Ventana} from './ventana.js'
import {margen,peso,rozan} from './zona.js'

// Cota del suelo y peso del acabado alrededor del jugador, cada 4 m. Lo leen
// los materiales, para saber dónde empieza cada pared, y la luz de las farolas.
const unico=o=>(o.clone=()=>o,o)
export const terreno={terrenoMapa:{value:null},terrenoSitio:{value:null}}
// Hasta dónde llega lo que necesita cota: la luz de una farola del borde.
export const BORDE=45
export function prepararTerreno(){
 if(terreno.ventana)return terreno.ventana
 const paso=4,puntos=24,media=T.DataUtils.toHalfFloat
 const v=terreno.ventana=new Ventana({paso,puntos,losas:13,media:true,canales:2,nombre:'Cota y peso',llenar(d,x,z){
   if(!terreno.altura||!rozan(x,z,paso*puntos,BORDE+30).length)return false
   for(let j=0;j<puntos;j++)for(let i=0;i<puntos;i++){
     const a=x+(i+.5)*paso,b=z+(j+.5)*paso,k=(j*puntos+i)*2
     d[k]=media(terreno.altura(a,b));d[k+1]=media(peso(a,b))
   }
 }})
 terreno.terrenoMapa.value=unico(v.textura);terreno.terrenoSitio.value=unico(v.sitio)
 return v
}
// Va en la cabecera de los materiales y en las luces, a veces en los dos.
export const terrenoGLSL=`
 #ifndef TERRENO
 #define TERRENO
 uniform sampler2D terrenoMapa;
 uniform vec4 terrenoSitio;
 float suelo(vec2 p){return texture2D(terrenoMapa,p*terrenoSitio.z).r;}
 #endif
`
export const pesoGLSL=`
 uniform float acabado;
 float pesoAcabado(vec2 p){
   vec2 q=abs(p-terrenoSitio.xy);
   return acabado*texture2D(terrenoMapa,p*terrenoSitio.z).g*(1.-smoothstep(terrenoSitio.w-${2*margen}.,terrenoSitio.w,max(q.x,q.y)));
 }
`
