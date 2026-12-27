import {extend,inject} from '../../graphics/materials/shader.js'

// Hormigón de puentes, pasos y muros de carretera. Esas obras son láminas lisas de un
// color por cara; aquí cada cara se mide en metros y recibe lo que deja el encofrado:
// juntas, berenjenos, taladros, aguas que caen de la coronación y humedad al pie.
// En la misma lámina van biondas y muros de piedra: se distinguen por su color y
// solo reciben el tono general de las piezas sueltas.
// Vale en toda la ciudad, también lejos de las calles con ficha: un puente se ve entero.
// La humedad del pie sí espera al acabado del suelo, que es quien sabe su cota.
export function hormigon(material,sumar){
 return extend(material,'acabado-hormigon',shader=>{
   sumar(shader)
   shader.vertexShader='varying vec3 sitioObra;varying vec2 caraObra;\n'+inject(shader.vertexShader,'#include <begin_vertex>',`
     sitioObra=(modelMatrix*vec4(transformed,1.)).xyz;caraObra=uv;
   `)
   shader.fragmentShader='varying vec3 sitioObra;varying vec2 caraObra;\n'+inject(shader.fragmentShader,'#include <color_fragment>',`
     if(acabado>.001){
       vec3 c=diffuseColor.rgb,px=dFdx(sitioObra),py=dFdy(sitioObra),n=cross(px,py);
       n/=max(length(n),1e-9);
       // Metros por unidad de cada coordenada de la cara: lo que mide el paño.
       vec3 r1=cross(py,n),r2=cross(n,px);
       float det=max(abs(dot(px,r1)),1e-9);
       vec2 ux=dFdx(caraObra),uy=dFdy(caraObra);
       vec2 lado=vec2(det/max(length(r1*ux.x+r2*uy.x),1e-6),det/max(length(r1*ux.y+r2*uy.y),1e-6));
       vec2 m=caraObra*lado,orilla=min(caraObra,1.-caraObra)*lado;
       float fino=max(length(px),length(py)),plano=abs(n.y);
       vec2 q=plano>.7?sitioObra.xz:vec2(sitioObra.x+sitioObra.z,sitioObra.y);
       float a=texture2D(acabadoRuido,q*.053).r-.5,b=texture2D(acabadoRuido,q*.23).g-.5,g=texture2D(acabadoRuido,q*1.7).b-.5;
       float tinte=(c.r-c.b)/max(c.r,.001),es=smoothstep(.04,.08,tinte)*(1.-smoothstep(.27,.33,tinte));
       vec3 liso=templar(c,.84)*(1.+b*.3+g*.17);
       vec3 h=templar(c,.7)*(.93+a*.3+b*.2+g*.2);
       float pared=1.-smoothstep(.35,.75,plano),grande=step(1.3,min(lado.x,lado.y));
       // Juntas entre paños y, en los altos, la línea de cada tongada.
       float junta=1.-smoothstep(.008,.02+fino*.7,orilla.x);
       float tongada=lado.y>2.6?1.-smoothstep(.006,.016+fino*.7,abs(mod(sitioObra.y,1.8)-.9)):0.;
       float lejos=1.-smoothstep(.02,.2,fino);
       h*=1.-grande*(.34*junta+.2*tongada*pared)*mix(.45,1.,lejos);
       // Taladros de las espadas del encofrado.
       vec2 t=vec2(abs(m.x-lado.x*.5)-lado.x*.27,abs(mod(sitioObra.y,1.8)-.9)-.45);
       h*=1.-.36*grande*pared*lejos*(1.-smoothstep(.014,.028+fino,length(t)));
       // Aguas desde la coronación y humedad en el arranque.
       float gota=texture2D(acabadoRuido,vec2(q.x*.31,q.y*.05)).a-.5,cae=(1.-caraObra.y)*lado.y;
       float agua=pared*smoothstep(-.06,.28,gota)*exp(-cae*.55)*step(.35,lado.y);
       h*=1.-agua*vec3(.36,.37,.38);
       float alto=sitioObra.y-suelo(sitioObra.xz);
       h=mix(h,h*vec3(.66,.63,.57),pesoAcabado(sitioObra.xz)*pared*step(-.6,alto)*(1.-smoothstep(.04,.5+.7*(b+.5),alto))*.7);
       // Las caras de abajo reciben la luz que rebota del suelo, muy naranja para un gris.
       h*=mix(vec3(1.),vec3(.8,1.,1.24),smoothstep(.5,.9,plano)*step(n.y,0.));
       diffuseColor.rgb=mix(c,mix(liso,h,es),acabado);
     }
   `)
 })
}
