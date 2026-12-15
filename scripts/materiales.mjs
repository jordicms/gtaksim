// Optional asset preparation, never run during play or a normal build.
// One smoothed luminance channel with baked occlusion, two independent
// linear OpenGL normal axes and a roughness channel, all tileable.
// The source order is also the layer index used by the shaders.
import {execFileSync} from 'node:child_process'
import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {join} from 'node:path'
import {materials,resolution as size} from '../src/surfaceTypes.js'

const [input,...options]=process.argv.slice(2)
if(!input)throw Error('Indica la carpeta con los originales de Poly Haven.')
const hashes=JSON.parse(readFileSync('assets/materiales.json','utf8'))
const width=size*4,height=size*materials.length,area=size*size
const output=Buffer.alloc(width*height*3)
const clamp=x=>Math.round(Math.max(0,Math.min(x,255)))
mkdirSync(input,{recursive:true})
function plane(id,channel,format='gray'){
 const file=id+'_'+channel+'_1k.jpg',path=join(input,file)
 if(options.includes('--descargar')&&!existsSync(path)){
   const src='https://dl.polyhaven.org/file/ph-assets/Textures/jpg/1k/'+id+'/'+file
   execFileSync('curl',['-fLsS','--proto','=https',src,'-o',path])
 }
 if(createHash('sha256').update(readFileSync(path)).digest('hex')!==hashes[file])throw Error('Fuente inesperada '+file)
 const pixels=execFileSync('magick',[path,'-filter','Lanczos','-resize',size+'x'+size,'-depth','8',format+':-'])
 if(pixels.length!==area*(format==='rgb'?3:1))throw Error(file)
 return pixels
}
for(const [layer,[id]] of materials.entries()){
 const color=plane(id,'diff'),normals=plane(id,'nor_gl','rgb'),occlusion=plane(id,'ao'),finish=plane(id,'rough')
 const gray=color.reduce((n,x)=>n+x,0)/area,ao=occlusion.reduce((n,x)=>n+x,0)/area
 for(let i=0;i<area;i++){
   // Keep the original wall colour. A grey value of 128 is a unit multiplier.
   const tone=128*(.08+.92*color[i]/gray)*Math.sqrt((occlusion[i]+13)/(ao+13))
   const pixel=[clamp(tone),normals[3*i],normals[3*i+1],finish[i]]
   for(let c=0;c<4;c++){
     const x=c*size+i%size,y=layer*size+Math.floor(i/size)
     const j=(y*width+x)*3
     output[j]=output[j+1]=output[j+2]=pixel[c]
   }
 }
}
const file=execFileSync('cwebp',['-quiet','-q','85','-m','6','-o','-','--','-'],{
 input:Buffer.concat([Buffer.from('P6\n'+width+' '+height+'\n255\n'),output]),maxBuffer:4*1024*1024})
if(file.toString('ascii',8,12)!=='WEBP')throw Error('Atlas de materiales inválido')
writeFileSync('assets/relieve.webp',file)
console.log(materials.length+' materiales de '+size+' px · '+file.length+' bytes')
