// Vistas de las calles que quedaban entre la Torre Sant Vicent, Voramar y el paseo, para foto.mjs:
//   node scripts/acabado/vistas-entremig.mjs [prefijo] > vistas-entremig.json
import {calle} from './desde-via.mjs'
import {vistas} from './vistas-casco.mjs'
const tarde=(id,t,h=1,l=2.4)=>calle(id,t,h,l,1180),noche=(id,t,h=1,l=2.4)=>calle(id,t,h,l,1290)
// En una calle estrecha, a 2,4 m del eje ya es dentro de un seto.
const junto=(id,t,h=1,l=.4)=>calle(id,t,h,l)
const puntos={
 'torre-tramuntana':calle(24003378,.35),'torre-gregal':calle(24019527,.4),'torre-remolins':calle(24019529,.4),'torre-pouet':junto(24019596,.3),
 'torre-escoin':calle(24034631,.35),'torre-teijeiro':junto(24034630,.3),'torre-gil':junto(24034632,.3),'torre-tarde':tarde(24019529,.65,-1),'torre-escoin-noche':noche(24034631,.55,-1,.4),
 'terres-vegas':calle(24034795,.35),'terres-europa':calle(23995891,.4),'terres-america':calle(24034796,.4),'terres-africa':calle(24034798,.4),'terres-oceania':calle(24003243,.4),
 'terres-marti':calle(24003241,.4),'terres-asin':calle(23972443,.5),'terres-tirant':calle(24002847,.5,1,1),'terres-tarde':tarde(23995891,.7,-1,.4),'terres-noche':noche(24003243,.6,-1),
 'plana-alacant':calle(24003245,.4),'plana-borriana':calle(24003246,.4),'plana-girona':calle(24003244,.55,1,.4),'plana-lleida':calle(563917399,.4),'plana-terramar':calle(24739059,.4),
 'plana-hongria':junto(24883418,.35,1,-.6),'plana-pobla':calle(24019945,.4),'plana-domenec':calle(24019955,.4),'plana-tarde':tarde(24003245,.7,-1),'plana-noche':noche(24003244,.6,-1),
 'fonts-agulles':calle(24000882,.5),'fonts-pollosa':calle(24000884,.5,1,.6),'fonts-ullat':calle(24000995,.4),'fonts-bonet':calle(24002399,.35,1,.6),'fonts-almadrava':calle(24002371,.4),
 'fonts-bartola':calle(37524043,.45,1,.8),'fonts-parreta':calle(23958845,.35,1,.8),'fonts-colombia':calle(470381886,.4),'fonts-tarde':tarde(24000884,.6,-1,.6),'fonts-noche':noche(24000882,.3),
 'castell-garcia':junto(24018475,.45),'castell-mas':calle(24018474,.45),'castell-miravet':calle(586081027,.4),'castell-cremaller':calle(24035207,.5),'castell-gladiol':junto(24884003,.35),
 'castell-magnolia':junto(1553629400,.4),'castell-octubre':calle(24035208,.4),'castell-albacete':calle(24035426,.4,1,1.4),'castell-tarde':tarde(24035207,.7,-1),'castell-noche':noche(24018474,.6,-1,.4),
 'carlos-fuster':calle(751103977,.5),'carlos-tirado':calle(772875471,.4),'carlos-carlos':calle(71810126,.6,1,1),'carlos-carlos-final':calle(24031304,.4),'carlos-sardana':junto(356914243,.4),
 'carlos-cami':calle(443035435,.3),'carlos-baladres':calle(24030904,.4),'carlos-tarde':tarde(866472331,.5,-1),'carlos-noche':noche(356914243,.6,-1,.4)
}
const pre=(process.argv[2]??'').split(',')
console.log(JSON.stringify(vistas(Object.fromEntries(Object.entries(puntos).filter(([k])=>pre.some(q=>k.startsWith(q)))))).replace(/],/g,'],\n'))
