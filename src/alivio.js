// Cuando un teléfono no llega a 50 imágenes por segundo, el juego se aligera
// por pasos con lo que menos se nota: gente y coches de lejos, cuántos se mueven,
// hasta dónde se dibuja y se ven las cosas menudas, el minimapa y, en Alta, cada cuánto se rehacen las sombras.
// Si lo que no da abasto es la gráfica, bajan los puntos (resolution.js).
// Cada valor va a su sitio en unos segundos: nada desaparece de golpe.
// `alivio=no` en la dirección lo quita; `alivio=3` lo deja fijo en ese paso.
export const alivio={paso:0,coches:1,gente:1,trafico:1,dibujo:1,detalle:1,panel:100,sombras:1}
const pasos=[
 {coches:1,gente:1,trafico:1,dibujo:1,detalle:1,panel:100,sombras:1},
 {coches:.86,gente:.86,trafico:.85,dibujo:1,detalle:.9,panel:100,sombras:2},
 {coches:.74,gente:.74,trafico:.7,dibujo:.92,detalle:.78,panel:150,sombras:2},
 {coches:.62,gente:.62,trafico:.55,dibujo:.84,detalle:.65,panel:200,sombras:3}
]
export const ultimo=pasos.length-1
// Por segundo: de un paso a otro, unos tres.
const RITMO=.05
export function acercar(dt){
 const q=pasos[alivio.paso]
 for(const k of ['coches','gente','trafico','dibujo','detalle']){
   const d=q[k]-alivio[k]
   if(d)alivio[k]=Math.abs(d)<=RITMO*dt?q[k]:alivio[k]+Math.sign(d)*RITMO*dt
 }
 alivio.panel=q.panel;alivio.sombras=q.sombras
}

// Mira tandas de dos segundos. `ms` es lo que ha tardado el juego en el cuadro:
// si es casi todo, frena el procesador; si no, la gráfica. En ahorro de batería
// el teléfono se queda en 30 fijas: ahí quitar cosas no da ni una imagen más.
const TANDA=2000,LENTO=20.4,BIEN=18.2,ESPERA=20000
export function vigia({menosPuntos=()=>false,fijo=null}={}){
 let antes=0,suma=0,juego=0,n=0,treinta=0,malas=0,buenas=0,calma=4000,espera=ESPERA,subio=-1e9
 if(fijo!=null)alivio.paso=Math.max(0,Math.min(ultimo,fijo))
 const limpia=()=>{suma=juego=n=treinta=0}
 function para(){limpia();antes=malas=buenas=0;calma=2500}
 function cuadro(ahora,ms,activo=true){
   if(!activo){para();return}
   const dt=ahora-antes,primero=!antes
   antes=ahora
   if(primero||dt<=0)return
   acercar(Math.min(.1,dt/1000))
   if(fijo!=null)return
   // Un viaje o una pausa no cuentan.
   if(dt>400){para();antes=ahora;return}
   if(calma>0){calma-=dt;return}
   suma+=dt;juego+=ms;n++
   if(dt>=30.2&&dt<=36)treinta++
   if(suma<TANDA)return
   const medio=suma/n,suyo=juego/n,treintas=treinta/n>.9&&suyo<22
   limpia()
   if(treintas){malas=buenas=0;return}
   if(medio>LENTO){
     buenas=0
     if(++malas<2)return
     malas=0
     // Volver atrás no salió bien: la próxima vez se tarda más en probar.
     if(ahora-subio<15000)espera=Math.min(160000,espera*2)
     const grafica=suyo<medio*.6
     // Si frena el procesador, menos puntos no da ni una imagen más.
     if(grafica?!menosPuntos()&&!baja():!baja())return
     calma=3500
   }else{
     malas=0
     buenas=medio<BIEN&&suyo<11?buenas+1:0
     if(alivio.paso&&buenas*TANDA>=espera){alivio.paso--;buenas=0;subio=ahora;calma=3500}
   }
 }
 const baja=()=>alivio.paso<ultimo&&!!++alivio.paso
 return {cuadro,para}
}
