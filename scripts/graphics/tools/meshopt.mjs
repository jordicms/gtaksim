// Build-only dependency. The optional decoder already ships with Three.
import optimizer from 'meshoptimizer'
export const {MeshoptEncoder,MeshoptSimplifier}=optimizer
await MeshoptEncoder.ready
