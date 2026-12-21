// A strip follows the support in elevation. The shoots lean alternately
// towards the garden and the street. All use the shared foliage sheet.
// Two short overhead sprays per crown replace rows of spherical instances.
export function creepers({shoots,wall},{at,grade,face}){
 for(const [l,r,base,rise,flowers,d=wall[1]*.83]of shoots){
   const count=Math.ceil((r-l)/.835),span=(r-l)/count
   for(let j=0;j<count;j++){
     const x=l+span*(j+.5),h=grade(x,d)+base
     const top=rise*(.814+.159*Math.sin(j*1.862)+.163*Math.sin(x*4.29))
     const p=(u,v,z)=>at(x+span*u,h+v,d+z)
     const green=j%2?'#b4ce81':'#a3bb82'
     face(green,'cipres',p(-.674,-.28,.306),p(.687,-.31,.418),p(.713,top,.146),p(-.707,top-.106,.087))
     face(j%2?'#b6d485':'#c6da9d','brotes',p(-.78,top-.552,-.139),p(.74,top-.731,-.052),
       p(.91,top+.248,.327),p(-.479,top+.282,.47))
     const depth=.189+.331*(1+Math.sin(j*3.481))
     const c=j%3&&flowers?flowers:j%2?'#607135':'#4d632c'
     face(c,'flores',p(-.697,top-depth,-d-.123),p(.614,top-depth,-d-.057),p(.68,top+.125,.165),p(-.55,top+.121,.253))
     if(flowers&&j%3)face(flowers,'flores',p(-.35,top-.264,-.118),p(.145,top-.405,-.213),
       p(.55,top+.095,-.195),p(-.44,top+.23,-.224))
   }
 }
}
