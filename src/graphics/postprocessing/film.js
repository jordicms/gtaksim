// Keep the original three-pass path and the exact 14-sample kernel. The
// laboratory switches each feature independently without another framebuffer.
export function filmControls(){
 const ao={value:true},bloom={value:true},natural={value:false}
 return {
   enabled:true,samples:4,get bloom(){return bloom.value},
   set(options){
     ao.value=options.ao
     bloom.value=options.bloom
     natural.value=!!options.natural
   },
   configure(film){
     Object.assign(film.uniforms,{labOcclusion:ao,labBloom:bloom,labNeutral:natural})
     const edits=[
       ['c*=1.-contact(p)','if(labOcclusion)c*=1.-contact(p)'],
       ['vec2 r=pixel*4.85;','if(labBloom){vec2 r=pixel*4.85;'],
       ['c+=glow*.009;','c+=glow*.009;}'],
       ['float grey=dot(c,','if(!labNeutral){float grey=dot(c,'],
       ['gl_FragColor=vec4(max(c,','}gl_FragColor=vec4(max(c,']
     ]
     for(const [src,replacement] of edits){
       if(!film.fragmentShader.includes(src))throw Error('Ha cambiado el filtro óptico de Brisa')
       film.fragmentShader=film.fragmentShader.replace(src,replacement)
     }
     film.fragmentShader='uniform bool labOcclusion,labBloom,labNeutral;\n'+film.fragmentShader
   }
 }
}
