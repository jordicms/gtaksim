// Tamaño al que usa el móvil cada una: la mitad, y la huerta el del plano lejano.
export const chicas={relieve:[1024,1536],cubiertas:[1024,1024],huerta:[768,1536]}
export const imagenes=Object.keys(chicas).flatMap(n=>[n+'.webp',n+'-movil.webp'])
