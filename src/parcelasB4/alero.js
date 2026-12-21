import {tile} from '../parcelasA/piezas.js'

// The two pitched skirts of one eave meet over the actual corner,
// not on a pair of overlapping ridge caps. The rear volume is higher.
// Only the part protruding beyond the BU has a soffit.
export function tiledCorner({quad},{base,h,p},tiles,[first,turn,last,depth,rise,out]){
 const mid=p[turn],y=base+h
 const normal=(a,b)=>{
   const x=b[0]-a[0],z=b[1]-a[1],d=Math.hypot(x,z)
   return [z/d,-x/d]
 }
 const a=normal(p[first],mid),b=normal(mid,p[last])
 const scale=1+a[0]*b[0]+a[1]*b[1]
 const m=a.map((d,i)=>(d+b[i])/scale)
 for(const [j,k,n]of [[first,turn,a],[turn,last,b]]){
   const at=(i,d,v)=>{
     const [u,w]=i===turn?m:n
     return [p[i][0]+d*u,y+v,p[i][1]+d*w]
   }
   const lo=i=>at(i,out,.098),hi=i=>at(i,-depth,rise)
   const lip=i=>at(i,out,-.122)
   quad('#e6c6a9',at(j,0,-.122),lip(j),lip(k),at(k,0,-.122))
   quad('#b08269',lip(j),lo(j),lo(k),lip(k))
   if(tiles){
     const x=lo(j),z=lo(k),s=hi(j),t=hi(k)
     const count=Math.ceil(Math.hypot(z[0]-x[0],z[2]-x[2])/2.517)
     const row=(i,r)=>x.map((v,l)=>{
       const u=i/count
       return (v+(z[l]-v)*u)*(1-r)+(s[l]+(t[l]-s[l])*u)*r
     })
     for(let i=0;i<count;i++)for(let r=0;r<2;r++){
       tile(tiles,'tejas',row(i,r/2),row(i+1,r/2),row(i+1,(r+1)/2),row(i,(r+1)/2),'#ada099')
     }
   }else quad('#875443',lo(j),lo(k),hi(k),hi(j))
   const end=j===turn?k:j
   quad('#d3bc9c',lip(end),lo(end),hi(end),at(end,-depth,-.122))
 }
}
