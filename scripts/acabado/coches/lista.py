"""Qué coches se usan. escala: para que ocupen lo que ya ocupa el coche del juego.
casilla: sitio en el mapa común de 2048×1024 (x,y,ancho,alto)."""
# El todoterreno, la camioneta y el deportivo del lote no se usan: son americanos o recuerdan a una marca.
COCHES={ # nombre: cuerpo, escala, casilla, material, rueda, casilla de rueda
 'compacto':('Compact Body',1.06,(0,0,512,512),'Body','Wheel',(1024,768,256,256)),
 'utilitario':('Hatchback Body',.93,(512,0,512,512),'Body_1','Wheek',(1280,768,256,256)),
 'berlina':('Sedan Body',.94,(1024,0,512,512),'Body_5','Wheel_4',(1536,768,256,256)),
 'familiar':('Wagon Body',.94,(1536,0,512,512),'Body_8','Wheel_7',(1536,768,256,256)),
 'monovolumen':('minivan body',.94,(0,512,512,512),'Body_2','Wheel_1',(1792,768,256,256)),
}
OPTICA=(1024,512,512,256);PLACAS=(1792,512,256,256);MAPA=(2048,1024);FURGONETA=.59
# Parrillas cromadas que se apagan para que no recuerden a ninguna marca.
SIN_CROMO=('monovolumen','berlina','familiar')
