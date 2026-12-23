// En marcha solo quedan el mapa, la calle y la velocidad. Al parar, o al tocar
// la pantalla, vuelve lo demás. La atribución de los mapas se ve siempre.
const css=`
 #hud.limpia #brand,#hud.limpia #objective:not(.mission):not(.incident),#hud.limpia nav,#hud.limpia #actions,#hud.limpia #tip,#hud.limpia #carKey,#hud.limpia #gauge,#hud.limpia #gear,#hud.limpia #bikeTip{opacity:0!important;pointer-events:none!important}
 #hud.sobria :is(#brand,#objective,nav,#actions,#tip,#carKey,#gauge,#gear,#bikeTip){transition:opacity .45s ease}
 /* El velo que oscurece arriba y abajo solo hace falta para leer los paneles. */
 #shade{transition:opacity .45s ease}
 body:has(#hud.sobria) #shade{opacity:.4}
 body:has(#hud.limpia) #shade{opacity:.1}
 #hud.sobria #location{background:none;border:0;box-shadow:none;padding:0;text-shadow:0 1px 6px #0009}
 #hud.sobria #street{font:650 19px/1.2 system-ui;letter-spacing:-.2px}
 #hud.sobria #district{font:500 13px/1.3 system-ui;letter-spacing:0;text-transform:none;opacity:.82}
 #hud.sobria #speed{background:none;border:0;box-shadow:none;text-shadow:0 1px 6px #0009}
 #hud.sobria #km{font:650 44px/1 system-ui;font-style:normal;letter-spacing:-1.5px;color:#fff}
 #hud.sobria #unit{font:550 14px/1 system-ui;font-style:normal;color:#fff;text-transform:none;letter-spacing:0}
 #acabadoKey{position:fixed;z-index:30;left:50%;top:max(12px,env(safe-area-inset-top));transform:translateX(-50%);padding:9px 15px;border-radius:20px;border:1px solid #ffffff3d;background:#101a24d9;color:#fff;font:600 13px system-ui;cursor:pointer}
 @media (max-width:930px),(pointer:coarse){
  /* El nombre de la calle ocupa el sitio del panel cuando este se retira. */
  #hud.limpia #location{display:block;left:var(--safe-left);top:max(14px,env(safe-area-inset-top));bottom:auto;right:auto;transform:none;text-align:left}
  #acabadoKey{top:auto;left:max(12px,env(safe-area-inset-left));transform:none;bottom:calc(max(17px,env(safe-area-inset-bottom)) + 122px);padding:7px 12px;font-size:12px}
 }
`
export function pantallaLimpia(cambiar,activo,comparar){
 const hud=document.getElementById('hud'),hoja=document.createElement('style'),boton=document.createElement('button')
 hoja.textContent=css;document.head.append(hoja)
 boton.id='acabadoKey';boton.type='button';if(comparar)document.body.append(boton)
 const rotulo=()=>boton.textContent='Acabado · '+(activo()?'nuevo':'antes')
 boton.onclick=()=>{cambiar();rotulo();boton.blur()}
 if(comparar)addEventListener('keydown',e=>{
   if(e.code!=='KeyU'||e.repeat||e.metaKey||e.altKey||e.ctrlKey||e.target?.matches?.('input,textarea,select'))return
   boton.click()
 })
 let quieto=0,toque=-1e9,texto=''
 // El pulgar que pedalea va abajo: solo cuenta tocar la mitad de arriba.
 addEventListener('pointerdown',e=>{if(e.clientY<innerHeight*.45)toque=performance.now()},true)
 let vuelve
 return {
   dentro:true,
   // Un texto breve en el propio botón.
   aviso(t){boton.textContent=t;clearTimeout(vuelve);vuelve=setTimeout(rotulo,1600)},
   activar(si){hud.classList.toggle('sobria',si);if(!si)hud.classList.remove('limpia');rotulo()},
   cuadro(s){
     const rueda=s.riding()&&!s.foot&&!s.flight&&!s.room&&!s.dialog
     if(!rueda||Math.abs(s.speed)<.6)quieto=quieto||performance.now()
     else quieto=0
     const limpia=activo()&&rueda&&(quieto===0||performance.now()-quieto<1200)&&performance.now()-toque>3500
     if(texto!==String(limpia)){texto=String(limpia);hud.classList.toggle('limpia',limpia)}
   }
 }
}
