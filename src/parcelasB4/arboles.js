// Landmark trees. All visible surfaces share the boundary batches.
// Tapered open sections meet at a fork or vanish inside a crown. Neither
// trunks nor pinnae need an individual mesh, pot, cap or back face.
function trunk(face,p,q,r,t,n=5){
 const ring=([x,y,z],ra,j)=>[x+ra*Math.cos(j*2*Math.PI/n),y,z+ra*Math.sin(j*2*Math.PI/n)]
 for(let j=0;j<n;j++)face(j%3?'#76503a':'#61432f',null,
   ring(p,r,j),ring(p,r,j+1),ring(q,t,j+1),ring(q,t,j))
}

// Stone pine on Peris. Four uneven fans join above a real fork, with the
// branch ends hidden inside the crown. Vary width independently of height.
function pine({at,grade,face},u,d,h,w){
 const y=grade(u,d),p=(x,v,z)=>at(u+x*w,y+v*h,d+z*w)
 const fork=p(-.138,.356,.048)
 trunk(face,p(0,-.041,0),fork,.341,.262,7)
 for(let j=0;j<4;j++){
   const a=j*2.39,b=.387+.061*(j%3),x=b*Math.sin(a)-.121,z=b*Math.cos(a)
   const top=.741+.061*j,root=p(x*.67-.064,.494+.023*j,z*.593),branch=p(x,top-.074,z)
   trunk(face,fork,root,.157,.109,4)
   trunk(face,root,branch,.109,.064,4)
   const ring=(i,k)=>{
     const ang=i*Math.PI/3+1.655*j
     const f=(.562+.058*Math.sin(ang*2+j)+.041*Math.sin(j*7.51+ang))*[.083,.69,1,.738,.097][k]
     return p(x+f*Math.cos(ang),top+[-.17,-.124,-.023,.08,.134][k]+.023*Math.sin(ang*2-j),z+f*Math.sin(ang))
   }
   for(let i=0;i<6;i++)for(let k=0;k<4;k++){
     const tint=['#97ab78','#a3c27b','#b2ca85','#c5d587'][k]
     face(tint,'cipres',ring(i,k),ring(i+1,k),ring(i+1,k+1),ring(i,k+1))
   }
   for(let k=0;k<6;k++){
     const c=Math.cos(k*1.047+.417*j),s=Math.sin(k*1.047+.417*j)
     const spray=(v,t)=>p(x+c*.49-s*v,top-.125+t*.239,z+s*.49+c*v)
     face('#c3d795','brotes',spray(-.414,0),spray(.398,.188),spray(.342,1),spray(-.283,1.116))
     const fall=(v,t)=>p(x+c*.454-s*v,top-.029-t*(.151+.07*Math.sin(a+k)),z+s*.473+c*v)
     face('#b3c58b','brotes',fall(-.281,0),fall(.28,.019),fall(.269,.993),fall(-.301,1.08))
   }
 }
}

function fan({at,grade,face},u,d,h,w,skirt){
 const base=grade(u,d),y=base+h
 trunk(face,at(u,base-.256,d),at(u,y+.098,d),.202*w,.239*w,7)
 // The old palms over the stream retain the skirt of dry fronds.
 // Six folding panels share the existing masked leaf sheet.
 if(skirt)for(let j=0;j<6;j++){
   const a=j*Math.PI/3
   const pt=(i,r,z)=>at(u+r*Math.sin(i),y+z,d+r*Math.cos(i))
   const b=a+Math.PI/3,colour=j%2?'#887151':'#ad8963'
   face(colour,'hojas',pt(a,.957*w,-skirt),pt(b,.967*w,-skirt*.883),pt(b,.771*w,0),pt(a,.771*w,0))
   face('#aac077','hojas',pt(a,.771*w,0),pt(b,.771*w,0),pt(b,.159*w,.384*w),pt(a,.159*w,.384*w))
 }
 for(let j=0;j<17;j++){
   const a=j*2.399,k=j/17,s=Math.sin(a),c=Math.cos(a),r=(3.45-2.37*k**3)*w
   const pt=(t,v)=>{
     const b=(.043+Math.sin(t*2.81)*.699)*v*w
     return at(u+r*c*t-s*b,y+w*(t*(2.038+1.062*k)+t*t*(k*2.546-3.34)),d+r*s*t+c*b)
   }
   for(const [x,z]of [[0,.564],[.564,1]]){
     const paint=j%2?'#aacb71':'#dbdb93'
     face(paint,'hojas',pt(x,-1),pt(x,1),pt(z,1),pt(z,-1))
   }
 }
}
export function woodland(row,painter){
 for(const [u,d,h,w]of row.parasols||[])pine(painter,u,d,h,w)
 for(const [u,d,h,w=1,skirt]of row.fans||[])fan(painter,u,d,h,w,skirt)
}
