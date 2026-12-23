import {nubeDeHojas} from '../parcelasA/plantas.js'

// Landmark trees. All visible surfaces share the boundary batches.
// Tapered open sections meet at a fork or vanish inside a crown. Neither
// trunks nor pinnae need an individual mesh, pot, cap or back face.
function trunk(face,p,q,r,t,n=5){
 const ring=([x,y,z],ra,j)=>[x+ra*Math.cos(j*2*Math.PI/n),y,z+ra*Math.sin(j*2*Math.PI/n)]
 for(let j=0;j<n;j++)face(j%3?'#8a7767':'#74665a',null,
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
   nubeDeHojas(face,p,[x,top-.03,z],[.6,.15,.6],['#97ab78','#b2ca85','#7f9563'],1.655*j,18)
   for(let k=0;k<6;k++){
     const c=Math.cos(k*1.047+.417*j),s=Math.sin(k*1.047+.417*j)
     const spray=(v,t)=>p(x+c*.49-s*v,top-.125+t*.239,z+s*.49+c*v)
     face('#c3d795','brotes',spray(-.414,0),spray(.398,.188),spray(.342,1),spray(-.283,1.116))
     const fall=(v,t)=>p(x+c*.454-s*v,top-.029-t*(.151+.07*Math.sin(a+k)),z+s*.473+c*v)
     face('#b3c58b','brotes',fall(-.281,0),fall(.28,.019),fall(.269,.993),fall(-.301,1.08))
   }
 }
}

export function woodland(row,painter){
 for(const [u,d,h,w]of row.parasols||[])pine(painter,u,d,h,w)
}
