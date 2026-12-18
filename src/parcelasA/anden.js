// Architectural details attached to the old station. Steps, street
// equipment and the public forecourt belong to the separate road layer.
export function stationDetails({panel,slab,quad},a,f,far){
 const {point,at,height,length:w}=a
 const {trim,station:kind}=f
 const ink='#342f2b',cream='#fff4d8'
 if(kind==='tiles'){
   const n=Math.max(3,Math.round(w/.898))
   for(let j=0;j<n;j++){
     const x=at((j+.5)/n),y=height-.586
     quad(trim,point(x-.242,y,.12),point(x,y-.222,.12),point(x+.242,y,.12),point(x,y+.222,.12))
   }
   slab(trim,0,height-.868,w,.135,.078)
   return
 }
 const front=kind==='plaza'
 const poles=front?[.19,.409,.668,.978]:[.389,.777]
 for(const [t,,,sill] of f.ground){
   if(sill<.43)continue
   const x=at(t)
   slab(ink,x,sill+.186,1.228,.054,.374)
   slab(cream,x,sill+.227,1.015,.169,.341,.104)
   slab('#cdc7a4',x,sill+.386,1.049,.057,.363,.102)
   if(!far)for(let k=-5;k<=5;k++){
     const h=.126+.077*Math.cos(k*11.3)
     slab(k%2?'#487042':'#819349',x+k*.095,sill+.432,.124,h,.294,.141)
   }
 }
 // The ochre slips around the four corners are wider than the
 // surrounds to the openings. The plaque is fixed to a shallow back.
 for(const s of [-1,1])slab(trim,s*(w/2-.186),-.26,.372,height+.244,.117)
 const width=front?3.194:2.395
 const c=front?'#e4d7b6':'#263252'
 slab(c,0,height-.978,width,.684,.137,.004)
 if(far)return
 panel('#ffffff',0,height-.966,.153,width-.047,.638,front?'policia':'anden')
 if(!front){
   slab(ink,-1.7,1.438,.349,.233,.084)
   slab('#bbb2a4',1.607,2.117,.292,.541,.277)
   panel('#493f3b',1.609,2.204,.282,.242,.356)
 }
 // Forged brackets fixed to the façade, above the flower boxes.
 for(const t of poles){
   const u=at(t),y=height-1.11
   slab(ink,u,y-.044,.063,.078,.561)
   slab(ink,u,y-.205,.095,.269,.082)
   slab(ink,u,y+.011,.063,.173,.536,.473)
   slab(ink,u,y+.168,.234,.315,.645,.386)
   panel('#ede2c6',u,y+.194,.657,.176,.261)
   slab(ink,u,y+.478,.324,.069,.685,.343)
   slab(ink,u,y+.54,.184,.076,.611,.419)
 }
 if(!front)return
 const palettes=[
   ['#af4325','#e7a734','#b54522','#e5b441','#c24424','#ebb332'],
   ['#ba3322','#e1b02f','#e1b02f','#b13226'],
   ['#bb3128','#e5b24a','#ca392e','#e8ac2e','#b33023','#416ca3'],
   ['#163d86','#214891','#244b97','#173e89']
 ]
 for(const [j,colours]of palettes.entries()){
   const x=at(.332),lean=(j-1.5)*.599
   const p=(u,v)=>point(x+lean*u,height-.924+.985*u-v+.068*Math.sin(u*19+j),.142+1.194*u+.166*v)
   const top=p(1,0),base=p(0,0)
   quad(ink,base,top,p(1,.052),p(0,.046))
   for(let k=0;k<8;k++){
     const u=.601+k*.05,v=u+.05
     for(let l=0;l<colours.length;l++){
       const a=.987*l/colours.length,b=a+.987/colours.length
       quad(colours[l],p(u,a),p(v,a),p(v,b),p(u,b))
     }
   }
 }
}
