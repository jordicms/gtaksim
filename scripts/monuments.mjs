import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js'
import {Group} from 'three'
import {writeFile} from 'node:fs/promises'
import {model} from '../src/landmarks.js'
import {visits} from '../src/visits.js'
globalThis.FileReader=class{readAsArrayBuffer(blob){blob.arrayBuffer().then(v=>{this.result=v;this.onloadend?.()})}}
const group=new Group()
group.name='Benicàssim'
visits.forEach((v,i)=>{const mesh=model(i);mesh.position.x=(i-(visits.length-1)/2)*39;group.add(mesh)})
const raw=await new GLTFExporter().parseAsync(group,{binary:true})
await writeFile('assets/Monumentos.glb',new Uint8Array(raw))
