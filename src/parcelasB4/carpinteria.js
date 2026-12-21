// Reuse the opening atlas. A reveal has two exposed jambs and one
// projecting sill, not three closed boxes sunk into the wall. The rail
// fabric and side returns already belong to the balcony, also in Eco.
export function reveal({quad,panel},{point},x,y,w,h,sill,c,ground){
 const l=x-w*.5,r=x+w*.5
 if(sill>.32){
   const a=l-.068,b=r+.068
   quad(c,point(a,y,.043),point(b,y,.043),point(b,y,.188),point(a,y,.188))
   panel(c,x,y-.067,.188,w+.136,.067)
 }
 if(!ground)return
 const top=y+h
 for(const u of [l,r]){
   quad(c,point(u,y,.049),point(u,top,.049),point(u,top,.129),point(u,y,.129))
   panel(c,u+(u===l?-.038:.038),y,.129,.076,h+.066)
 }
 panel(c,x,top,.129,w,.066)
 if(sill<=.32)panel('#a99d88',x,y-.08,.136,w+.147,.115)
}

// Contemporary white aluminium window, with a glazed semicircle over
// the two opening leaves. Reuse the ordinary glazing below the spring.
export function fanlight({panel,quad},{point},x,w,y,h,c,far){
 const k=y+h-w*.5,r=w*.5,n=far?4:8
 const outside=(j,s=0)=>point(x-(r+s)*Math.cos(j*Math.PI/n),k+(r+s)*Math.sin(j*Math.PI/n),.074)
 const glass=far?'#77868a':'#95b0c1'
 panel(far?glass:c,x,y,.059,w,k-y,'vidrio')
 for(let j=0;j<n;j++){
   const sill=t=>point(x-r*Math.cos(t*Math.PI/n),k,.074)
   quad(glass,sill(j),sill(j+1),outside(j+1),outside(j))
   if(!far)quad(c,outside(j),outside(j+1),outside(j+1,.067),outside(j,.067))
 }
 if(!far){
   panel(c,x,k-.05,.081,w+.128,.078)
   panel(c,x,y-.085,.087,w+.131,.081)
 }
}
