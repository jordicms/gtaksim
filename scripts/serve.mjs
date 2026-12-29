import {artwork} from './loading.mjs'
import {imagenes} from './imagenes.mjs'
import http from 'node:http'
import {readFile} from 'node:fs/promises'
const port=Number(process.env.PORT||5198)
const host='127.0.0.1'
http.createServer(async(req,res)=>{
  const path=req.url.split('?')[0]
  if(req.method!=='GET'||!['/','/index.html','/autonomo','/rapier.gz','/llegada.gz','/detalle.ktx2',...imagenes.map(name=>'/'+name),'/sw.js','/version.json','/ciudad.json','/ejemplo.html','/ejemplo.js','/manifest.webmanifest','/icono-192.png','/icono-512.png','/icono-180.png',...artwork.map(name=>'/'+name)].includes(path)&&!/^\/zones\/[a-f0-9]{64}\.gz$/.test(path))return res.writeHead(404).end()
  const file=path==='/autonomo'?'Brisa.html':'web'+(path==='/'?'/index.html':path)
  const type=file.endsWith('.js')?'text/javascript; charset=UTF-8':file.endsWith('.json')?'application/json':file.endsWith('.webmanifest')?'application/manifest+json':file.endsWith('.png')?'image/png':file.endsWith('.webp')?'image/webp':file.endsWith('.html')?'text/html; charset=UTF-8':file.endsWith('.ktx2')?'image/ktx2':'application/gzip'
  try{
    const body=await readFile(file)
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}).end(body)
  }catch{res.writeHead(404).end('Ejecuta npm run build')}
}).listen(port,host,()=>console.log('http://'+host+':'+port+'/?fps y /autonomo?fps'))
