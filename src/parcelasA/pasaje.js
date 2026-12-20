import {kit,white,ink} from '../hotelGardens.js'

// The flagpoles are on the inland hotel, not on the apartment block.
// Position the arrow at the sea end of the lane with the boutiques.
// Model its curved head with the existing instanced parts.
export function passageSigns(view,sites){
 const {t,b,sign}=kit(view,sites.india)
 const red='#833e41',edge='#fff4e5'
 const x=-5.354,z=2.201
 t('#51778b',x,z,2.426,.073,4.953,.073)
 b(edge,x,z,4.789,.856,3.271,.142)
 b(red,x,z,4.792,.787,3.195,.161)
 for(const [i,c] of [...'HOTEL'].entries())
   sign(c,x,z+.084,5.949-i*.508,.652,.526,red,edge)
 b(edge,x-.344,z,3.047,1.493,.481,.141)
 b(red,x-.352,z,3.055,1.424,.426,.16)
 sign('TRAMONTANA',x-.333,z+.089,3.048,1.447,.347,red,white)
 for(const side of [-1,1]){
   b(edge,x-1.083,z,3.051+side*.191,.456,.343,.142,0,0,-side*.822)
   b(red,x-1.069,z,3.051+side*.185,.408,.298,.164,0,0,-side*.822)
 }
 sign('Boutiques',-2.943,.273,4.064,2.751,.319,white,ink)
 const hall=kit(view,[-119.982,26.219,1.6411])
 for(let i=0;i<3;i++){
   const k=-2.515+i*.773,h=22.993-i*.339
   hall.t('#9d9a95',k,.515,20.993,.047,h-18.983,.047)
   hall.b(i===2?'#25659b':red,k+.413,.52,h-.491,.911,.669,.053,-.526)
   if(i===1)hall.b('#f3bc47',k+.413,.548,h-.49,.903,.379,.078,-.526)
 }
}
