import {blank,outline,pane,ivory} from './casas.js'

// The long house was still being built in November 2024. F1298
// confirms the stone, the horizontal opening and the finished lintel.
const white='#fbfaf5',stone='#eddabd',grey='#c1bdb5',wood='#78513b'
const a=[-330.2,-318.9],b=[-298.6,-317.7]
const wall=blank(white),door=(t,w,s=.092,h=2.83)=>pane(t,w,'luna',s,h,'#667579')
const low=(w,h=3.198,tone=white)=>outline(w,tone,a,[1,h])
const slot=(t,w)=>door(t,w,.669,2.786)
const rock=w=>[.5,w,-.143,3.349,'#eed8b5','travertino']
const tile='#ceac7c',cream='#f8d49a',warm='#fff9f0'
const part=(p,c=warm)=>outline(p,c,b,[1,3.703])
const grille=(t,w)=>pane(t,w,'mallorquina',1.125,2.491,wood,'#564c46')
const ochre=blank(cream)
const box=(t,w)=>({t,w,d:.728,from:1,to:1,relative:true,wall:.06,soffit:.237,guard:0,
   lining:white,inside:'#b8b8b2',slots:[[.496,w*.871,.163,2.624,'luna','#7f918e']]})
export const porcheEuropa=[
 [994,0,'-341.4,-327.2/-341.8,-321.8/1','34l',low([4,2,-342.9,-321.8,3,-342.5,-327.3],1.828,grey)],
 [995,0,'-313.5,-330/-306.3,-329.5/1','34r',{...low([7,3,-309.5,-322.4,6,-313.6,-328.4]),ground:[door(.494,5.206)]}],
 [996,0,'-316.8,-326.9/-319.3,-326.8/1','34r',low([11,5,-327.2,-327.6,10,-316.7,-328.6])],
 [996,7,'-327.1,-330.1/-316.8,-329.5/1','34r',{...wall,loggias:[{from:0,to:0,walkIn:true,t:.522,w:8.871,d:2.08,soffit:.248,
    guard:0,wall:0,lining:white,inside:'#c5bdb1',slots:[[.488,7.435,.027,2.74,'luna','#839591']]}]}],
 [997,0,'-310.7,-317.2/-317.8,-317.6/1','34p',low([8,4,-309.6,-320.5,7,-309.9,-317.1],3.199,stone)],
 [997,5,'-303.7,-320.1/-303.9,-316.7/1','34p',{...blank(stone),finish:'travertino'}],
 [997,6,'-303.9,-316.7/-309.9,-317.1/1','34p',{...blank(stone),finish:'travertino',ground:[door(.126,.535),door(.54,2.318,1.226,2.339),door(.921,.461)]}],
 [997,7,'-309.9,-317.1/-310.7,-317.2/1','34p',{...blank(stone),finish:'travertino'}],
 [998,0,'-336.7,-319.3/-336.9,-319.3/2','34j',outline([21,0,-336.7,-319.3,4,-331.7,-328.3,13,-309.5,-322.4,20,-330.2,-318.9],white,a,[2,6.426])],
 [998,1,'-336.9,-319.3/-336.2,-329.2/2','34m',{...wall,patches:[rock(9.928)],upper:[slot(.682,.781)],
   ground:[door(.415,2.931),door(.853,.827)]}],
 [998,3,'-336,-329.2/-331.7,-328.3/2','34j',{...wall,patches:[rock(4.368)],ground:[door(.421,2.481)],upper:[door(.396,1.677,.434,2.693)]}],
 [998,4,'-331.7,-328.3/-327.2,-327.6/2','34j',{...wall,ground:[door(.465,3.834)],upper:[slot(.453,2.836)]}],
 [998,7,'-325,-327.2/-321.2,-326.9/2','34r',{...wall,loggias:[box(.5,3.687)]}],
 [998,8,'-321.2,-326.9/-319.3,-326.8/2','34r',{...wall,loggias:[box(.5,1.847)]}],
 [998,9,'-319.3,-326.8/-316.8,-326.9/2','34r',{...wall,loggias:[box(.5,2.43)]}],
 [998,10,'-316.8,-326.9/-313.7,-326.9/2','34r',{...wall,loggias:[box(.5,3.018)]}],
 [998,11,'-313.7,-326.9/-309.2,-327.2/2','34r',{...wall,loggias:[box(.45,3.816)]}],
 [998,15,'-309.8,-318.1/-317.7,-318.7/2','34o',{...wall,upper:[door(.389,.853,.093,2.719)]}],
 [998,16,'-317.7,-318.7/-327.8,-319.3/2','34m',{...wall,patches:[rock(10.103)],ground:[door(.232,1.334)],upper:[door(.951,.644,.122,2.784)]}],
 [998,18,'-327.6,-321.6/-330,-321.7/2','34m',{...wall,ground:[door(.5,2.279)]}],
 [998,20,'-330.2,-318.9/-336.7,-319.3/2','34m',{...wall,patches:[rock(6.512)],ground:[door(.532,2.546,1.264,1.766)],upper:[slot(.771,2.019)]}],

 // Two gables on Amèrica. On Europa the tall one continues over
 // the outdoor dining area and ends on the thin corner column.
 [991,0,'-292.4,-317.4/-292.4,-317.2/1','34x',part([7,3,-298.1,-325.3,6,-292.3,-319.1],cream)],
 [991,1,'-292.4,-317.2/-298.6,-317.7/1','34y',{...ochre,trim:white,pitch:[1.883,13.787,.943,tile,.27,5.807],
   ledges:[[.938,12.331,3.532,.177,.36,cream],[.777,6.275,3.149,.141,.201,ivory]],
   loggias:[{t:.508,w:5.905,d:4.191,from:0,to:0,walkIn:true,soffit:.374,guard:0,wall:0,
     lining:warm,inside:'#ecd6a7',posts:[[.37,.162,.026]],slots:[[.308,1.337,.352,2.247,'nogal',wood],[.757,1.716,.898,1.534,'mallorquina',wood]]}],
   patches:[[.786,.412,4.204,.248,'#998061','persiana'],[1.154,.389,4.204,.248,'#998061','persiana']]}],
 [991,2,'-298.6,-317.7/-298.1,-325.3/1','34z',{...wall,ground:[grille(.382,1.386)]}],
 [992,0,'-288.1,-324.7/-298.1,-325.3/1','34s',part([8,4,-293.8,-331.1,7,-286.4,-324.6])],
 [992,1,'-298.1,-325.3/-297.7,-332.3/1','34s',{...wall,ground:[grille(.598,1.147)]}],
 [992,2,'-297.7,-332.3/-293.8,-332/1','34t',{...ochre,ground:[grille(.461,1.583)],patches:[[.5,3.904,-.106,3.516,white]],
    pitch:[.686,2.246,.5,tile,.128,.145]}],
 [992,4,'-293.8,-331.1/-285.8,-330.6/1','34s',{...wall,ground:[grille(.722,1.495)],flues:[[.125,3.199,1.635,.696,white,'huecos'],[.809,6.063,1.687,.743,white,'huecos']]}],
 [992,5,'-285.8,-330.6/-286.2,-324.6/1','34t',{...wall,ground:[grille(.673,1.412)]}],
 [993,0,'-286.4,-324.6/-286.9,-317/1','34x',{...part([6,3,-292.3,-319.1,5,-288.1,-324.7],cream),porticoSide:true}],
 [993,1,'-286.9,-317/-292.4,-317.4/1','34x',{...ochre,trim:white,cornerPorch:{width:3.721,depth:5.241,post:.196,soffit:.313,
    inside:warm,windows:[[1.818,2.652,.347,2.633,'galeria','#a1b9b1']]},ledges:[[.5,5.612,3.132,.132,.204,ivory]]}]
]
