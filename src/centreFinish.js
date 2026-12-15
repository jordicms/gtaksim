// The survey often splits one building into a corner, shallow bays
// and a staircase. Share the plaster and roof across those seams.
const groups=[
 ['#ebcea5','#b67956',11,'brick',[
   '-914.4,95.4/-915.4,95.3/4','-915.6,107.7/-915.9,111/4',
   '-917.2,114.3/-917,111.9/5','-914.8,100.2/-914.7,98.3/4','-916.7,119.4/-916.4,116.5/44'
 ]],
 ['#e7c39d','#c07d5a',11,'brick',['-919.9,152.4/-918.8,141.1/23','-919.9,152.4/-920.9,152.3/4']],
 ['#eee1ca','#c59770',9,'stone',[
   '-919.1,183.5/-919.5,183.4/37','-921.4,166.4/-922.4,166.3/4',
   '-922.1,173.6/-923.1,173.5/4','-922.5,177.8/-923.5,177.7/4'
 ]],
 ['#f5e5ce','#b6724f',8,'classic',['-866.29,124.1/-868.23,143.48/4']],
 ['#f7f0e2','#be7652',4,'white',['-924.2,15.5/-923.8,10.6/17','-905.7,6.2/-906.6,6.1/4','-868.1,-63.7/-867.7,-67.7/4']],
 ['#eed1ae','#c37c55',11,'brick',['-844.4,211.6/-844.4,212.3/13']],
 ['#f2eada','#ba7b57',9,'white',['-880.2,389.5/-882,391/38']],
 ['#f6ead3','#b1714b',8,'classic',['-929.2,-70.6/-929,-73/4']]
]
const palette=new Map()
for(const [body,roof,band,house,keys] of groups){
 const finish={body,roof,band,house}
 for(const key of keys)palette.set(key,finish)
}
export function centreFinish({p}){
 const [x,z]=p[0]
 if(x< -935||x> -835||z< -85||z>400)return
 return palette.get(p[0]+'/'+p[1]+'/'+p.length)
}
