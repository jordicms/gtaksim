# E · Sur · Notas para viario

[Índice](README.md)

**Actualizado:** las aceras y los portones de esta nota se han revisado con la ortofoto. Lo que ha cambiado y lo que queda está en [viario-portones](../../viario-portones/README.md#d-e4-y-e5).

No se ha cambiado ninguna calzada, bordillo, paso ni aparcamiento.

## Los dos avisos del viario de E

- **Calle trasera de Vicent Fuentes (vía 24037148).** El eje está bien: coincide con la ortofoto. Lo que sobraba eran los volúmenes 14706 y 14963, dos franjas de suelo de las fincas 4445 y 4481. Se han retirado en `src/civic.js` y la calle queda libre.
- **Cancela de Alfondeguilla.** Sigue sin dibujarse, porque cerraría el paso a las torres.

## Coches aparcados ante un portón

Ninguno de los 49 portones tiene un coche delante. Se repite con `node scripts/parcelas-e-sur/umbrales.mjs`.

## Aceras que entran en una finca

Medidas en metros del juego, con el viario de E que está en `main` (`bec91ac2`). La acera dibujada pasa la línea del Catastro en estos frentes. El cierre se ha retirado hasta quedar detrás. Si la acera se ajusta, basta con repetir `node scripts/parcelas-e-sur/lindes.mjs`.

| Finca | Frente | Entra |
|---|---|---:|
| CP 4606 | Columbretes 20, X −477 a −411 / Z 1965 a 1997 | 2,40 m |
| CP 4606 | Almenara, X −477 a −463 / Z 1913 a 1961 | 2,40 m |
| CP 4607 | Almenara 11, X −463 a −454 / Z 1895 a 1913 | 2,40 m |
| CP 4612 | La Punta 25, X −373 a −339 / Z 1882 a 1897 | 2,40 m |
| CP 4626 | Torreblanca, X −286 a −249 / Z 1935 a 2012 | 1,86 m |
| CP 4652 | Almenara 6, X −431 a −421 / Z 1808 a 1830 | 1,70 m |
| CP 4535 | Almenara, X −475 a −467 / Z 1907 a 1936 | 1,51 m |
| CP 4430 | Aín, X −665 a −660 / Z 1963 a 1981 | 1,50 m |

**CP 4606, Almenara:** revisado con la ortofoto de 2024. El eje y los coches aparcados están bien. La línea del Catastro pasa por delante de los coches, a 1,5–2,5 m del eje, y el seto real está detrás, a 5,7–6,1 m. El muro se queda detrás de la acera.

Otras siete fincas ceden 1 m o menos: 4536, 4608, 4609, 4610, 4611, 4614 y un segundo frente de 4607.

## Paso de los coches

Ningún cierre pisa una acera ni estrecha una calle, ni con las calles actuales ni con las de E. Se han recorrido los carriles de X −900 a −150 y Z 1780 a 2020 cada 0,42 m, con un radio de 1,02 m. Son 10.187 puntos en 33 vías. La calle trasera de Vicent Fuentes tenía 317 puntos cortados y ahora ninguno.

Quedaban 167 puntos cortados en la vía 971135160 y sus dos enlaces, X −476 a −425 / Z 1772 a 1792: el mapa la metía dentro del supermercado. Corregido en `claude/acabado-calles`; el carril da la vuelta en el patio.

La vía 1188, entre Columbretes y Alcalà de Xivert, entra por la línea de la finca 4430. El muro se abre ahí.
