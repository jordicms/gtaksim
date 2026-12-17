// Small original glTF 2.0 scene for exercising the full loader, including a
// two-bone skin, two primitives, blend material, tangents, morph and clip.
export function fixture({texture,external=false}={}){
 const chunks=[],views=[],accessors=[]
 let offset=0
 function attr(type,array,extra={}){
   const bytes=new Uint8Array(array.buffer)
   const size={VEC2:2,VEC3:3,VEC4:4,SCALAR:1}[type]
   views.push({buffer:0,byteOffset:offset,byteLength:bytes.length})
   chunks.push(bytes)
   offset+=bytes.length
   accessors.push({bufferView:views.length-1,componentType:array instanceof Float32Array?5126:5121,
     count:array.length/size,type,...extra})
   return accessors.length-1
 }
 const f=(t,a,e)=>attr(t,new Float32Array(a),e)
 const attributes={
   POSITION:f('VEC3',[0,0,0,1,0,0,0,1,0],{min:[0,0,0],max:[1,1,0]}),
   NORMAL:f('VEC3',[0,0,1,0,0,1,0,0,1]),
   TANGENT:f('VEC4',[1,0,0,1,1,0,0,1,1,0,0,1]),
   TEXCOORD_0:f('VEC2',[0,0,1,0,0,1]),
   JOINTS_0:attr('VEC4',new Uint8Array([0,0,0,0,0,0,0,0,1,0,0,0])),
   WEIGHTS_0:f('VEC4',[1,0,0,0,1,0,0,0,1,0,0,0])
 }
 const morph=f('VEC3',[0,0,0,0,0,0,0,0,.2],{min:[0,0,0],max:[0,0,.2]})
 const input=f('SCALAR',[0,1],{min:[0],max:[1]})
 const output=f('VEC3',[0,1,0,.5,1,0])
 const bytes=new Uint8Array(offset)
 let p=0
 for(const chunk of chunks){bytes.set(chunk,p);p+=chunk.byteLength}
 const data={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],
   nodes:[{name:'Pivote',translation:[1,2,-3],children:[1,2]},
     {name:'Modelo',mesh:0,skin:0},{name:'Raiz',children:[3]},{name:'Punta',translation:[0,1,0]}],
   skins:[{joints:[2,3],skeleton:2}],
   meshes:[{weights:[0],primitives:[0,1].map(material=>({attributes,material,targets:[{POSITION:morph}]}))}],
   materials:[{name:'Opaco',pbrMetallicRoughness:{metallicFactor:.31,roughnessFactor:.48}},
     {name:'Velo',doubleSided:true,alphaMode:'BLEND',pbrMetallicRoughness:{baseColorFactor:[1,1,1,.4]}}],
   animations:[{name:'Viento',channels:[{sampler:0,target:{node:3,path:'translation'}}],samplers:[{input,output}]}],
   accessors,bufferViews:views,buffers:[{byteLength:bytes.length,
     uri:external?'geometria.bin':'data:application/octet-stream;base64,'+btoa(String.fromCharCode(...bytes))}]}
 if(texture){
   data.images=[{uri:texture},{uri:texture}]
   data.samplers=[{}, {wrapS:33071,wrapT:33071}]
   data.textures=[{source:0,sampler:0},{source:1,sampler:1}]
   const m=data.materials[0]
   m.pbrMetallicRoughness.baseColorTexture={index:0}
   m.pbrMetallicRoughness.metallicRoughnessTexture={index:1}
   m.normalTexture={index:1};m.occlusionTexture={index:1}
 }
 return {bytes:new TextEncoder().encode(JSON.stringify(data)).buffer,binary:bytes}
}
