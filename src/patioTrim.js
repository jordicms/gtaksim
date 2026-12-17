// Local x follows the eave. Positive z points towards the garden.
const white='#fffdf2',sand='#e2d4c2',clay='#b86542',oak='#754c38',iron='#555651'
const cloth=['#993f35','#c29e70','#65876f','#afa999']

export function patioTile({seed,module:m},j,floor){
 const {patio,order,wing}=m
 const open=+(((seed>>>4)+3*j)%5<2)
 if(wing===1){
   if(patio==='delibes'&&m.bays===1)return order%3?34:32
   if(m.bays>1&&order%4===0&&j===0)return 34+open
   return (patio==='sarasate'||order%3===0?36:42)+open
 }
 if(floor&&m.loggia===j)return 42+open
 return (patio==='sarasate'||patio==='delibes'&&order%3===2?32:34)+open
}

function sunshade(slab,x,y,w,c){
 const n=Math.max(9,Math.floor(w/.205)|1),stripe=w/n
 const striped=c===cloth[0]
 for(let j=0;j<n;j++){
   const tone=j%2&&!striped?white:c,u=x+stripe*(j+.5-n/2)
   slab(tone,u,y,.655,stripe+.003,.057,1.432,.51)
   slab(tone,u,y-.418,1.264,stripe+.003,.151,.042)
   if(striped){
     slab(white,u,y+.028,.664,.02,.023,1.432,.51)
     slab(white,u,y-.418,1.288,.02,.151,.021)
   }
 }
 slab(sand,x,y+.35,.064,w+.068,.121,.133)
 for(const k of [-1,1])slab(white,x+k*w*.471,y-.513,.651,.036,.046,1.29,.109)
}
function eaves(slab,x,y,w,d,tone){
 slab(white,x,y-.118,d*.443,w,.214,d*.888)
 slab(tone,x,y,d*.49,w+.027,.094,d,.173)
 const n=Math.round(w/.207)
 for(let i=0;i<n;i++)slab(tone,x+w*((i+.5)/n-.5),y+.034,d*.51,.094,.084,d+.065,.173)
}

export function patioTrim(slab,front,w,h){
 const {module:m,levels,reach}=front
 const {order,patio,bays}=m,step=h/levels,bay=w/bays
 const tile=patio==='cremaller'?'#9e7b60':clay
 const short=w<3.51
 if(levels===1){
   const depth=Math.min(reach,.62),usable=depth>.38
   eaves(slab,0,h-.078,w-.093,depth,tile)
   if(usable){
     const x=w*.5-.118
     for(const k of [-1,1]){
       slab(white,k*x,h*.456,depth-.08,.186,h-.124,.174)
       slab(sand,k*x,.221,depth-.08,.237,.566,.219)
     }
   }
   const shade=patio==='sarasate'?order%3!==2:patio==='delibes'?!short&&(order%4!==2||order===6):order%5===1
   if(usable&&shade){
     const fabric=patio==='delibes'&&order===6?cloth[0]:cloth[(order+3)%4]
     sunshade(slab,0,h-.672,w-.136,fabric)
   }
   for(let j=0;j<bays;j++){
     const x=bay*(j+.5)-w*.5
     if(patioTile(front,j,0)<36){
       slab(white,x,h*.295,.09,bay*.584,.086,.165)
       for(let i=-3;i<=3;i++)slab(iron,x+i*bay*.073,h*.546,.119,.024,h*.505,.031)
       for(const y of [.394,.511,.691])slab(iron,x,h*y,.122,bay*.518,.026,.031)
     }else{
       // A sliding sash and a narrow sill in the shade of the porch.
       slab(white,x,h*.412,.053,.065,h*.826,.105)
       slab(sand,x,.071,.092,bay*.867,.141,.196)
     }
   }
   return
 }
 if(patio==='sarasate')eaves(slab,0,h-.046,w-.061,.391,clay)
 else slab(white,0,h-.078,.086,w-.041,.161,.181)
 for(let k=0;k<levels;k++)for(let j=0;j<bays;j++){
   if(!k&&(m.blocked&1<<j))continue
   const x=(j+.5)*bay-w/2,y=k*step
   const balcony=k&&m.loggia===j
   const width=bay*(balcony?.816:.596)
   if(!balcony)slab(white,x,y+step*.29,.093,width,.096,.191)
   if(!k||patio==='sarasate')continue
   if(balcony){
     eaves(slab,x,y+step*.886,bay*.941,.41,clay)
     slab(oak,x,y+1.238,1.04,bay*.961,.082,.231)
   }else if(patio==='delibes'){
     eaves(slab,x,y+step*.841,width,.246,clay)
     if(order%3!==2){
       for(let i=-4;i<=4;i++)slab(sand,x+i*bay*.054,y+step*.545,.084,.026,step*.461,.038)
       for(const v of [.367,.473,.722])slab(sand,x,y+step*v,.092,width*.839,.031,.035)
     }
   }else if((j+order)%3===1)eaves(slab,x,y+step*.844,width,.226,tile)
 }
}

// On Miguel Delibes the opaque part of the upper balcony is visible
// from the street and the air, even after the rail and awning disappear.
export function patioBand(quad,pt,face,w,far){
 const {bottom,lintel,levels,module:{loggia,bays}}=face
 if(loggia==null||levels!==2)return
 const l=w/bays,u=l*(loggia+.041),v=l*(loggia+.959),d=1.04
 const low=(bottom+lintel)/2+.044,y=low+1.157
 quad(white,pt(u,low,d),pt(v,low,d),pt(v,y,d),pt(u,y,d))
 for(const x of [u,v])quad(white,pt(x,low,0),pt(x,low,d),pt(x,y,d),pt(x,y,0))
 if(!far)quad(oak,pt(u,y,d-.082),pt(v,y,d-.082),pt(v,y,d+.07),pt(u,y,d+.07))
}

export function patioStack(writer,{p,h,base,cover}){
 const [a,b,c,d,rise]=cover.ridges[0]
 if(cover.quiet)return
 const mid=(j,k)=>p[j].map((n,i)=>(n+p[k][i])*.5)
 const [x,z]=mid(a,b),[u,v]=mid(c,d)
 const y=base+h+rise,angle=-Math.atan2(v-z,u-x)
 const place=(color,height,w,t)=>writer.block(color,x*.72+u*.28,y+height,z*.72+v*.28,w,t,w,angle)
 place(white,.08,.431,1.044)
 place(iron,.617,.402,.132)
 place(cover.roof,.736,.567,.115)
}
