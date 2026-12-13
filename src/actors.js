import * as T from 'three'
import {PI,texture} from './art.js'

export function contactShadow(root){
  const shadow=texture(c=>{
    const g=c.createRadialGradient(64,64,30,64,64,64);g.addColorStop(0,'#090810ee');g.addColorStop(1,'#00000000')
    c.fillStyle=g;c.fillRect(0,0,128,128)
  },128)
  const contact=new T.Mesh(new T.PlaneGeometry(3.92,7.63),new T.MeshBasicMaterial({map:shadow,transparent:true,depthWrite:false}))
  contact.rotation.x=-PI/2
  contact.position.y=.056
  root.add(contact)
  return contact
}
