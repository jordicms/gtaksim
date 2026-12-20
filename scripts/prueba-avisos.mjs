// Run after the ordinary build. Stage an isolated, opt-in trial only.
import {build} from 'esbuild'
import {readFile,writeFile} from 'node:fs/promises'
import {join,resolve} from 'node:path'
import {endpoint} from '../src/mobileAlerts.js'
// Public client key for gtabenicassim. No account or API token is needed.
const dsn=process.env.BRISA_SENTRY_DSN?.trim()||'https://436e1fef925278b1c3b9804669678775@o4512635074641920.ingest.de.sentry.io/4512635092336720'
if(dsn&&!endpoint(dsn))throw Error('El DSN debe ser público y de Sentry Cloud')
const out=resolve(process.argv[2]||'dist/avisos/prueba-102023a')
if(!out.endsWith('/prueba-102023a'))throw Error('La prueba requiere su propio directorio prueba-102023a')
process.argv[2]=out
await import('./pages.mjs')
const bundle=await build({entryPoints:['src/mobileAlertsUI.js'],bundle:true,minify:true,write:false,target:'es2022'})
const js=bundle.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')
const read=name=>readFile(join(out,name),'utf8')
const write=(name,value)=>writeFile(join(out,name),value)
function isolate(value){
 return value.replace(/(['"])brisa-((?:app-v1|sectors-v1|zones-v1|(?:diagnostico-|paseo-|bartolo-|villas-|nitidez-|referencia-|garaje-|sellos-)?1))\1/g,
   '$1brisa-prueba-102023a-$2$1')
}
const html=isolate(await read('index.html'))
if(!html.includes('<body>')||!html.includes('brisa-prueba-102023a-diagnostico-1')||!html.includes('brisaAlerts'))throw Error('Falta el diagnóstico. Vuelve a compilar.')
await write('index.html',html.replace('<body>',()=>'<body data-diagnostic data-sentry="'+dsn+'"><script>'+js+'</script>')
 .replace('name="apple-mobile-web-app-title" content="Brisa"','name="apple-mobile-web-app-title" content="Brisa prueba"'))
await write('sw.js',isolate(await read('sw.js')))
const manifest=JSON.parse(await read('manifest.webmanifest'))
await write('manifest.webmanifest',JSON.stringify({...manifest,name:'Brisa · Prueba 102023a',short_name:'Brisa prueba'}))
console.log('Prueba 102023a · avisos opcionales · '+(dsn?'DSN precargado':'DSN configurable en el móvil'))
