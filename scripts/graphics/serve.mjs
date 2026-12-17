import {readFile} from 'node:fs/promises'
import {serve} from './browser.mjs'

const server=await serve(await readFile('web/Brisa-Graphics.html'),Number(process.env.PORT??5217))
console.log('Brisa · Laboratorio gráfico · '+server.url)
