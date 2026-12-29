import * as T from 'three'
import {anchorShadow} from '../../sky.js'

// Segunda capa de sombras. La de siempre sigue dando el detalle a 36 m; esta
// cubre 150 m con menos resolución. Es una luz apagada que solo aporta su mapa:
// el sol lee las dos y pasa de una a otra en el borde de la primera. Con la del sol en
// negativo solo se lee la lejana, donde no está el jugador: así se dibuja el reflejo.
const bucle='#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )'
const capas=`#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS == 2 && ( UNROLLED_LOOP_INDEX == 0 )
		if(directLight.visible && receiveShadow){
			vec4 cercaP=vDirectionalShadowCoord[0],lejosP=vDirectionalShadowCoord[1];
			DirectionalLightShadow cercaS=directionalLightShadows[0],lejosS=directionalLightShadows[1];
			vec2 borde=abs(cercaP.xy/cercaP.w-.5)*2.;
			float paso=(cercaS.shadowIntensity<0.?1.:smoothstep(.78,.97,max(borde.x,borde.y)))*lejosS.shadowIntensity;
			float tapa=1.;
			if(paso<1.)tapa=getShadow(directionalShadowMap[0],cercaS.shadowMapSize,cercaS.shadowIntensity,cercaS.shadowBias,cercaS.shadowRadius,cercaP);
			if(paso>0.){
				vec2 fin=abs(lejosP.xy/lejosP.w-.5)*2.;
				float lejana=getShadow(directionalShadowMap[1],lejosS.shadowMapSize,1.,lejosS.shadowBias,lejosS.shadowRadius,lejosP);
				tapa=mix(tapa,mix(lejana,1.,smoothstep(.86,1.,max(fin.x,fin.y))),paso);
			}
			directLight.color*=tapa;
		}
		#elif defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS != 2 && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )`

// Curva de película: AgX para que ni la cal ni las lonas quemen, y encima algo de
// contraste, calidez y color, que AgX por sí sola deja demasiado apagados.
const revelado=`vec3 CustomToneMapping( vec3 color ) {
	vec3 c=clamp(AgXToneMapping(color),0.,1.);
	c=pow(c,vec3(1.42));
	float l=dot(c,vec3(.2126,.7152,.0722));
	c=max(vec3(0.),mix(vec3(l),c,1.46));
	return c*mix(vec3(.985,1.,1.03),vec3(1.035,1.005,.96),smoothstep(.05,.6,l));
}`
// Antes de compilar el primer material.
export function prepararSombras(){
 const {lights_fragment_begin:codigo}=T.ShaderChunk
 if(codigo.includes('cercaP'))return
 const i=codigo.indexOf('DirectionalLightShadow directionalLightShadow;'),j=codigo.indexOf(bucle,i)
 if(i<0||j<0)throw Error('Ha cambiado el bucle de luces de Three')
 const sin='vec3 CustomToneMapping( vec3 color ) { return color; }',tonos=T.ShaderChunk.tonemapping_pars_fragment
 if(!tonos.includes(sin))throw Error('Ha cambiado la curva de color de Three')
 T.ShaderChunk.tonemapping_pars_fragment=tonos.replace(sin,()=>revelado)
 T.ShaderChunk.lights_fragment_begin=codigo.slice(0,j)+capas+codigo.slice(j+bucle.length)
}

export function sombrasLejanas(scene,renderer,sun,small){
 const luz=new T.DirectionalLight(0x000000,0),radio=small?110:150
 luz.name='Sombras lejanas'
 luz.layers.enable(1);luz.layers.enable(2)
 luz.shadow.mapSize.set(small?1024:2048,small?1024:2048)
 Object.assign(luz.shadow.camera,{left:-radio,right:radio,top:radio,bottom:-radio,near:1,far:620})
 luz.shadow.camera.updateProjectionMatrix()
 luz.shadow.bias=-.00022;luz.shadow.normalBias=.3;luz.shadow.radius=1.1
 luz.shadow.autoUpdate=false
 scene.add(luz,luz.target)
 const centro=new T.Vector3(1e6,0,0),rumbo=new T.Vector3(),visto=new T.Vector3(),mira=new T.Vector3()
 let cuadros=0,ancho=0
 return {luz,
   actualizar(camera,activa,frenar){
     luz.castShadow=sun.castShadow
     luz.shadow.intensity=activa?1:0
     if(!sun.castShadow)return
     // Sin mapa, Three enlaza una textura que no admite comparación.
     if(!luz.shadow.map)luz.shadow.needsUpdate=true
     if(!activa){centro.x=1e6;return}
     rumbo.subVectors(sun.position,sun.target.position).normalize()
     // Un poco por delante de la cámara: detrás no se ven sombras lejanas.
     camera.getWorldDirection(mira).setY(0).normalize()
     mira.multiplyScalar(radio*.55).add(camera.position)
     mira.y=sun.target.position.y
     cuadros++
     // Los edificios no se mueven. Basta rehacerla al avanzar o al girar el sol.
     const lejos=mira.distanceTo(centro)>radio*.1,giro=rumbo.dot(visto)<.99999
     if(!lejos&&!giro&&cuadros<(frenar?90:45)&&ancho===luz.shadow.mapSize.x)return
     if(cuadros<4&&luz.shadow.map)return
     cuadros=0;ancho=luz.shadow.mapSize.x
     centro.copy(mira);visto.copy(rumbo)
     anchorShadow(luz,rumbo,mira.x,mira.y,mira.z)
     luz.shadow.needsUpdate=true
   }}
}
