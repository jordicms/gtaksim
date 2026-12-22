// Tramo del Passeig de Pilar Coloma con cierres medidos: de la linde sur de la
// CP 1653 a la manzana del Hotel Voramar. src/villas.js no deduce ahí la valla
// baja del lado de las villas. El murete de la playa no cambia.
export const tramoVoramar=[-1656,-1259.9]
export function paseoVoramar(map){
 const own=(id,key)=>map.buildings?.[id]?.p[0]?.join()===key
 if(!own(3810,'-55,-1549.9')||!own(3344,'-59.3,-1295.9'))return ()=>false
 return z=>z>tramoVoramar[0]&&z<tramoVoramar[1]
}
