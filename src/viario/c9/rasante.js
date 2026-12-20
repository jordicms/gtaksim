// V17–19. El fundido de la playa a nivel del mar deja también a
// cota cero 90 m de carretera elevada. Reponer parte del desnivel
// transversal sin alterar el estribo del puente ni la pista contigua.
// Los +6 m del MDT05 son absolutos. El juego comprime todo el talud.
const suave=t=>t<=0?0:t>=1?1:t*t*(3-2*t)
const distancia=(x,z)=>.37845*(x-17.8)+.92562*(z+1764)
export function desnivel(x,z){
 const d=distancia(x,z)
 if(d< -18||d>12)return 0
 const cota=suave((x-18)/54)*suave((180-x)/43)
 return cota*1.86*suave((d+18)/11.9)*suave((12-d)/7.75)
}
export function cercaPretil(x,z,margen){
 if(x<18-margen||x>180+margen||z< -1851-margen||z> -1752+margen)return false
 const d=distancia(x,z)
 return d>=-18-margen&&d<=12+margen
}
