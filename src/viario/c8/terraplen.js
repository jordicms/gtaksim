// Plataforma ferroviaria entre Sanchis Guarner y la ladera. Abscisa
// desde la valla de V13. En los nueve perfiles transversales del MDT05
// hay unos 2–3 m entre la calle y la coronación, no resolución suficiente
// para deducir la pendiente de los bordes de la cuneta.
const suave=v=>v<0?0:v>1?1:v*v*(3-2*v)
const avance=(x,z)=>-.82879037*(x+389.9)+.55955922*(z+1589)
const lado=(x,z)=>-.55955922*(x+389.9)-.82879037*(z+1589)

export function terraplen(x,z){
 if(x< -498||x> -382||z< -1620||z>=-1528)return 0
 const d=lado(x,z)
 if(d<6.24||d>23.1)return 0
 const s=avance(x,z)
 const extremo=suave((s+10)/21)*suave((110-s)/26)
 const berma=.29*suave((d-6.24)/3.08)
 const loma=1.98*suave((d-9.83)/6.36)
 return extremo*(berma+loma)*suave((23.1-d)/6.84)
}

// En malla de seis metros una cara atravesaría la pista en el pie
// del talud. Las celdas que lo tocan usan la misma subdivisión de
// aristas compartidas que el camino del Desert.
export function cercaTalud(x,z,margen){
 if(x< -510||x> -370||z< -1632||z> -1510)return false
 const d=lado(x,z),s=avance(x,z)
 return d>=6.24-margen&&d<=23.1+margen&&s>=-10-margen&&s<=110+margen
}
