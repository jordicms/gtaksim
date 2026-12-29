// El terreno y los árboles del monte llevan su propia bruma, muy floja, para que las
// montañas se vean desde lejos. Con la niebla que pide otro juego (src/ciudad.js) asomaban
// sin velar al fondo de la calle: encima de la suya va también esa. Brisa no la usa, y sus
// sombreadores no cambian.
export const ajena={usada:false,fuerza:{value:0}}
export function velo(shader){
 if(!ajena.usada)return ''
 shader.uniforms.nieblaAjena=ajena.fuerza
 shader.fragmentShader='uniform float nieblaAjena;\n'+shader.fragmentShader
 return 'gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,nieblaAjena*(1.-exp(-fogDensity*fogDensity*vFogDepth*vFogDepth)));'
}
