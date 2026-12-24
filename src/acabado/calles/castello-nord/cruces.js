// Cruces de la avenida, en metros a lo largo (z) y a los lados del eje (d, más
// al oeste). El eje es el de data/benicassim.json, vías de castelloRoads.
const eje=[[-991.9,10.5],[-995.4,69.1],[-995.9,78.4],[-996.4,86.2],[-1000,146.8],[-1000.4,152.8],[-1001,162.9],[-1003.5,203.9],[-1004.2,216.4],[-1005.3,230.1],[-1008.6,273.2],[-1009.6,284.5],[-1011.1,301.9],[-1013.9,333.6],[-1015.1,346.2],[-1016.2,359.6],[-1019.4,395.4],[-1020.2,404.3],[-1020.7,409.5]]
const en=(z,d)=>{const i=Math.max(1,eje.findIndex(p=>p[1]>=z)),[a,b]=[eje[i-1],eje[i]];return [a[0]+(b[0]-a[0])*(z-a[1])/(b[1]-a[1])-d,z]}
export const franja=(z0,z1,d0,d1)=>[en(z0,d0),en(z1,d0),en(z1,d1),en(z0,d1)]
// Las bocas: ahí no pasan las rayas de borde ni las bandas de la acera.
export const bocas={
 segarra:franja(75.4,81.1,-3.9,3.9),colon:franja(149.7,155.8,-3.9,3.9),desert:franja(213.5,218.9,-3.9,5.6),
 albeniz:franja(281.8,287.5,-5.6,6.5),pere:franja(343.4,349,-6.5,6.5),gual:franja(401.5,408,-3.9,6.6)
}
// Bandas de los pasos que se metían en el aparcamiento.
export const aparcamiento={
 albeniz:franja(287.5,292,3.5,5.95),pere:franja(337,343.4,3.5,5.95),gual:franja(395.5,401.5,3.5,5.95),pereMar:franja(338,343.4,-5.95,-3.5)
}
// Bandas de la acera que pisaban la calzada de tres bocacalles, en metros del mapa.
export const bandas={
 sanguesa:[[-1007.4,74.4],[-998.8,74.4],[-998.8,75.5],[-1007.4,75.5]],
 ilustracio:[[-1030,289],[-1015.9,289.1],[-1015.9,290.4],[-1030,290.4]],
 pere:[[-1032,350.6],[-1018.6,350.6],[-1018.6,351.8],[-1032,351.8]]
}
