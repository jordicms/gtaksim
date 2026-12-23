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
 },
 g2:{
  '2,22':[3451,3452,3453,3593],
  '3,22':[3449,3450,3462,3463,3464,3591,3592,3680],
  '4,22':[3440,3441,3442,3682,3802,4032],
  '2,23':[3074,3456,3457,3458],
  '3,23':[3298,3299,3300,3301,3302,3303,3304,3305,3459,3460,3465,3466,3467,3468,3469,3470,3471],
  '4,23':[3443,3444,3445]
 }
}
export const hechos=['g1','g2']
export const celdas=new Map(hechos.flatMap(g=>Object.entries(grupos[g]).flatMap(([c,l])=>l.map(cp=>[cp,c]))))
