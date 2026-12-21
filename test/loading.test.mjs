import test from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync as read} from 'node:fs'
import {artwork,scenes} from '../scripts/loading.mjs'

const file=name=>read(name,'utf8')
const url=name=>'data:image/webp;base64,'+read('assets/'+name).toString('base64')
const cover='portada.webp'
test('La portada y su indicador aparecen en el HTML antes del mapa y de las colecciones',()=>{
 for(const name of ['Brisa.html','web/index.html','Paseo.html','Litoral.html']){
   const html=file(name)
   const pos=html.indexOf('id="brisaCover"')
   assert.ok(pos>0&&pos<html.indexOf('id="gameUI"'),name)
   assert.ok(html.indexOf('role="status"')<html.indexOf('<script>'),name)
   assert.ok(html.includes(url('miniportada.webp')),name)
   assert.ok(html.includes(url('miniportada-vertical.webp')),name)
   assert.ok(html.includes('media="(orientation: portrait)" srcset="'+(name.startsWith('web')?'./portada-vertical.webp':url('portada-vertical.webp'))+'"'),name)
   assert.ok(html.includes(name.startsWith('web')?'src="./'+cover+'"':url(cover)),name)
   assert.equal(html.includes('<!--LOADING-->'),false)
   assert.ok(html.includes('brisaLoading.done()'))
 }
})
test('Las fotos son opcionales en la web y viajan dentro del juego autónomo',()=>{
 const web=file('web/index.html'),local=file('Brisa.html')
 assert.equal(new Set(artwork).size,scenes.length+2)
 assert.ok(scenes.length>=4)
 for(const name of artwork){
   const image=read('web/'+name)
   assert.equal(image.toString('ascii',8,12),'WEBP')
   assert.ok(image.equals(read('assets/'+name)),name)
   assert.ok(web.includes('./'+name)&&!web.includes(url(name)),name)
   assert.ok(local.includes(url(name))&&!local.includes('./'+name),name)
 }
 assert.ok(!web.includes('<img src="./carga-'))
})
