// The closed ring in the survey is the outside lip of the upper floors.
// There are five rows of windows AND a walkable ground floor. Anchors are
// indices on the ring, ordered differently on Calle Remolins.
const cream='#f9e6d1',salmon='#eab8a4',glazed='#f3f5ed'
const selection=(u,w=1.211,b='cerrada',open=[])=>({u,w,b,open})
const blinds=u=>selection(u,1.702,'persiana')
const core=[6.811,11.027,3.994,10.414]
const court=[17.071,21.158,4.217,10.773]
// Only the two stair/lift boxes and the posts reach the garden.
const lower=[core,court,...[
  [1.971,1.431],[5.018,1.422],[10.428,1.228],[15.031,1.921],
  [17.241,1.927],[21.52,1.289],[26.416,1.458],[31.076,1.412],
  [1.517,6.828],[5.042,7.292],[14.332,7.183],[25.419,7.447],[30.558,7.361],
  [1.475,13.497],[5.018,12.649],[10.461,12.468],[15.041,12.539],
  [20.071,12.591],[25.543,14.18],[30.968,14.227]
].map(([u,d])=>[u-.202,u+.202,d-.243,d+.243])]

const grounds=(a,b,side=1)=>{
 const dx=b[0]-a[0],dz=b[1]-a[1],w=Math.hypot(dx,dz)
 const local=(u,d)=>[a[0]+(dx*u-side*dz*d)/w,a[1]+(dz*u+side*dx*d)/w]
 return lower.map(([l,r,x,z])=>[local(l,x),local(r,x),local(r,z),local(l,z)])
}
const a={
 bays:[[0,17,[2]],[20,37,[5]],[40,55,[1,5]],[62,82],[89,110],[120,137]],
 windows:{
   18:[selection(.291,1.2,'cerrada',[3,5]),blinds(.712)],
   55:[selection(.536,1.218,'cerrada',[4])],
   61:[selection(.123),selection(.438,1.143,'cerrada',[3]),selection(.823,1.273,'cerrada',[4])],
   85:[blinds(.531)],
   110:[selection(.305),selection(.693,1.244,'cerrada',[3])],
   137:[selection(.522)],143:[selection(.522,1.162,'media')],150:[selection(.481)]
 },
 pilasters:[55,61,110,143],ground:grounds([-350.8,-52.5],[-317.9,-51.5])
}
const b={
 bays:[[0,17],[27,47],[54,74],[82,97],[100,116,[2]],[119,135,[2]]],
 windows:{
   50:[blinds(.54)],74:[selection(.169),selection(.551,1.135,'cerrada',[2,4]),selection(.879)],
   81:[selection(.473,1.187,'cerrada',[3])],
   117:[blinds(.29),selection(.712,1.197,'cerrada',[4,5])],
   135:[selection(.508)],141:[selection(.49,1.179,'media')],149:[selection(.463)]
 },
 pilasters:[74,81,141],ground:grounds([-346.8,18.1],[-314,20.8],-1)
}
const series=(whole,magna)=>({whole,magna:{...magna,cream,salmon,glazed},tone:salmon,
 storeys:[6,18.861],ground:[],plain:true,roofTone:'#ecdcd3'})
export const magna=[
 [93,0,'-350.8,-52.5/-350,-52.5/5','6bq',series([151,62,-317.9,-51.5,120,-346.8,-37.1],a)],
 [94,0,'-345.9,2.9/-345.1,2.9/5','6cm',series([150,74,-314,20.8,119,-342,18.3],b)]
]
