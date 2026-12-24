import * as T from 'three'

// Nombres que las villas llevan en la fachada, leídos en las fotos públicas:
// [texto, extremos de la cara, dónde cae (0 a 1), alto sobre el suelo, ancho,
// alto de letra, color, salida, letra, placa]. La placa es el paño macizo del
// antepecho donde va escrito: perfil en metros desde su centro y color.
export const NOMBRES=[
 ['VILLA ISABEL',[-52.9,-1135.6],[-51.7,-1145.5],.5,4.33,2.5,.27,'#35508a',.3,'700 104px Georgia, serif',[[-1.5,-.3],[1.5,-.3],[1.5,.3],[-1.5,.3]],'#b87058'],
 ['Méndez Vigo',[-55,-1549.9],[-54.4,-1554.3],.5,3.42,2.3,.36,'#4a4038',.07,'italic 600 104px Georgia, serif'],
 ['VILLA PAQUITA',[-62.4,-1508.6],[-62.5,-1518.3],.5,4.42,2,.27,'#6b4a38',.3,'700 104px Georgia, serif',[[-1.62,-.24],[1.62,-.24],[0,1.3]],'#f6f3ec'],
 ['VILLA AMPARO',[-59.3,-1446.5],[-59.9,-1460.3],.5,7.72,3,.3,'#6f6a60',.12,'700 104px Georgia, serif']
]
export function rotulos(height,z0,z1){
 return NOMBRES.filter(([,a])=>a[1]>=z0&&a[1]<z1).flatMap(([texto,a,b,t,y,w,h,color,sale,letra,placa,tinte])=>{
   // Se lee desde el mar: el texto corre hacia el norte.
   const L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=[-(b[1]-a[1])/L,(b[0]-a[0])/L],x=a[0]+(b[0]-a[0])*t,z=a[1]+(b[1]-a[1])*t
   const c=document.createElement('canvas'),k=c.getContext('2d');c.width=1024;c.height=128
   k.font=letra;k.textAlign='center';k.textBaseline='middle';k.fillStyle=k.strokeStyle='#fff';k.lineWidth=7;k.lineJoin='round'
   k.fillText(texto,512,68,1000);k.strokeText(texto,512,68,1000)
   const mapa=new T.CanvasTexture(c);mapa.anisotropy=8
   const m=new T.Mesh(new T.PlaneGeometry(w,h*1.35),new T.MeshStandardMaterial({color,alphaMap:mapa,transparent:true,alphaTest:.02,roughness:.8,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2}))
   m.name='Paseo · '+texto;m.position.set(x+n[0]*sale,height(x,z)+y,z+n[1]*sale);m.rotation.y=Math.atan2(n[0],n[1])
   m.userData.suelta=()=>{mapa.dispose();m.material.dispose()}
   if(!placa)return [m]
   const g=new T.ExtrudeGeometry(new T.Shape(placa.map(q=>new T.Vector2(...q))),{depth:.3,bevelEnabled:false}),p=new T.Mesh(g,new T.MeshStandardMaterial({color:tinte,roughness:.9}))
   p.name=m.name+' · placa';p.position.copy(m.position);p.rotation.copy(m.rotation);p.translateZ(-.31);p.castShadow=p.receiveShadow=true
   p.userData.suelta=()=>p.material.dispose()
   return [m,p]
 })
}
