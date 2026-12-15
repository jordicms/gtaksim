// Frente de Villa Dávalos. La crujía del porche, los dos cuerpos y el
// mirador siguen las seis huellas que conserva el plano para las colisiones.
export function davalos({b,cyl,put,T,arch,rail,roof,milk,stone,tile,wood,iron,glass,sky}){
 const vino='#853635',barniz='#692f29',cal='#fff7e6',sombra='#a78c74'
 function postigos(x,y,z,w=1.28,h=2.49){
   b(barniz,x,y,z,w+.14,h+.14,.148)
   b(glass,x,y,z+.09,w,h,.04)
   b(vino,x,y,z+.125,.075,h,.056)
   for(let j=1;j<=4;j++)b(vino,x,y+h*(j/5-.5),z+.12,w,.036,.038)
   for(const s of [-1,1]){
     const u=x+s*(.73*w+.133)
     b(vino,u,y,z+.044,w*.423,h+.1,.148)
     for(let j=-5;j<=5;j++)b('#9a4742',u,y+j*h/12,z+.132,w*.411,.058,.043,0,.24)
   }
   b(milk,x,y-h/2-.117,z,w+.39,.145,.49)
 }
 function hastial(x,z,w,d,y,h){
   const f=z-d/2,r=w/2,a=Math.atan(h/r)
   b(cal,x,(y+4.18)/2,f,w,y-4.18,d)
   const frente=new T.Shape()
   frente.moveTo(-r,0);frente.lineTo(0,h);frente.lineTo(r,0);frente.closePath()
   put(new T.ExtrudeGeometry(frente,{depth:d,bevelEnabled:false}),cal,x,y,z-d)
   const l=Math.hypot(r+.52,h+.52*h/r)
   for(const s of [-1,1]){
     const u=x+s*(r+.52)/2,v=y+(h-.52*h/r)/2
     b(tile,u,v+.117,f,l+.093,.189,d+1.36,0,0,-s*a)
     b(wood,u,v-.04,z+.7,l+.118,.244,.193,0,0,-s*a)
     for(let i=0;i<5;i++){
       const t=(r+.47)*(i+.24)/5
       b(barniz,x+s*t,y+h*(1-t/r)-.184,z+.222,.128,.176,.923)
     }
     b(wood,x+s*r,y-.38,z+.29,.146,.131,1.116)
     b(wood,x+s*r,y-.68,z+.305,.16,.154,.958,0,-.74)
   }
   cyl(tile,x,y+h+.164,f,.14,d+1.49,.14,10,0,Math.PI/2)
   b(wood,x,y+h-.42,z+.786,.144,1.069,.12)
   b(vino,x,y+.31,z+.1,1.165,.733,.212)
   cyl(vino,x,y+.647,z+.082,.589,.22,.589,24,0,Math.PI/2)
   cyl(glass,x,y+.647,z+.192,.464,.052,.464,24,0,Math.PI/2)
   b(glass,x,y+.359,z+.226,.93,.579,.055)
   b(vino,x,y+.603,z+.26,.078,1.032,.083)
   b(vino,x,y+.668,z+.26,1,.072,.077)
   b(stone,x,y-.086,z+.151,1.389,.178,.43)
 }
 b(milk,0,2.1,-8.65,9.69,4.32,13.3)
 b(stone,0,.363,-1.06,9.73,.85,2.16)
 b(sombra,0,2.43,-2.047,9.68,3.54,.18)
 for(const x of [-3.16,0,3.16]){
   postigos(x,2.255,-1.89,1.371,2.838)
   arch(x,2.32,-.2,1.518,stone)
   for(const s of [-1,1]){
     const u=x+s*1.52
     b(stone,u,2.348,-.208,.475,.217,.59)
     b(stone,u,3.879,-.206,.411,.561,.42)
   }
 }
 for(const x of [-4.6,-1.58,1.58,4.6]){
   for(let i=0;i<6;i++)b(i%3?stone:'#b69d81',x,.199+i*.381,-.243,.47,.372,.526)
   b(stone,x,2.331,-.226,.712,.229,.679)
   b(stone,x,3.555,-.243,.91,1.241,.45)
   for(const s of [-1,1])if(Math.abs(x+s*.87)<4.705){
     b(stone,x+s*.488,3.72,-.253,.437,.835,.479)
     b(stone,x+s*.941,3.989,-.255,.51,.359,.458)
   }
 }
 b(stone,0,4.071,-1.76,9.76,.443,3.53)
 b(milk,0,4.29,-1.855,10.06,.213,4.234)
 for(let j=0;j<4;j++)b(stone,0,.111+j*.096,1.191-j*.308,2.834,.24+j*.192,.369)
 rail(0,4.382,.099,9.51)
 for(const x of [-4.73,4.73])b(iron,x,5.347,-.99,.062,.087,2.281)
 // El cuerpo más alto queda adelantado sobre la terraza.
 hastial(-2.41,-4.271,4.9,11.02,8.35,2.209)
 hastial(2.4,-2.41,4.87,12.85,9.221,2.377)
 postigos(-2.4,6.14,-4.204,1.361,2.773)
 postigos(2.38,6.246,-2.365,1.37,3.265)
 b(stone,2.38,4.649,-1.879,3.462,.197,1.272)
 rail(2.38,4.748,-1.31,3.397)
 for(const s of [-1,1]){
   b(iron,2.38+s*1.66,5.711,-1.829,.073,.083,1.062)
   for(const z of [-6.321,-10.217,-13.492]){
     for(const y of [2.28,6.213]){
       b(vino,4.861*s,y,z,.191,2.64,1.495)
       b(sky,4.966*s,y,z,.057,2.43,1.341)
       b(vino,5.011*s,y,z,.052,2.4,.073)
       b(cal,s*4.912,y-1.304,z,.434,.166,1.76)
     }
   }
 }
 b(cal,5.858,4.018,-9.41,2.527,8.223,3.935)
 b(milk,5.585,3.841,-5.868,1.483,7.743,3.228)
 roof(5.605,7.724,-5.866,2.052,3.871,.853)
 b(cal,-5.706,4.065,-9.867,1.801,8.188,2.822)
 roof(-5.693,8.18,-9.863,2.505,3.465,1.086)
 b(cal,5.258,9.52,-9.424,3.651,3.218,3.948)
 for(const x of [4.57,5.784])postigos(x,9.689,-7.408,.486,1.462)
 for(const z of [-10.17,-8.731])b(vino,7.117,9.682,z,.17,1.707,.834)
 roof(5.276,11.178,-9.436,4.36,4.727,1.82)
 b(milk,1.115,1.609,-16.567,7.471,3.311,2.879)
 roof(1.115,3.26,-16.461,8.06,3.471,.828)
}
