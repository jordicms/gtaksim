// Cambia un trozo de una textura de datos sin rehacerla entera. Three también
// sabe, pero fila a fila y preguntando antes a la tarjeta: son de 5 a 10 ms de
// espera cada vez. Quien llama ya ha escrito lo mismo en los datos de la textura.
export const tarjeta={renderer:null}
// Un byte por píxel si la textura es de un solo canal.
export function recortar(textura,x,y,w,h,px){
 const r=tarjeta.renderer,hecha=r?.properties.get(textura).__webglTexture
 // Si aún no se ha usado nunca, se subirá entera la primera vez.
 if(!hecha){textura.needsUpdate=true;return}
 const gl=r.getContext(),corto=textura.internalFormat==='RGB565',media=!corto&&px instanceof Uint16Array,uno=!corto&&!media&&px.length===w*h
 r.state.bindTexture(gl.TEXTURE_2D,hecha)
 gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false)
 gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false)
 gl.pixelStorei(gl.UNPACK_ALIGNMENT,corto?2:1)
 gl.texSubImage2D(gl.TEXTURE_2D,0,x,y,w,h,corto?gl.RGB:media?gl.RG:uno?gl.RED:gl.RGBA,corto?gl.UNSIGNED_SHORT_5_6_5:media?gl.HALF_FLOAT:gl.UNSIGNED_BYTE,px)
 if(textura.generateMipmaps)gl.generateMipmap(gl.TEXTURE_2D)
}
