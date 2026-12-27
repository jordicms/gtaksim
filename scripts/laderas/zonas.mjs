// Casillas de 180 m de cada zona. `muros`: lleva bancales y sendas, no solo árboles.
const casillas=(x0,x1,z0,z1)=>{const l=[];for(let i=x0;i<=x1;i++)for(let j=z0;j<=z1;j++)l.push(i+','+j);return l}
export const zonas={
 montornes:{casillas:casillas(-20,-17,16,19),muros:true},
 parreta:{casillas:casillas(-15,-10,13,19),muros:true},
 // Les Palmes, el alto de Montornés y el oeste de La Parreta: quedaban entre las dos de arriba.
 // `clarea`: del pinar apartado de las calles, a más de unos doce metros, se planta la mitad.
 palmes:{casillas:[...casillas(-20,-17,13,15),...casillas(-16,-16,13,19)],clarea:true},
 refugi:{casillas:casillas(-27,-24,9,14),muros:true},
 bartola:{casillas:casillas(-26,-25,3,6)},
 montemolino:{casillas:casillas(-11,-10,0,3),muros:true},
 // Jardines comunes hasta Ferrandis Salvador. El paseo y la arena no: los pone el paseo.
 heliopolis:{casillas:[...casillas(-3,-1,11,16),...casillas(0,2,15,16),...casillas(-2,0,17,20),...casillas(1,3,18,23),...casillas(1,1,17,17),...casillas(4,4,20,23)]},
 termalisme:{casillas:casillas(-7,-5,-11,-10),muros:true}
}
export const casilla=(x,z)=>Math.floor(x/180)+','+Math.floor(z/180)
