import {tile} from './piezas.js'

// Street-level views of Torre 12 and 14 show a little tiled slope in
// front of the upper terrace and a parapet (straight or rounded) behind.
export function solana({slab,quad,panel},{point,at,height,length},f,tiles){
 const {trim='#fff8e6',tone}=f
 if(f.skirt){
   const [run,rise,extent=.552,left=.32,right=.32,y=height,clay='#e5c7ac']=f.skirt
   const l=-length/2-left,r=length/2+right
   const edge=(x,t,h=0)=>point(x,y+.059+rise*t+h,extent-t*(run+extent))
   const n=tiles?Math.ceil((r-l)/1.58):1
   for(let j=0;j<n;j++){
     const a=l+(r-l)*j/n,b=a+(r-l)/n
     const pts=[edge(a,0),edge(b,0),edge(b,1),edge(a,1)]
     if(tiles)tile(tiles,'tejas',...pts,clay)
     else quad('#aa6747',...pts)
   }
   for(const x of [l,r]){
     const foot=t=>point(x,y-.05,extent-t*(run+extent))
     quad(tone,foot(0),edge(x,0),edge(x,1),foot(1))
   }
   slab(trim,(l+r)/2,y-.153,r-l,.212,extent-.017,-run)
   if(tiles){
     const n=Math.floor((r-l)/.164)
     for(let j=0;j<n;j++){
       const x=l+(r-l)*(j+.5)/n
       slab('#af6944',x,y+.016,.118,.089,extent+.028,extent-.058)
     }
   }
 }
 if(f.cheek){
   const [t,d,b,h,drop]=f.cheek
   const x=at(t)
   for(let j=0;j<14;j++){
     const u=j/14
     const top=v=>h-drop*Math.sqrt(1-(1-v)**3)
     const p=(j,a,z)=>point(x+a,b+z,d*j/14)
     const z=top(u),v=top(u+1/14)
     for(const side of [-.119,.119])quad(trim,p(j,side,0),p(j+1,side,0),p(j+1,side,v),p(j,side,z))
     quad(trim,p(j,-.119,z),p(j+1,-.119,v),p(j+1,.119,v),p(j,.119,z))
     if(j===13)quad(trim,p(14,-.119,0),p(14,.119,0),p(14,.119,v),p(14,-.119,v))
   }
 }
 for(const [t,b,z,w,foliage]of f.flowers||[]){
   const center=at(t)
   if(!tiles){slab('#557137',center,b-.154,w,.379,z+.042,z-.071);continue}
   for(let j=0;j<38;j++){
     const x=center+w*(Math.sin(j*23.157)*.471),d=z+.063*Math.cos(4*j)
     const y=b+.181*Math.cos(j*2.675)+.24*Math.sin(j*18.453)
     const p=(u,v)=>point(x+u,y+v,d)
     quad(j%4?'#496134':'#65773d',p(-.135,-.19),p(.151,-.087),p(.079,.194),p(-.191,.12))
     for(let k=0;k<4;k++){
       const a=Math.sin(j+k*61)*.125,c=Math.cos(j*2+k)*.12
       const v=s=>point(x+a+.048*Math.sin(s),y+c+.039*Math.cos(s),d+.012+.02*Math.cos(j+s))
       quad(foliage??(k%2?'#b1316f':'#a92182'),v(0),v(1.57),v(3.14),v(4.71))
     }
   }
 }
 if(f.vane){
   const [t,d,h]=f.vane
   const x=at(t),c='#424444',y=height+h
   const p=(a,b)=>point(x+a,y+b,-d)
   slab(c,x,y-.137,.034,.738,-d+.021,-d-.021)
   slab(c,x,y+.201,.674,.031,-d+.02,-d-.019)
   quad(c,p(-.31,.156),p(-.438,.214),p(-.314,.286),p(-.289,.214))
   quad(c,p(.284,.158),p(.381,.115),p(.407,.287),p(.295,.263))
   quad(c,p(-.137,.422),p(.049,.287),p(.227,.482),p(.076,.455))
   panel(c,x-.11,y+.352,-d+.022,.09,.158)
 }
}

// Glazed decorative plates and a door light on the shaded back wall.
export function porchDetails({quad,slab},point,l,w,d,plates){
 const [t,y,n,m=1]=plates
 const edge=l+t*w
 for(let j=0;j<n;j++)for(let k=0;k<m;k++){
   const x=edge+k*.311,b=y+j*.318
   const p=(i,t,z=0)=>point(x+Math.cos(i*.5236)*t,b+Math.sin(i*.5236)*t,-d+.047+z)
   const ink=['#773631','#b36843','#3c5a75'][(j+k)%3]
   for(let i=0;i<12;i++){
     quad(ink,p(i,.133),p(i+1,.133),p(i+1,.076,.032),p(i,.076,.032))
     quad('#e5b68b',p(i,.076,.032),p(i+1,.076,.032),p(i,.004,.032),p(i,.004,.032))
   }
 }
 slab('#514638',l+w*.478,2.44,.285,.109,-d+.116,-d)
 slab('#fbefd7',l+w*.478,2.453,.218,.083,-d+.119,-d+.098)
}
