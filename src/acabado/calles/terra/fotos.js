// Paredes sin medir que se ven desde la calle y que su foto pública de fachada del
// Catastro enseña: aquí se dice lo que hay en ella, en vez de la ventana y la puerta
// de casa que se les suponía. Los huecos salen de la foto; las medidas, a ojo.
// Ficha como las de `alzados`: [sitio, ancho, tipo, bajo, alto, color, reja].
const muda={plain:false,trim:'#f0e7d6',source:'foto del Catastro',eave:.16,ground:[],upper:[]}
// Teatre Municipal, esquina de Bayer: mármol liso, sin ventanas ni puerta de casa.
const marmol={...muda,tone:'#ece6da',trim:'#ddd6c8',eave:.1}
// La Cabaña: casa de tablas oscuras; arriba, un ventanuco con reja.
const cabana={...muda,tone:'#6a412d',trim:'#4d2f20',eave:.35,ground:[[.27,1.5,'nogal',.95,2.1,null,'reja'],[.73,1.5,'nogal',.95,2.1,null,'reja']],rows:[[[.5,.85,'oscura',1.05,1.95,null,'reja']]]}
export const fotos={
 '-911.8,-274.9/-915.2,-270.7/3':{...marmol,ground:[[.5,3.8,'vitrinas',.05,2.7]],rows:[[[.45,1.05,'luna',.35,2.95]],[]]},
 '-912.5,-289.8/-911.4,-275.4/3':{...marmol,ground:[[.86,2.4,'vitrinas',.05,2.6],[.42,1.2,'chapa',.05,2.3,'#8f8b82']],rows:[[],[]]},
 // Mossén Oliver, 16: torre de atrás, con dos ventanucos.
 '-1054.1,-240.2/-1053.9,-242.5/4':{...muda,tone:'#d9d4da',rows:[[[.5,.75,'media',1,1.95]],[[.5,.5,'vidrio',1.15,1.95]],[]]},
 // El Trinquet, 4: final de la fachada, con sus impostas granates y una ventana alta.
 '-933.5,-324.2/-931.0,-324.3/4':{...muda,tone:'#efd9b7',belt:'#9a5145',rows:[[],[[.5,.65,'media',.55,2.35]],[]]},
 '-729.5,2527.7/-721.4,2530.1/2':cabana,'-724.0,2539.1/-732.2,2536.7/2':cabana
}
