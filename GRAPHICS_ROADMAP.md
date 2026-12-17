# Brisa · Evolución gráfica

Trabajo local desde `main@eba9f1c` en la rama `mejora/arquitectura-grafica`. Este trabajo no se publica ni se integra en main automáticamente. Véase [arquitectura, acoplamientos y protocolo](GRAPHICS_ARCHITECTURE.md).

## 1 · Referencia inicial

- La compilación de partida genera 440 paquetes de detalles, 7 728 450 bytes de HTML web y 15 423 945 bytes de HTML autónomo. Los hashes se guardan en la medición. La cartografía de entrada tiene SHA-256 `1c508f4377d401f4c9194c0904eed80491341a5fba755088aa565e13c43e0d42`.
- La medición histórica en Node se detenía por falta de `measureText` en el lienzo simulado. Se añadió una estimación del ancho solo para que la maquetación pueda continuar. Con Node 23.10.0 x64 se midieron 100,04 MiB al inicio, 117,13 MiB en Els Terrers tras vaciar la cola y de nuevo 117,13 MiB al regresar. Al cambiar a Eco quedaron 107,99 MiB. Son geometrías y matrices, con 852 sectores creados y 811 retirados antes del cambio.
- La prueba corta de Chrome recorrió las seis escenas con WebGL 2 y KTX2. El proceso de control x64 agotó el tiempo de espera del navegador. Se repitió correctamente con Node 24.22.3 arm64. La pantalla táctil emulada corre en la GPU del Mac.
- Queda fuera del alcance de una prueba de escritorio conocer el consumo térmico o la autonomía en iOS y Android físicos.

## Secuencia de integración

1. Contrastar la referencia de Chrome con los artefactos finales y vigilar altas y bajas en varias vueltas.
2. Validar banco, papelera y palmera antes de extender las familias. Mantener el contrato de `bindProp` y los lotes de bajo coste.
3. Incorporar el cargador sin simplificar la jerarquía original, con presupuestos y cancelación.
4. Probar acabados por superficie y proteger letras, vidrio y cubiertas.
5. Medir detalle, perfiles y técnicas de luz de forma independiente.
6. Contrastar vegetación y escenarios en un laboratorio aislado en web y sin conexión.
