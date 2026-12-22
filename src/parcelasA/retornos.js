// The old straight garden fence is part of the private edge, even
// though it was sketched in the same section as the promenade. Suppress
// its exact pieces (visual and obstacle), never the public kerb or bays.
export function surveyedReturn(map,side,[x,z]){
 if(side<0)return jardinesSur(map,x,z)||map.buildings?.[21525]?.p[1]?.join()==='-117.8,176.4'&&
  x>=-110.5&&x<=-85&&z>=164&&z<=206.6
 return map.buildings?.[22054]?.p[2]?.join()==='-86.4,198.1'&&x>=-91&&x<=-73&&z<=205.6
}
// B4.8 · numbers 22 to 24 and the towers of Josep García have their own
// fence on the plot line, about a metre behind this inferred one.
const jardinesSur=(map,x,z)=>map.buildings?.[21541]?.p[0]?.join()==='-173,278'&&
 (z>229.4&&z<338&&x<-124||z>388&&x<-200)
