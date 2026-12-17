import {readFile} from 'node:fs/promises'
import {serve} from './browser.mjs'

const file='Brisa-Graphics.html'
const server=await serve(await readFile('.graphics/'+file),Number(process.env.PORT??5217),file)
console.log('Brisa · Laboratorio gráfico · '+server.url)
