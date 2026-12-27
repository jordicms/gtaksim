// Los dos tramos de vía del cruce de la Parreta van por encima del camino: el mapa los
// trae sueltos, y sin esto los carriles copiaban el fondo del paso inferior.
export function puentesVia(map,height){
 const puentes=[]
 for(const [k,p] of map.tracks||[]){
   if(k!=='rail'||p.length!==2)continue
   const [a,b]=p,l=Math.hypot(b[0]-a[0],b[1]-a[1]),ya=height(...a),yb=height(...b)
   if(l<20||l>90||(ya+yb)/2-height((a[0]+b[0])/2,(a[1]+b[1])/2)<2)continue
   puentes.push({a,b,l,ya,yb})
 }
 // Cota de los carriles en un punto del puente, o nada.
 return (x,z)=>{
   for(const {a,b,l,ya,yb} of puentes){
     const u=(b[0]-a[0])/l,v=(b[1]-a[1])/l,s=(x-a[0])*u+(z-a[1])*v
     if(s>=-.05&&s<=l+.05&&Math.abs((x-a[0])*v-(z-a[1])*u)<.2)return ya+(yb-ya)*s/l
   }
 }
}
