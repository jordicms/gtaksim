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
