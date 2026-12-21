// Referencias de B4.3 y B4.4. Cada código es el que llevan las filas de src/parcelasB4/este/.
// 'F' abre la fotografía de fachada del Catastro (sin fecha salvo que se indique).
// 'C' abre la calle desde la posición que dio el visor, con el mes que mostraba.
export const catastro=ref=>'https://ovc.catastro.meh.es/OVCServWeb/OVCWcfLibres/OVCFotoFachada.svc/RecuperarFotoFachadaGet?ReferenciaCatastral='+ref
export const calle=(lat,lon,h)=>`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${lat},${lon}&heading=${h}&pitch=0&fov=90`
const N='nov 2024',A='ago 2022'
const c=(lat,lon,h,f=N)=>[lat,lon,h,f]
// código: [parcela, título, referencia catastral, tomas de calle, qué se ha leído]
export const fuentes={
 '43a':[5894,'Tramuntana 5','9779016BE4397N',[c(40.0509807,.0653292,139,A)],'Mampuesto, reja negra entre pilares de ladrillo y cubierta corrida de teja sobre el portón. Casa blanca de dos plantas con contraventanas claras.'],
 '43b':[5893,'Tramuntana 11','9779015BE4397N',[c(40.0508933,.0652476,140),c(40.0508315,.0651567,139)],'Portón blanco en arco rebajado, celosía blanca en el mampuesto y ciprés alto. Portillo blanco entre pilares de piedra.'],
 '43c':[5892,'Tramuntana 13 y 15','9779014BE4397N',[c(40.050771,.0650728,139)],'Bloque visto con lamas blancas entre postes. Casa blanca de revoco rugoso, celosía, zócalo de piedra y cochera marrón.'],
 '43d':[5891,'Tramuntana 19','9779013BE4397N',[c(40.0506459,.0648999,139),c(40.0505828,.0648126,139)],'Mismo bloque y lamas que el 13 y 15, chopo y olivos. La foto del Catastro es anterior: seto y calados de hormigón.'],
 '43e':[5886,'Tramuntana 25','9779008BE4397N',[c(40.0505224,.0647253,139)],'Ciprés sobre calados ovalados con imposta de teja, portón blanco en arco y buganvilla. Casa melocotón con chimenea de templete.'],
 '43f':[5885,'Tramuntana 27','9779007BE4397N',[c(40.0504611,.0646351,139)],'Portón blanco de tablas, pilares crema y calados ovalados bajo el ciprés. Casa amarilla con celosías y pérgola.'],
 '43g':[5884,'Tramuntana 29','9779006BE4397N',[c(40.0503467,.0644668,139,A)],'Tres hojas blancas lisas en la curva, calado y farol de globo. Casa blanca de cubiertas planas con semisótano y garaje.'],
 '43h':[5895,'Ramal norte','9779017BE4397N',[],'Casa blanca con teja. Solo se conoce por la fotografía del Catastro.'],
 '43i':[5896,'Ramal norte, fondo','9779018BE4397N',[],'Ladrillo, paños de bloque y reja negra con lona blanca al fondo del ramal. Solo fotografía del Catastro.'],
 '43j':[5890,'Ramal central','9779012BE4397N',[],'Casa ocre de revoco rugoso, portón blanco de lamas verticales y otro gris de barrotes. Solo fotografía del Catastro.'],
 '43k':[5889,'Ramal central, porche','9779011BE4397N',[],'Casa ocre con porche de pilares de piedra y dos olivos. Solo fotografía del Catastro.'],
 '43l':[5888,'Ramal sur','9779010BE4397N',[],'Casa blanca tras seto con hiedra y calados ovalados. Solo fotografía del Catastro.'],
 '43m':[5887,'Ramal sur 23','9779009BE4397N',[],'Casa amarilla, arco de hiedra sobre portón negro y pilares ocres. Solo fotografía del Catastro.'],
 '43n':[5898,'Gran Avenida Jaume I 104','9779020BE4397N',[c(40.050395,.0660188,319)],'Losas claras y lamas blancas entre pilares, hoja ancha y peatonal, pino. Galería acristalada sobre porche de teja.'],
 '43o':[5899,'Gran Avenida Jaume I 106','9779021BE4397N',[c(40.0503327,.0659327,319)],'Zócalo claro con lamas antracita e hiedra, puerta y portón antracita, pilar blanco del número. Casa blanca y amarilla.'],
 '43p':[5900,'Gran Avenida Jaume I 108','9779022BE4397N',[c(40.0502001,.0657612,319)],'Muro blanco con dos insertos de madera, seto recortado y portón marrón. Porche de pilares blancos y piscina.'],
 '43q':[5901,'Gran Avenida Jaume I 110','9779023BE4397N',[c(40.0500713,.0655902,319),c(40.050008,.0655015,319)],'Zócalo de piedra, banda y lamas blancas, bignonia naranja y pinos. En la primera toma una autocaravana tapa parte del frente.'],
 '43r':[5902,'Gran Avenida Jaume I 112','9779024BE4397N',[c(40.050008,.0655015,319),c(40.0499455,.0654134,319)],'Piedra con calados pardos y lamas verdes, portón verde bajo toldo curvo y pilares con bola. Casa blanca con mirador.'],
 '43s':[5903,'Gran Avenida Jaume I 114','9779025BE4397N',[c(40.0499455,.0654134,319),c(40.0498213,.0652375,319)],'Portón blanco de dos hojas, mampuesto con balaustrada blanca, ciprés y dos palmeras. Aleros ocres.'],
 '43t':[5904,'Gran Avenida Jaume I 116','9779026BE4397N',[c(40.0498213,.0652375,319),c(40.0497583,.0651512,319)],'Portón gris de tres paños, pilar de piedra con farol, calados blancos bajo el ciprés y dos pinos. Casa crema con gran cubierta de teja.'],
 '43u':[5706,'Paseo · casa de una planta','9677622BE4397N',[c(40.0499825,.0642503,229,A)],'La calle muestra el solar vallado. La casa terminada sale del Catastro, con 30/01/2024 impreso: lamas y portón antracita, pérgola.'],
 '43v':[5707,'Paseo · prisma gris','9677623BE4397N',[c(40.049855,.0644135,229,A)],'Muro crema con lamas verticales marrones y puerta metálica. Prisma gris en vuelo y balcón de vidrio.'],
 '43w':[5708,'Paseo · dos cuerpos grises','9677624BE4397N',[c(40.0497924,.0644999,229,A)],'En obra en la calle. El Catastro la muestra acabada, con puerta antracita de listones.'],
 '43x':[5710,'Paseo · solar y casa posterior','9677626BE4397N',[c(40.0496646,.064605,229,A)],'Solar 5709 con postes de valla. Detrás, casa blanca de una planta. Toma borrosa.'],
 '43y':[6023,'Gran Avenida Jaume I 23','9876001BE4397N',[c(40.0498213,.0652375,139),c(40.0497583,.0651512,139)],'Mampuesto, portón negro y paños blancos encastrados entre pilares de piedra. Casa rosada con piscina.'],
 '43z':[6024,'Jaume I, esquina sur de Gregal','9876002BE4397N',[c(40.0498833,.0653248,139)],'Muro crema y lamas blancas que siguen la curva, sin chaflán. Portón blanco entre pilares. Casa amarilla con marquesina.'],
 '43aa':[6025,'Gregal 25','9876003BE4397N',[c(40.0496988,.0656029,229),c(40.0495772,.0657246,229)],'Muro ocre con tres calados blancos de base curva, jazmín encima y portón blanco de tablas. Casa crema junto a la piscina.'],
 '43ab':[6026,'Gregal 23','9876004BE4397N',[c(40.0495772,.0657246,229)],'Portón blanco con cresta de puntas entre pilares de piedra con farol. Casa terracota con terraza de balaustres.'],
 '43ac':[6027,'Gregal 21, fondo','9876005BE4397N',[c(40.0494699,.065832,229)],'Zócalo bajo y ciprés seco de casi tres metros hacia la calle peatonal, jacarandas detrás. Casa naranja con rejas blancas.'],
 '43ad':[6028,'Gregal 21','9876006BE4397N',[c(40.0493627,.0659393,229)],'En obras en la calle. Muro de bloque gris, pilar ocre en la esquina y jacaranda. La casa roja con porche de piedra sale del Catastro.'],
 '43ae':[6180,'Jaume I, entre Gregal y Remolins','9976001BE4397N',[c(40.0500713,.0655902,139),c(40.0498833,.0653248,139)],'Muro crema con lamas blancas anchas y portón gris azulado. Casa amarilla de dos plantas con puerta de madera y balcón curvo.'],
 '43af':[6181,'Hilera de Remolins · esquina y Jaume I','9976002BE4397N',[c(40.0502665,.065846,139),c(40.0501348,.065677,139),c(40.0500667,.0661097,229),c(40.0499906,.0661857,229)],'Muro ocre con calado blanco y ciprés. Portón rojo de barrotes en la calle interior. Números 45 a 35 de Remolins, cada uno con su cierre.'],
 '43ag':[6181,'Hilera de Remolins · Gregal y tramo hacia el mar','9976002BE4397N',[c(40.0498443,.0663301,229),c(40.0497768,.066398,229),c(40.0495555,.0666227,229),c(40.0494101,.0667683,229),c(40.0492809,.0660297,49),c(40.0491326,.0661597,49),c(40.0489895,.0663021,49)],'Piedra irregular clara con lamas blancas en Gregal 16 a 28. En Remolins 27 a 31, lamas grises, puerta de madera en arco y calado con ciprés.'],
 '43ah':[6021,'Torre y pista junto al cauce','9874803BE4397S',[c(40.04945,.06472,139)],'Muro blanco con calado vertical entre pilares, malla verde de la pista y farolas dobles.'],
 '43ai':[1082,'Olimpia, bloque II','0076001BE4397N',[c(40.0502665,.065846,139),c(40.0500667,.0661097,49),c(40.049916,.0662588,49),c(40.0497768,.066398,49)],'Revoco crema rugoso con calado blanco ovalado bajo ciprés recortado. Portal blanco retranqueado con arco y puerta de madera.'],
}
