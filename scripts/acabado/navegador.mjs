// Arranca el juego con ?acabado en un navegador sin ventana y lo deja listo.
// La página lleva un gancho de cámara que no está en el juego. Con `legible` las
// funciones conservan su nombre, para mirar en qué se va el tiempo.
import {mkdir,readFile,unlink,writeFile} from 'node:fs/promises'
import {existsSync,readdirSync} from 'node:fs'
import {homedir,tmpdir} from 'node:os'
import {join,resolve} from 'node:path'
import {fileURLToPath,pathToFileURL} from 'node:url'
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {sinListas} from '../listas.mjs'

process.chdir(fileURLToPath(new URL('../..',import.meta.url)))
export const salida=process.env.BRISA_CAPTURAS||join(tmpdir(),'brisa-acabado')
const raiz=join(homedir(),'Library/Caches/ms-playwright')
export const exe=process.env.BRISA_CHROME||(existsSync(raiz)?readdirSync(raiz):[]).filter(n=>n.startsWith('chromium_headless_shell-')).sort().reverse()
 .map(n=>join(raiz,n,'chrome-headless-shell-mac-arm64/chrome-headless-shell')).find(existsSync)
const base={bundle:true,minify:true,write:false,target:'es2022',legalComments:'inline',logLevel:'error'}
const guion=async o=>(await build({...base,...o})).outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
// Como en su propia compilación, sin las listas de lo visible, que van aparte. Una
// versión de antes del cambio las lleva dentro.
const aparte=async dir=>existsSync(join(dir,'scripts/listas.mjs'))?[(await import(pathToFileURL(resolve(dir,'scripts/listas.mjs')))).sinListas]:[]
// `cambios` retoca archivos solo en la página de medida: [[/ruta$/,texto=>texto]].
const retoque=cambios=>({name:'retoque',setup(b){for(const [filter,f] of cambios)b.onLoad({filter},async a=>({loader:'js',contents:f(await readFile(a.path,'utf8'))}))}})
const LUZ=/\bluz\(rhythm,s[^)]*\)\{/
const enganchar=texto=>{if(!LUZ.test(texto))throw Error('La cámara de medida no encuentra «luz» en piloto/salida.js');return texto}
const gancho={name:'camara',setup(b){b.onLoad({filter:/piloto\/salida\.js$/},async a=>({loader:'js',contents:enganchar(await readFile(a.path,'utf8'))
 .replace(LUZ,firma=>firma+'window.__ctx=ctx;if(window.__vista){const v=__vista,c=ctx.camera;c.position.set(v[0],v[1],v[2]);c.lookAt(v[3],v[4],v[5]);if(v[7]){c.fov=v[7];c.updateProjectionMatrix()}c.updateMatrixWorld()}')}))}}
// La página de otra versión del juego, en su carpeta, sin ganchos: solo deja `ensayo` a mano.
export async function pagina(dir,nombre,legible=false){
 const html=await readFile(join(dir,'Brisa.html'),'utf8'),plugins=await aparte(dir),en=o=>guion({absWorkingDir:dir,plugins,...o}),actual=await en({entryPoints:['src/main.js']})
 if(!html.includes(actual))throw Error('Pasa antes npm run build en '+dir)
 const nuevo=await en({minify:!legible,stdin:{contents:await readFile(join(dir,'src/main.js'),'utf8')+"\nObject.defineProperty(window,'ensayo',{get:()=>({s,view,ready})})\n",resolveDir:join(dir,'src'),loader:'js'}})
 await mkdir(salida,{recursive:true})
 const file=join(salida,`pagina-${process.pid}-${nombre}.html`)
 await writeFile(file,html.replace(actual,()=>nuevo));return file
}
export async function abrir({movil=false,libre=false,ancho=1200,alto=750,extra='',legible=false,cambios=[],mas='',antes=null}={}){
 const html=await readFile('Brisa.html','utf8'),actual=await guion({plugins:[sinListas],entryPoints:['src/main.js']})
 if(!html.includes(actual))throw Error('Pasa antes npm run build: Brisa.html no corresponde al código')
 const fuente=await readFile('src/main.js','utf8')+"\nObject.defineProperty(window,'ensayo',{get:()=>({s,view,ready})})\n"+extra
 const nuevo=await guion({minify:!legible,plugins:[gancho,retoque(cambios),sinListas],stdin:{contents:fuente,resolveDir:'src',loader:'js'}})
 await mkdir(salida,{recursive:true})
 const file=join(salida,'pagina-'+process.pid+'.html')
 await writeFile(file,html.replace(actual,()=>nuevo))
 const b=await chromium.launch({executablePath:exe,headless:true,args:['--enable-gpu','--use-angle=metal',...(libre?['--disable-gpu-vsync','--disable-frame-rate-limit']:[])]})
 const ctx=await b.newContext(movil?{viewport:{width:390,height:844},deviceScaleFactor:2,hasTouch:true,isMobile:true}:{viewport:{width:ancho,height:alto}})
 const p=await ctx.newPage(),avisos=new Set()
 let listo=false
 p.on('pageerror',e=>{avisos.add(e.message);if(!listo){console.error('ERROR',e.message);process.exit(1)}})
 p.on('console',m=>/error|warn/.test(m.type())&&!/willReadFrequently/.test(m.text())&&avisos.add(m.text().slice(0,1500)))
 // Para medir la propia carga: se llama antes de abrir la página.
 await antes?.(p,ctx)
 await p.goto('file://'+file+'?acabado'+mas,{waitUntil:'commit'})
 await p.waitForFunction(()=>window.ensayo?.ready&&document.querySelector('#load')?.hidden,null,{timeout:150000,polling:200})
 listo=true
 await p.addStyleTag({content:'#hud,#acabadoKey{visibility:hidden!important}'})
 await p.waitForTimeout(3500)
 return {p,ctx,avisos:()=>[...avisos],cerrar:async()=>{await b.close();await unlink(file).catch(()=>{})}}
}
