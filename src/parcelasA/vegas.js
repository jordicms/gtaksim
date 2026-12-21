// Las Vegas. The two rows of BUs share the party walls of eight
// matching two-storey houses. Only the west end is fully visible.
// The opposite row in the same compound (F1097) is the evidence for
// the inset terraces and gated doors, not for individual shutter positions.
const white='#fbfaf3',iron='#363635'
const row={tone:white,trim:white,ground:[],align:[-349.2,-152.1],roofTone:'#c89b72',plain:true}
const end={...row,cap:['ático',0,.417,white]}
const grille=(t,w)=>[t,w,'cerrada',.863,2.214,white,white]
const over=(t,w)=>[t,w,5.816,.552,.159,'#e1ba95',false]
const house=(t,blind,little=false)=>({...row,hoods:[over(t,2.138)],
 upper:[[t,1.52,blind,.156,2.292],...(little?[[.812,.482,'mate',1.281,1.877]]:[])],
 rails:[[t,1.669,.171,'forja',white]],ground:[[t,1.636,'media',.339,2.471,white,white]]})
const back=(t,shade)=>{
 const entry=t>.5?.804:.191,pane=1-entry*.968
 return {...row,ground:[[entry,.881,'carbon',.046,2.334,white,iron],grille(pane,.986)],
   ledges:[[entry,.218,2.54,.136,.203,'#504c49'],[entry,.139,2.547,.084,.238,'#eeecd9']],
   loggias:[{t:.5,w:2.997,d:1.817,guard:.94,wall:.783,kind:'barras',rail:white,inside:'#ddd7cb',lining:'#f0ebe1',
     slots:[[t,1.38,4.031,1.37,shade]]}]}
}
const town={tone:white,trim:white,align:[-350.3,-175],roofTone:'#d8d5ca',ground:[],plain:true}
const brick={...town,tone:'#d9af95',finish:'ladrillo',frame:white,
 upper:[[.514,1.467,'vidrio',.97,2.302,'#f8f6e8',white]],cap:['ático',0,1.091,white]}
const side={...town,upper:[[.527,.94,'media',.832,2.28]]}
const slits={...town,upper:[[.228,.531,'media',.8,2.294],[.482,.554,'media',.8,2.294],
 [.721,.514,'cerrada',.8,2.294]],rows:[null,[[.5,2.181,'galon',.53,2.376,'#e8e4de']]]}
const stair={...town,loggias:[
 {from:0,to:0,t:.5,w:2.008,d:1.291,walkIn:true,soffit:.222,guard:0,wall:0,lining:'#e2ded1',inside:'#c7bcae',
   slots:[[.501,1.227,-.394,2.684,'carbon']]},
 {from:1,to:3,t:.5,w:1.942,d:1.612,inside:'#b9b3a5',lining:'#efede7',soffit:.19,wall:.079,
   guard:.907,rail:iron,kind:'barras',flight:iron,slots:[]},
 {from:4,to:4,t:.5,w:1.773,d:1.514,inside:'#bbb5a8',wall:.173,guard:.917,rail:iron,blind:'media'}
]}
// The same 4+1 stair blocks stand on opposite sides of the
// courtyard of CP 1097. Each side has its own survey and datum.
export const vegasProfiles={town,brick,side,slits,stair}
export const vegas=[
 [132,1,'-353.7,-145.7/-352.6,-152.7/2','6m',end],[173,1,'-352.6,-152.7/-352.2,-155.6/2','6n',end],
 [132,0,'-350.2,-145.2/-353.7,-145.7/2','6p',house(.397,'cerrada',true)],
 [176,0,'-346.8,-144.7/-350.2,-145.2/2','6p',{...row,ground:[grille(.68,1.513)],upper:[grille(.433,1.581)],hoods:[over(.423,1.957)]}],
 [175,0,'-343.3,-144.1/-346.8,-144.7/2','6p',house(.574,'cerrada')],[174,0,'-339.9,-143.6/-343.3,-144.1/2','6p',house(.389,'media',true)],
 [172,0,'-336.4,-143.1/-339.9,-143.6/2','6m',house(.4,'cerrada',true)],[170,0,'-333,-142.5/-336.4,-143.1/2','6m',house(.572,'vidrio')],
 [133,0,'-329.5,-142/-333,-142.5/2','6m',house(.613,'media')],[168,1,'-326,-141.5/-329.5,-142/2','6m',house(.372,'cerrada',true)],
 [168,0,'-325,-148.4/-326,-141.5/2','6q',{...end,upper:[[.738,.977,'media',.714,2.234]]}],
 [163,3,'-324.5,-151.4/-325,-148.4/2','6q',end],
 [173,2,'-352.2,-155.6/-348.7,-155.1/2','6q',back(.426,'media')],[171,2,'-348.7,-155.1/-345.3,-154.6/2','6q',back(.589,'cerrada')],
 [169,2,'-345.3,-154.6/-341.8,-154/2','6q',back(.407,'vidrio')],[162,2,'-341.8,-154/-338.3,-153.5/2','6q',back(.583,'media')],
 [167,2,'-338.3,-153.5/-334.9,-153/2','6q',back(.442,'cerrada')],[166,2,'-334.9,-153/-331.4,-152.4/2','6q',back(.517,'vidrio')],
 [165,2,'-331.4,-152.4/-328,-151.9/2','6q',back(.424,'cerrada')],[163,2,'-328,-151.9/-324.5,-151.4/2','6q',back(.637,'media')],
 // The stair at the west projects to the same plane as the two outer
 // wings, but goes one level higher than the brick facade around it.
 [164,0,'-346.2,-166.5/-351.2,-167/4','6o',brick],[164,13,'-343.3,-166.1/-346.2,-166.5/4','6o',{...brick,upper:[[.393,1.182,'cerrada']]}],
 [164,1,'-351.2,-167/-350.8,-171/4','6p',slits],[164,5,'-350.3,-175/-349.9,-178.9/4','6n',slits],
 [164,6,'-349.9,-178.9/-344.9,-178.4/4','6n',town],[164,7,'-344.9,-178.4/-341.9,-178/4','6n',town],
 [161,3,'-350.8,-171/-350.3,-175/5','6n',stair],[161,0,'-350.3,-175/-348.3,-174.7/5','6n',town],[161,2,'-348.8,-170.8/-350.8,-171/5','6o',town],
 [160,0,'-341.4,-165.9/-343.3,-166.1/4','6o',{...town,cap:['ático',0,1.094,white]}],
 [160,3,'-340.9,-169.9/-341.4,-165.9/4','6o',side],[159,1,'-338.5,-173.6/-338.9,-169.6/4','6o',{...side,upper:[[.342,.839,'media'],[.654,.815,'cerrada']]}],
 [158,2,'-341.9,-178/-340,-177.8/4','6n',town],[158,3,'-340,-177.8/-340.5,-173.8/4','6o',side]
]
