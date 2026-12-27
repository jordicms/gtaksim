import {gable} from './art.js'
import {sites} from './lodgings.js'
import {kit,ivory,white,ink,red,petrol,blue,wood,green} from './hotelGardens.js'

// The three adjoining pitched roofs are visible from the street and also
// as separate ridges from the aircraft. Include the rear gables as well.
function barraques(view){
 const p=sites.barraques,{b,t,sign,floor,seto}=kit(view,p)
 const height=3.838,run=2.607,len=Math.hypot(run,height),a=Math.atan2(height,run)
 // Paja vieja, parda y sin dorar.
 const tiles=['#7d7061','#74685a','#877a6a','#6d6254']
 for(const x of [1.84,7.04,12.24]){
   for(const z of [-14.14,.026])view.local(p,gable,ivory,x,z,3.407,5.206,height,.95)
   for(const s of [-1,1]){
     const u=x+s*run*.5
     b('#6b6053',u,-7.2,3.438+height/2,len+.057,.239,14.34,0,0,-s*a)
     b('#5f5549',u,.09,3.458+height/2,len+.102,.191,.161,0,0,-s*a)
     for(let j=0;j<20;j++){
       const v=(j+.5)/20
       b(tiles[j%4],x+s*(v*run+.076),-7.071,3.47+height*(1-v)+.054,len/19.4,.136,14.42,0,0,-s*a)
       if(j%4===0)b(wood,x+s*run*v,.185,3.474+height*(1-v),.127,.131,.163)
     }
   }
   t('#5d5246',x,-7.098,7.413,.132,14.636,.124,0,Math.PI/2)
   b(ink,x,.115,7.641,.043,.746,.055)
   b(ink,x,.119,7.732,.484,.038,.057)
 }
 sign('RESTAURANT',1.84,.113,4.78,2.77,.622,ivory,ink)
 sign('LES BARRAQUES',1.84,.114,4.167,3.927,.661,ivory,ink)
 b('#d5b39a',7.04,5.69,-.036,19.732,.344,11.38)
 for(let j=0;j<11;j++)b('#ba9284',7.04,.686+j,.138,19.67,.008,.031)
 for(let j=0;j<19;j++)b('#bd9c86',j-1.947,5.734,.14,.026,.008,11.23)
 for(const x of [-2.46,2.26,6.99,11.73,16.46]){
   b(white,x,9.96,1.534,.147,3,.161)
   if(x!==6.99)b(white,x,.487,1.534,.146,3.036,.141)
   b(white,x,5.246,3.084,.166,.183,9.633)
 }
 for(const z of [.439,5.264,9.96])b(white,7.012,z,3.026,19.136,.186,.182)
 for(let j=0;j<10;j++)b(j%2?'#e7ded2':'#f1ece2',7.011,.638+j*.348,3.039,18.79,.084,.368,0,(j%2?1:-1)*.184)
 for(const z of [1.42,2.93,4.76,6.54,8.52])seto(green,17.892,z,1.21,2.061,2.35,2.466)
 floor('#d2bca4',7.096,12.737,4.816,2.916,.061)
}

function opera(view){
 const {b,sign,floor,seto}=kit(view,sites.opera)
 const wave=u=>4.964+.472*Math.cos((u+2.318)*Math.PI*2/6.191)
 b('#aeb6b0',-1.417,-.019,4.93,46.94,3.803,.25)
 for(let i=0;i<34;i++){
   const x=-24.34+i*1.381
   b(i%3?'#3e5a69':'#4b6471',x,.138,4.48,1.365,2.013,.065)
   b('#26343a',x,.177,4.49,1.406,.066,.038)
 }
 const curve=88
 for(let j=0;j<curve;j++){
   const x=(j-curve/2)*.509-2.27,y=wave(x),dy=wave(x+.509)-y
   const len=Math.hypot(.509,dy)
   b(ivory,x+.2545,.57,y+dy/2+.21,len+.034,.281,.993,0,0,Math.atan2(dy,.509))
   b(white,x+.2545,.24,(y+dy/2+6.864)/2,.512,6.785-y-dy/2,.196)
 }
 for(const x of [-23.8,-22.08,-12.39,-10.65,5.98,7.716,18.299,20.05]){
   b(ivory,x,.545,3.662,.207,7.498,1.041,0,.094)
 }
 for(const x of [-10.65,5.98])b('#a14d37',x+.81,.36,3.112,1.486,6.232,.119)
 for(const x of [-11.481,5.24])floor('#d6d3c9',x,5.84,3.71,11.672,.042)
 for(let i=0;i<21;i++)b(i%2?wood:'#8c573a',-13.51+i*.108,10.06,1.081,.105,2.21,.12)
 for(let i=0;i<8;i++)b(wood,3.94,10.09-i*.108,1.107,.123,2.28,.109)
 b('#525455',5.998,10.048,1.122,.779,2.309,.212)
 sign('LA ÓPERA',6.028,10.17,1.564,.661,.25,'#4e4c4a',white)
 for(let i=0;i<9;i++)seto(i%2?'#527637':'#799556',-7.632+1.069*i,7.197,.663,1.734,1.317,1.146)
}

function market(view){
 const {b,floor,sign}=kit(view,sites.consum)
 b('#cfd0c8',6.589,-.014,4.867,49.059,3.48,.308)
 b('#f07925',6.496,.158,5.728,49.081,1.652,.12)
 sign('consum',8.891,.237,5.741,8.169,1.61,'#ed6e21',white)
 sign('Supermercat',-10.14,.237,5.718,7.82,.964,'#ec7926',white)
 for(const x of [-16.52,-12.48,-8.44,-4.4,-.36,18.76,22.8,26.84,30.88]){
   b('#909aa0',x,.213,2.039,4.011,3.288,.114)
   b('#354d54',x,.311,2.576,3.86,2.648,.098)
   b('#dbddd9',x,.36,2.562,.115,2.656,.069)
 }
 for(const x of [3.031,9.017])b(white,x,1.061,3.757,.12,.136,2.04)
 b('#b5bdbe',7.66,1.12,3.724,19.013,.234,2.636)
 for(const [x,w] of [[-8.904,13.31],[22.276,8.412]]){
   for(const k of [-1,1]){
     b('#f47b25',x,14.143+k*1.239,2.942,w,.119,2.711,0,-k*.087)
     b('#ca6835',x,14.143+k*2.557,3.066,w,.151,.093)
   }
   for(const k of [-1,1]){
     const dx=x+k*(w-1.074)/2
     b('#838e8f',dx,11.78,1.494,.136,3.119,.136)
     b('#52616a',dx,14.14,2.778,.108,.096,5.175)
   }
 }
 floor('#c5c6bf',7.28,1.887,49.665,3.75,.026)
 floor('#a8a9a7',-8.904,14.563,13.284,7.287,.014)
 floor('#a8a9a7',22.276,14.563,8.245,7.287,.014)
 for(const x of [-15.429,-12.819,-10.209,-7.599,-4.989,-2.379,9.305,11.915,18.361,20.971,23.581,26.191])
   floor(white,x,14.49,.09,5.247,.026)
 // Parallel to Gran Avinguda, the opposite end of the shop is taller.
 const end=[-473.45,1763.6,4.35241]
 const {b:side,sign:brand}=kit(view,end)
 for(let j=0;j<11;j++)side('#b0b4b1',j*3.395-17.443,.038,3.101,.075,6.14,.14)
 for(let j=0;j<5;j++)side('#565d62',j*3.961-6.522,.089,4.108,1.359,.636,.066)
 side('#ea761e',-14.311,.092,7.143,6.262,2.739,.15)
 brand('consum',-3.61,.271,7.42,10.114,1.959,'#e76822',white)
 for(const x of [-6.91,-.373])side('#515660',x,0,6.91,.094,1.284,.141)
 // The same panels on the two sides without a photograph: les Barraques
 // and the yard behind. The loading doors and the high windows are estimated.
 for(const [at,w,doors] of [[[-424.1,1779.1,1.3078],43,[]],[[-455,1790.85,-.3436],53.6,[-14.2,3.6]]]){
   const {b:wall}=kit(view,at),n=Math.round(w/3.4)
   for(let j=0;j<=n;j++)wall('#b0b4b1',(j/n-.5)*(w-.1),.038,3.101,.075,6.14,.14)
   for(let j=2;j<n-1;j+=2){
     const x=((j+.5)/n-.5)*w
     if(!doors.some(d=>Math.abs(d-x)<3.2))wall('#565d62',x,.089,4.108,1.359,.636,.066)
   }
   for(const x of doors){
     wall('#8f9698',x,.07,1.75,3.5,3.5,.1)
     for(let k=1;k<7;k++)wall('#767d80',x,.125,k*.5,3.4,.035,.03)
   }
 }
}

function domestic(view){
 for(const [k,n,z] of [['azahar','4',4.077],['senia','28',7.68]]){
   const {b,o,sign,floor}=kit(view,sites[k]),az=k==='azahar'
   floor(az?'#c5b299':'#d7cbb2',0,z*.5,6.24,z+.15,.036)
   for(const s of [-1,1]){
     b(white,3.05*s,z,.946,.413,1.992,.437)
     if(az)o(white,3.05*s,z,2.13,.185,.185,.185)
   }
   for(let j=0;j<(az?12:5);j++)b(az?white:wood,-.901,z+.12,.268+(az?.117:.208)*j,3.948,az?.071:.166,.077)
   for(const a of [-2.791,1.056])b(az?ivory:wood,a,z+.161,.848,.094,az?1.751:1.168,.102)
   sign(n,3.05,z+.23,1.33,.234,.16,petrol,white)
   if(!az)for(const s of [-1,1])b('#6e4a31',0,-2.16+s*1.59,3.951,6.842,.184,3.335,0,s*.276)
 }
}

function serviverd(view){
 const {b,floor,sign}=kit(view,sites.serviverd)
 b('#f6f5eb',0,.038,4.395,22.825,2.22,.161)
 b('#72796d',0,.126,5.351,22.907,.346,.161)
 b('#efeddb',0,.114,5.996,22.966,.264,1.615,0,.353)
 sign('SERVIVERD',2.118,.139,4.63,9.31,1.087,white,'#717151')
 sign('JARDINERÍA   ·   EXTERIOR',2.176,.14,3.801,7.879,.46,white,'#655d47')
 floor('#80a347',.007,5.14,21.339,10.057,.033)
 floor('#ece2cf',.037,6.387,2.63,12.766,.054)
 for(let k=0;k<8;k++)floor('#b1ad98',0,.741+k*1.29,2.526,.101,.063)
 sign('P',9.455,.151,3.916,.941,1.004,blue,white)
 b('#ede4ce',8.912,9.782,.704,.923,1.111,.152)
 sign('OLIVOS',8.92,9.871,.85,1.012,.311,red,white)
}

export function restaurantView(view){
 const bakery=kit(view,sites.forn)
 bakery.sign('A L I M E N T A C I Ó N',-3.854,1.116,2.733,5.84,.456,ivory,'#452e25')
 bakery.sign('García',3.04,1.221,2.756,4.658,.492,'#7f2724',white)
 barraques(view)
 opera(view)
 market(view)
 domestic(view)
 serviverd(view)
}
