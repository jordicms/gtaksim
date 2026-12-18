// The numbers below are only used where legible on the property itself.
// Each point is a small fraction of a metre, no DOM labels or billboards.
const strokes=[
 [[.5,0],[.15,.058],[.026,.256],[.026,.748],[.18,.957],[.472,1],[.843,.949],[.965,.729],[.965,.237],[.75,.043],[.5,0]],
 [[.071,.716],[.537,.971],[.537,.034],[.139,.034],[.938,.034]],
 [[.05,.82],[.216,.956],[.507,1],[.79,.943],[.937,.79],[.852,.57],[.052,.049],[.984,.049]],
 [[.045,.942],[.941,.942],[.463,.565],[.732,.574],[.954,.436],[.899,.143],[.72,.04],[.259,0],[.051,.109]],
 [[.74,.01],[.74,.962],[.047,.315],[.946,.315]],
 [[.925,.946],[.134,.946],[.054,.54],[.451,.64],[.878,.553],[.962,.226],[.679,.015],[.259,.023],[.015,.113]],
 [[.839,.948],[.499,1],[.131,.819],[.041,.371],[.113,.134],[.49,0],[.863,.099],[.959,.343],[.788,.503],[.303,.562],[.041,.371]],
 [[0,.965],[.946,.965],[.245,.027]],
 [[.5,.505],[.14,.616],[.096,.85],[.401,1],[.834,.924],[.898,.674],[.5,.505],[.118,.391],[.053,.151],[.381,0],[.774,.054],[.951,.226],[.84,.383],[.5,.505]]
]
strokes.push(strokes[6].map(([x,y])=>[1-x,1-y]))
export function plates(row,{at,grade,face,block}){
 for(const [u,b,label,h=.115,ink='#2e2928',plaque,d=-.037]of row.numbers){
   const text=String(label),span=h*.698,base=grade(u)+b
   if(plaque)block(plaque,u,base+h*.5,d+.012,span*text.length+.062,h+.052,.021)
   for(let j=0;j<text.length;j++){
     const x=u+span*(j-(text.length-1)*.5)
     const line=strokes[Number(text[j])]
     const p=([u,y],tx,tz)=>at(x+h*(u-.5)*.479+tx,base+h*y+tz,d)
     for(let i=1;i<line.length;i++){
       const a=line[i-1],b=line[i],dx=(b[0]-a[0])*.479,dy=b[1]-a[1]
       const k=h*.064/Math.hypot(dx,dy),m=dx*k,n=dy*k
       face(ink,null,p(a,-n,m),p(b,-n,m),p(b,n,-m),p(a,n,-m))
     }
   }
 }
}
