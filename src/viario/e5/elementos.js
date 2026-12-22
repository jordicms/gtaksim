import {gimeno} from './secciones.js'

// Los árboles de Gimeno Tomás forman bóveda desde Aquarama hasta el campo de fútbol.
export function elementos({run,place}){
 const g=run(gimeno)
 for(const x of [-1088,-1074,-1062,-1049,-1037,-1024,-1011,-999,-986,-973,-960,-948,-936,-924,-912])place(g,x,-5.9,'tree')
 for(const x of [-1102,-1093,-1056,-1040,-1029,-1016,-990,-978,-962,-945,-931])place(g,x,6.3,'tree')
}
