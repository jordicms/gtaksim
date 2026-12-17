import {readFile} from 'node:fs/promises'
import {serve} from './browser.mjs'

const candidate=process.argv.includes('--candidate')
const file=candidate?'Brisa-Candidata.html':'Brisa-Graphics.html'
const server=await serve(await readFile('web/'+file),Number(process.env.PORT??(candidate?5239:5217)),file)
console.log('Brisa · '+(candidate?'Candidata jugable':'Laboratorio gráfico')+' · '+server.url)
