// The poster and the second sign face Torre Sant Vicent. The counter
// and glazed door face La Corte, on the 5.1 m nearest to the corner.
// Everything here uses the axes of BU 110/4, towards the car park.
export const pharmacySite=[-191.7565655,-76.9459628,1.5145178]
// Arrival from Torre Sant Vicent through the open gate and past the pool.
// The much closer gate at number 60 belongs to the residents.
export const pharmacyWalk=[
 [-195.99,-61.86],[-195.81,-66.75],[-195.45,-71.98],[-193.45,-73.04],
 [-190.38,-72.81],[-190.28,-77.56]
]
export function pharmacyGarden({area,palm,element,hedge}){
 area(-4.072,2.264,19.812,11.704)
 element('pharmacy',3.97,8.217,.21,.21,4.065)
 hedge(-6.349,7.964,7.053,.578,.931)
 hedge(3.393,4.485,1.423,.643,.924)
 hedge(-8.834,2.295,1.519,.456,.892)
 for(const [x,z] of [[.682,7.982],[-.249,7.912]])element('oleander',x,z,.757,.758,1.226)
 palm(-8.918,-23.211,10.721)
}
