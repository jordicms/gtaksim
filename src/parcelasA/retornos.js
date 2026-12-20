// The old straight garden fence is part of the private edge, even
// though it was sketched in the same section as the promenade. Suppress
// its exact pieces (visual and obstacle), never the public kerb or bays.
export function surveyedReturn(map,side,[x,z]){
 if(side<0)return map.buildings?.[21525]?.p[1]?.join()==='-117.8,176.4'&&
  x>=-110.5&&x<=-85&&z>=164&&z<=206.6
 return false
}
