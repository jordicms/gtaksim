// Fincas del Catastro de cada grupo de F sur (índices de data/plots.json), por casilla.
// Un grupo entra en `hechos` cuando sus fachadas y cierres están escritos.
export const grupos={
 g1:{
  '1,18':[3603,3952,3953,3954,3955,4036,4037,4049],
  '2,18':[4038,4039],
  '1,19':[3604,3951],
  '2,19':[3804,3805,3810,4040],
  '2,20':[3808,3811],
  '3,20':[3806,3807],
  '3,21':[3681,3683,3800,3801],
  '4,21':[3803]
 }
}
export const hechos=['g1']
export const celdas=new Map(hechos.flatMap(g=>Object.entries(grupos[g]).flatMap(([c,l])=>l.map(cp=>[cp,c]))))
