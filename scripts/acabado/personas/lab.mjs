// node scripts/acabado/personas/lab.mjs guion.js salida.jpg — el guion se evalúa en la página y devuelve [ancho,alto]
import {build} from 'esbuild'
import {chromium} from 'playwright-core'
import {readFile,writeFile} from 'node:fs/promises'
import {existsSync,readdirSync} from 'node:fs'
import {homedir} from 'node:os'
import {join,dirname} from 'node:path'
const [,,guion,sal]=process.argv,raiz=join(homedir(),'Library/Caches/ms-playwright')
const exe=process.env.BRISA_CHROME||readdirSync(raiz).filter(n=>n.startsWith('chromium_headless_shell-')).sort().reverse().map(n=>join(raiz,n,'chrome-headless-shell-mac-arm64/chrome-headless-shell')).find(existsSync)
const js=(await build({entryPoints:['scripts/acabado/personas/lab-pagina.js'],bundle:true,write:false,format:'iife',target:'es2022',logLevel:'error'})).outputFiles[0].text
const html=join(dirname(sal),'lab.html');await writeFile(html,'<!doctype html><meta charset=utf8><body><script>window.modelosPack={gente:"'+(await readFile('assets/acabado/gente.gz')).toString('base64')+'"};</script><script>'+js.replace(/<\/script/gi,'<\\/script')+'</script>')
const b=await chromium.launch({executablePath:exe,headless:true,args:['--enable-gpu','--use-angle=metal']}),p=await b.newPage({viewport:{width:2000,height:1200}})
p.on('pageerror',e=>console.log('ERROR',e.message));p.on('console',m=>/error|warn/.test(m.type())&&console.log(m.text().slice(0,1800)))
await p.goto('file://'+html);await p.waitForFunction(()=>window.__listo?.(),null,{timeout:20000})
const r=await p.evaluate(await readFile(guion,'utf8'));if(r)console.log(JSON.stringify(r))
await p.locator('canvas').screenshot({path:sal,type:'jpeg',quality:90});await b.close()
