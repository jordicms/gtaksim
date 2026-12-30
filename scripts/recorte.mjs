// Saca un trozo de Benicàssim para otro juego, en una carpeta lista para copiar.
//
//   node scripts/recorte.mjs --sitio="Sant Tomàs" --radio=150 --salida=/ruta/ciudad
//   node scripts/recorte.mjs --zona=-1600,-420,-760,60 --nivel=mallas --salida=/ruta/ciudad
//
//   --zona=x1,z1,x2,z2   metros, en las coordenadas de Brisa. O --zona=todo
//   --sitio, --radio     un barrio, un comercio o una calle, y los metros alrededor (150)
//   --nivel              datos (medidas y sitios) o mallas (además, todo ya levantado)
//   --margen             metros de ciudad alrededor de la zona, para que no se vea el borde (30)
//   --llano              suelo a cota cero, sin cuestas
//   --sin-laminas        no pinta los escaparates ni las fachadas: no hace falta Chrome
//
// La salida se explica en docs/base-para-otros-juegos.md. Es estable: si cambia algo que
// rompa a quien la lee, sube FORMATO, aquí y en scripts/recorte/leer.js.
import {execFileSync} from 'node:child_process'
import {copyFile,mkdir,readdir,writeFile} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {gzipSync} from 'node:zlib'
import {delMapa} from '../src/creditos.js'
import {courses,skins} from '../src/housing.js'
import {ciudad} from './recorte/ciudad.mjs'
import {baldosa,comercios,formas} from './recorte/datos.mjs'
import {comunes,empaqueta,mallas,singular,Escaparates,PASO_DETALLE} from './recorte/mallas.mjs'
import {LADO,ancha,busca,limites,toca} from './recorte/zona.mjs'

export const FORMATO=1
function version(){
 try{const [id,fecha]=execFileSync('git',['log','-1','--format=%H %cI'],{encoding:'utf8',cwd:fileURLToPath(new URL('..',import.meta.url)),stdio:['ignore','pipe','ignore']}).trim().split(' ');return {id,fecha}}
 catch{return {id:'sin git',fecha:''}}
}

// Devuelve {info, archivos}: un mapa de nombre a bytes, sin escribir nada.
export async function recorta({zona,sitio,radio=150,nivel='datos',margen=30,llano=false,laminas=true}){
 if(!['datos','mallas'].includes(nivel))throw Error('El nivel es datos o mallas')
 const c=await ciudad(),conMallas=nivel==='mallas'
 let nombre
 if(sitio){
   const {nombre:n,p:[x,z]}=busca(sitio,c.map,c.catalog)
   nombre=n;zona=ancha([x,z,x,z],radio)
 }else if(zona==='todo'){
   const [l,t,r,b]=c.buildings.map(b=>limites(b.p)).reduce((a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])])
   zona=[Math.floor(l),Math.floor(t),Math.ceil(r),Math.ceil(b)]
 }
 if(zona?.length!==4||!zona.every(Number.isFinite)||zona[0]>=zona[2]||zona[1]>=zona[3])throw Error('Falta la zona: x1,z1,x2,z2, con x1 < x2 y z1 < z2')
 const borde=ancha(zona,margen),tiendas=comercios(c,borde),opciones={zona:borde,llano,tiendas},archivos=new Map(),baldosas=[],pendientes=[],escaparates=new Escaparates()
 // Una casa que empieza en la baldosa de al lado puede asomar en la zona.
 const ids=new Set()
 for(let i=Math.floor(borde[0]/LADO);i*LADO<borde[2];i++)for(let j=Math.floor(borde[1]/LADO);j*LADO<borde[3];j++)ids.add(i+','+j)
 for(const [id,casas] of c.cells)if(!ids.has(id)&&casas.some(b=>toca(limites(b.p),borde)))ids.add(id)
 const singulares=new Map(),pinturas=new Set()
 for(const id of [...ids].sort((a,b)=>{const [i,j]=a.split(',').map(Number),[k,l]=b.split(',').map(Number);return i-k||j-l})){
   const [i,j]=id.split(',').map(Number),datos=baldosa(c,i,j,opciones)
   if(!datos)continue
   for(const s of datos.singulares??[]){
     if(!singulares.has(s.n)){const {bytes,...m}=singular(s.n,s.giro);archivos.set('singular-'+s.n+'.bin.gz',bytes);singulares.set(s.n,m)}
     Object.assign(s,{malla:'singular-'+s.n+'.bin.gz'},singulares.get(s.n));delete s.n
   }
   for(const p of datos.pinturas??[])pinturas.add(p.id)
   const archivo='baldosas/'+i+'_'+j,entera=[i*LADO,j*LADO,(i+1)*LADO,(j+1)*LADO]
   const caja=(datos.edificios??[]).map(b=>limites(b.p)).reduce((a,b)=>[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[2],b[2]),Math.max(a[3],b[3])],entera)
   const ficha={i,j,caja,datos:archivo+'.json'}
   archivos.set(ficha.datos,Buffer.from(JSON.stringify(datos)))
   if(conMallas){
     const capas=mallas(c,i,j,opciones,escaparates)
     if(capas){ficha.mallas=archivo+'.bin.gz';pendientes.push([ficha.mallas,capas])}
   }
   baldosas.push(ficha)
 }
 if(!baldosas.length)throw Error('En esa zona no hay ciudad')
 const pequenos=conMallas?escaparates.cierra():null
 // Se empaquetan aquí: hasta que no están todos no se sabe la celda de cada escaparate.
 for(const [n,capas] of pendientes)archivos.set(n,empaqueta(capas))
 const info={
   formato:FORMATO,nivel,nombre,ciudad:{nombre:'Benicàssim',...version()},creditos:delMapa,
   ejes:'metros: x hacia el mar, y hacia arriba, z hacia el sur',zona,margen,llano,lado:LADO,baldosas,comercios:tiendas.lista,formas,laminas:{}
 }
 if(conMallas){
   archivos.set('comunes.bin.gz',empaqueta(await comunes()));info.comunes='comunes.bin.gz'
   Object.assign(info,{detalle:{paso:PASO_DETALLE,formas:['caja','balcon'],campos:['forma','color','x','y','z','ancho','alto','fondo','giro','rx','rz']},pisos:{porLamina:courses,filas:skins.length}})
 }
 if(laminas){
   const {pintor}=await import('./recorte/laminas.mjs'),p=await pintor()
   try{
     const pon=async(nombre,tipo,datos,calidad)=>{const {ancho,alto,bytes}=await p.pinta(tipo,datos,calidad);archivos.set(nombre+'.webp',bytes);info.laminas[nombre]={archivo:nombre+'.webp',ancho,alto}}
     if(conMallas){
       await pon('town','town',{rotulos:c.labels},.73)
       for(const n of ['skin','shops','carpentry'])await pon(n,n)
       if(pequenos.celdas.length)await pon('gallery','gallery',pequenos)
     }else{
       // Un dibujo por comercio, en hojas que caben en cualquier gráfica.
       const alto=136,columnas=15,porHoja=columnas*30,suyos=tiendas.lista.filter(t=>t.dibujo)
       for(let h=0;h*porHoja<suyos.length;h++){
         const hoja=suyos.slice(h*porHoja,(h+1)*porHoja),nombre='comercios-'+(h+1),cols=Math.min(columnas,hoja.length)
         await pon(nombre,'locales',{dibujos:hoja.map(t=>t.dibujo),alto,columnas:cols,filas:Math.ceil(hoja.length/cols)},.89)
         hoja.forEach((t,n)=>{t.lamina=nombre;t.recuadro=[n%cols*alto*2,Math.floor(n/cols)*alto,alto*2,alto]})
       }
     }
     for(const id of pinturas)if(['mural','rosa'].includes(id))await pon(id,id,null,.93)
   }finally{await p.cierra()}
 }
 for(const t of tiendas.lista)delete t.dibujo
 archivos.set('recorte.json',Buffer.from(JSON.stringify(info)))
 return {info,archivos}
}
export async function escribe(carpeta,{archivos}){
 // En una carpeta con otras cosas no se escribe: podrían quedar baldosas de otro recorte.
 const hay=await readdir(carpeta).catch(()=>[])
 if(hay.length&&!hay.includes('recorte.json'))throw Error('La carpeta '+carpeta+' tiene otras cosas. Da una vacía o la de un recorte anterior')
 await mkdir(join(carpeta,'baldosas'),{recursive:true})
 for(const [n,b] of archivos)await writeFile(join(carpeta,n),b)
 await copyFile(new URL('recorte/leer.js',import.meta.url),join(carpeta,'leer.js'))
}
export function pesa({archivos}){
 const p={archivos:archivos.size,datos:0,mallas:0,laminas:0,datosGz:0}
 for(const [n,b] of archivos){
   if(n.endsWith('.json')){p.datos+=b.length;p.datosGz+=gzipSync(b).length}
   else if(n.endsWith('.webp'))p.laminas+=b.length
   else p.mallas+=b.length
 }
 return p
}

if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const op=Object.fromEntries(process.argv.slice(2).map(a=>{const [,k,v]=a.match(/^--([^=]+)(?:=(.*))?$/)??[];if(!k)throw Error('No entiendo '+a);return [k,v??true]}))
 const vale=['zona','sitio','radio','nivel','margen','llano','sin-laminas','salida']
 for(const k in op)if(!vale.includes(k))throw Error('No existe --'+k+'. Hay: '+vale.map(v=>'--'+v).join(' '))
 if(typeof op.salida!=='string')throw Error('Falta --salida=carpeta')
 const zona=op.zona==='todo'?'todo':typeof op.zona==='string'?op.zona.split(',').map(Number):undefined
 const r=await recorta({zona,sitio:op.sitio,radio:Number(op.radio??150),nivel:op.nivel,margen:Number(op.margen??30),llano:!!op.llano,laminas:!op['sin-laminas']})
 await escribe(resolve(op.salida),r)
 const p=pesa(r),mb=n=>(n/1e6).toFixed(2)+' MB'
 console.log(`${r.info.nombre??r.info.zona} · ${r.info.baldosas.length} baldosas · ${r.info.comercios.length} comercios · datos ${mb(p.datos)} (${mb(p.datosGz)} comprimidos) · mallas ${mb(p.mallas)} · láminas ${mb(p.laminas)}`)
}
