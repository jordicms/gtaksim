// Sitio reservado para los locales de cerca: cuántas ranuras y, por malla (obra,
// fondo, vidrio, letras), [vértices, índices].

export const RANURAS=[[2,[2300,3800],[2900,7500]],[3,[3400,5600],[5000,14000]],[2,[7200,13300],[7400,21600]],[2,[2900,5000],[10400,34600]],[1,[10700,17400],[12100,34600]]].flatMap(([n,a,b],clase)=>Array(n).fill({clase,sitio:[a,b,[64,96],[112,168]]}))
// Lo que puede pesar la versión ligera, en triángulos.
export const LIGERO=1880
// Si un interior cabe en alguna ranura, contando la obra de su fachada.
export const cabeEn=(v,i,obra)=>RANURAS.some(({sitio:[a,b]})=>(!obra||obra.attributes.position.count<=a[0]&&obra.index.count<=a[1])&&v<=b[0]&&i<=b[1])
