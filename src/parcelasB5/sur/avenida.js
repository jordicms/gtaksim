// The avenue inferred one wall behind each pavement. Leave it out only
// where numbers 18 to 27 now have their own surveyed fence.
export function avenidaMedida(map,side,[x,z]){
 const [a,b]=[map.buildings?.[21528],map.buildings?.[21499]].map(b=>b?.p[1].join())
 if(a!=='-132.5,218.1'||b!=='-164,369.7')return false
 return side>0?x<-91&&z>206&&z<370.2:x>-126&&x<-110&&z>206&&z<229.4
}
