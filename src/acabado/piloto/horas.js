import * as T from 'three'
import {Ventana} from './ventana.js'
import {peso,enAlguna,rozan,falta} from './zona.js'
import {terreno,terrenoGLSL,prepararTerreno,BORDE} from './terreno.js'
import {abierto} from '../locales/bajo.js'
import {calles} from '../calles/indice.js'

// Tarde y noche del acabado. Todas las farolas de las calles registradas
// alumbran a la vez desde un mapa visto en planta que sigue al jugador, y los
// locales abiertos echan luz a la acera. Sustituye ahí a las cuatro luces que
// seguían a la cámara.
const {smoothstep,clamp}=T.MathUtils
const PASO=.75,PUNTOS=64,ALTO=4,ALCANCE=16,DESVIO=16,FUERZA=2,BOMBILLA=4.07

// Un trozo del mapa, {x,z,paso,w,h}. Por punto: fuerza de las farolas, hacia
// dónde queda la luz y luz de escaparate.
export function hornear(datos,farolas,{x:X,z:Z,paso,w,h}){
 const suma=new Float32Array(w*h*3)
 for(const [x,,z,tipo] of farolas){
   const corta=tipo==='terrace',R=corta?6:ALCANCE,f=corta?.3:1,u=(x-X)/paso,v=(z-Z)/paso,r=R/paso
   for(let j=Math.max(0,Math.floor(v-r));j<Math.min(h,v+r);j++)for(let i=Math.max(0,Math.floor(u-r));i<Math.min(w,u+r);i++){
     const dx=(u-i-.5)*paso,dz=(v-j-.5)*paso,d=dx*dx+dz*dz
     if(d>R*R)continue
     const e=f*ALTO*ALTO/(d+ALTO*ALTO)*(1-d/(R*R))**2,k=(i+j*w)*3
     suma[k]+=e;suma[k+1]+=e*dx;suma[k+2]+=e*dz
   }
 }
 for(let i=0;i<w*h;i++){
   const e=suma[i*3]
   datos[i*4]=Math.min(255,Math.round(e/FUERZA*255))
   for(const n of [1,2])datos[i*4+n]=Math.round(127.5+127.5*clamp(e?suma[i*3+n]/e/DESVIO:0,-1,1))
 }
}
// Hasta dónde llega la luz de un local, en metros desde su centro.
const abarca=l=>l.W/2+7
export function escaparates(datos,locales,hora,{x:X,z:Z,paso,w,h}){
 for(const l of locales){
   const fuerza=abierto(l.horas,hora)?1:.16,R=abarca(l),[ox,,oz]=l.o
   for(let j=Math.max(0,Math.floor((oz-R-Z)/paso));j<Math.min(h,(oz+R-Z)/paso);j++)for(let i=Math.max(0,Math.floor((ox-R-X)/paso));i<Math.min(w,(ox+R-X)/paso);i++){
     const dx=X+(i+.5)*paso-ox,dz=Z+(j+.5)*paso-oz,u=Math.abs(dx*l.u[0]+dz*l.u[2]),v=dx*l.v[0]+dz*l.v[2]
     if(v<=0||v>7)continue
     const e=fuerza*smoothstep(v,-.1,.9)*(1-v/7)**1.7*(1-smoothstep(u,l.W*.32,l.W/2+.6+v*.7)),k=(i+j*w)*4+3
     datos[k]=Math.min(255,datos[k]+Math.round(e*200))
   }
 }
}

// Los valores se comparten entre todos los materiales: Three copia los uniformes
// al crear cada uno, así que estos se devuelven a sí mismos.
const unico=o=>(o.clone=()=>o,o)
export const farolas={
 farolasMapa:{value:null},
 farolasSitio:{value:null},
 farolasLuz:{value:unico(new T.Color(0,0,0))},
 farolasTienda:{value:unico(new T.Color(0,0,0))}
}
// Lo que hace falta para rellenar el mapa; lo pone `horas`.
const fuente={cerca:()=>[],locales:[],hora:0}
let mapa
const bucle='#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )'
export function prepararFarolas(){
 const c=T.ShaderChunk
 if(c.lights_pars_begin.includes('farolasMapa'))return
 if(c.lights_fragment_begin.split(bucle).length!==2)throw Error('Ha cambiado el bucle de luces de Three')
 const lado=PASO*PUNTOS
 mapa=new Ventana({paso:PASO,puntos:PUNTOS,losas:11,nombre:'Luz de farolas',llenar(d,x,z){
   const suyas=rozan(x,z,lado,BORDE)
   if(!suyas.length)return false
   const trozo={x,z,paso:PASO,w:PUNTOS,h:PUNTOS}
   hornear(d,fuente.cerca(x,z,lado),trozo)
   escaparates(d,fuente.locales.filter(l=>falta(l.o[0],l.o[2],{x0:x,x1:x+lado,z0:z,z1:z+lado})<abarca(l)),fuente.hora,trozo)
   // La luz se corta a la misma distancia de la calle por todos los lados.
   if(!suyas.some(({marco:m})=>x>=m.x0-BORDE&&x+lado<=m.x1+BORDE&&z>=m.z0-BORDE&&z+lado<=m.z1+BORDE))
     for(let j=0,k=0;j<PUNTOS;j++)for(let i=0;i<PUNTOS;i++,k+=4)if(!suyas.some(c=>falta(x+(i+.5)*PASO,z+(j+.5)*PASO,c.marco)<BORDE))d[k]=d[k+3]=0
 }})
 farolas.farolasMapa.value=unico(mapa.textura);farolas.farolasSitio.value=unico(mapa.sitio)
 prepararTerreno()
 for(const n of ['standard','physical','lambert','phong','toon'])Object.assign(T.ShaderLib[n].uniforms,Object.fromEntries([...Object.entries(farolas),...['terrenoMapa','terrenoSitio'].map(k=>[k,terreno[k]])].map(([k,{value}])=>[k,{value}])))
 c.lights_pars_begin+=terrenoGLSL+`
 uniform sampler2D farolasMapa;
 uniform vec4 farolasSitio;
 uniform vec3 farolasLuz,farolasTienda;
 `
 c.lights_fragment_begin=c.lights_fragment_begin.replace(bucle,()=>`#if defined( RE_Direct )
	if(farolasLuz.r>0.){
		vec3 fp=(vec4(geometryPosition,0.)*viewMatrix).xyz+cameraPosition,fn=(vec4(geometryNormal,0.)*viewMatrix).xyz;
		// Un paso hacia fuera: la fachada lee la acera y no el interior de la casa.
		vec2 fq=fp.xz+fn.xz*.6,fd=abs(fp.xz-farolasSitio.xy);
		float lejos=1.-smoothstep(farolasSitio.w-40.,farolasSitio.w,max(fd.x,fd.y));
		if(lejos>0.){
			vec4 fm=texture2D(farolasMapa,fq*farolasSitio.z);
			fm.ra*=lejos;
			float alto=fp.y-suelo(fp.xz)-${(BOMBILLA-ALTO).toFixed(2)};
			vec3 hacia=vec3(0.,${ALTO.toFixed(1)}-alto,0.);
			hacia.xz=(fm.gb*2.-1.)*${DESVIO.toFixed(1)};
			float llano=dot(hacia.xz,hacia.xz);
			directLight.color=farolasLuz*fm.r*min(2.2,(llano+${(ALTO*ALTO).toFixed(1)})/(llano+hacia.y*hacia.y+1.2));
			directLight.direction=normalize((viewMatrix*vec4(hacia,0.)).xyz);
			directLight.visible=fm.r>0.;
			RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
			reflectedLight.indirectDiffuse+=farolasTienda*fm.a*(.5+.5*max(0.,fn.y))*(1.-smoothstep(1.6,4.6,alto))*BRDF_Lambert(material.diffuseColor);
		}
	}
#endif

`+bucle)
}

// Lo que pide cada hora. Se guía por la altura del sol, no por el reloj.
export function momento(sol,luz){
 return {
   noche:1-luz,
   // Sol rasante: de una hora antes de ponerse hasta que desaparece.
   dorado:(1-smoothstep(sol,.1,.42))*smoothstep(sol,-.03,.05),
   // El cielo guarda luz un buen rato después.
   crepusculo:smoothstep(sol,-.3,-.02)*(1-smoothstep(sol,.02,.3))
 }
}
const c=s=>new T.Color(s)
const tono={
 sol:c('#ff9a45'),bordeDorado:c('#ffb45e'),altoDorado:c('#3f82b8'),
 bordeAzul:c('#8a8ba0'),altoAzul:c('#1b4a80'),bordeNoche:c('#2a2d35'),altoNoche:c('#0c1119'),
 rellenoDorado:c('#b8b4d6'),rellenoAzul:c('#8c9fdc'),rellenoNoche:c('#8ea2d6'),
 sueloDorado:c('#c08a5c'),sueloNoche:c('#6a5a4c'),
 farola:c('#ffb466'),tienda:c('#ffd8a2')
}
export function horas({scene,sun,fill,world,camera},locales){
 const luces=scene.children.filter(o=>o.isPointLight&&o.distance===15),cielo=world.dome.material.uniforms
 // Farolas por casillas del tamaño de una losa: solo las que pueden importar.
 const lado=PASO*PUNTOS,casillas=new Map(),abiertos=new Map()
 // Y las que una calle añade por su cuenta: guirnaldas y toldos de terraza.
 for(const l of [...world.lights,...calles.flatMap(c=>c.luces?.()??[])])if(enAlguna(l[0],l[2],BORDE)){
   const k=Math.floor(l[0]/lado)+','+Math.floor(l[2]/lado)
   casillas.has(k)?casillas.get(k).push(l):casillas.set(k,[l])
 }
 fuente.locales=locales
 fuente.cerca=(x,z)=>{
   const out=[],i=Math.round(x/lado),j=Math.round(z/lado)
   for(let b=j-1;b<=j+1;b++)for(let a=i-1;a<=i+1;a++)out.push(...casillas.get(a+','+b)??[])
   return out
 }
 // Un local que abre, cierra o acaba de cargarse rehace solo su trozo.
 function horarios(h){
   fuente.hora=h
   for(const l of locales){
     const a=abierto(l.horas,h),R=abarca(l),[x,,z]=l.o
     if(abiertos.get(l)===a)continue
     abiertos.set(l,a);mapa.rehacer({x0:x-R,x1:x+R,z0:z-R,z1:z+R})
   }
 }
 let turno=0
 return {
   apagar(){farolas.farolasLuz.value.setRGB(0,0,0)},
   actualizar(rhythm){
     const {noche,dorado,crepusculo}=momento(cielo.sunDir.value.y,rhythm.light)
     const encendida=smoothstep(noche,.06,.6)
     if(encendida>0){if(turno++%30===0)horarios(rhythm.h);mapa.seguir(camera.position.x,camera.position.z,turno===1?200:1,turno===1?null:'luz')}
     farolas.farolasLuz.value.copy(tono.farola).multiplyScalar(4.6*encendida)
     farolas.farolasTienda.value.copy(tono.tienda).multiplyScalar(5*encendida)
     for(const l of luces)if(enAlguna(l.position.x,l.position.z,BORDE))l.intensity=0
     world.glow.uniforms.lampStrength.value*=1-peso(camera.position.x,camera.position.z)
     if(dorado+crepusculo+noche<.01)return 1
     // Cielo: brasa en el borde y azul limpio arriba; de noche, azul casi negro.
     const borde=cielo.skyEdge.value,alto=cielo.skyTop.value
     borde.lerp(tono.bordeDorado,.8*dorado);alto.lerp(tono.altoDorado,.8*dorado)
     borde.lerp(tono.bordeNoche,noche*(1-crepusculo));alto.lerp(tono.altoNoche,noche*(1-crepusculo))
     borde.lerp(tono.bordeAzul,.85*noche*crepusculo);alto.lerp(tono.altoAzul,Math.min(1,1.3*noche)*crepusculo)
     scene.fog.color.lerp(borde,.6*Math.max(dorado,noche))
     sun.color.lerp(tono.sol,.6*dorado);sun.intensity*=1+1.7*dorado
     // Lo que no toca ninguna farola queda azul y oscuro, pero se distingue.
     fill.color.lerp(tono.rellenoDorado,.5*dorado).lerp(tono.rellenoAzul,noche*crepusculo).lerp(tono.rellenoNoche,noche*(1-crepusculo))
     fill.groundColor.lerp(tono.sueloDorado,.5*dorado).lerp(tono.sueloNoche,noche)
     fill.intensity+=noche*(.34+.75*crepusculo)
     return 1+.24*dorado+.42*noche
   }}
}
