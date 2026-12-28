# Enhebra para Android

Una app pequeña que muestra la web de Enhebra, que lleva dentro. Funciona sin conexión.

- **Cambios automáticos:** al abrirse mira `version.json` en https://regiraem20.github.io/enhebra/. Si hay cambios, los descarga, comprueba cada archivo y los usa en la siguiente apertura. Solo hace falta una APK nueva si cambia algo de esta carpeta.
- **Datos:** las clases se guardan en el móvil, ligadas a esa dirección y al paquete `io.github.regiraem20.enhebra`. No cambies ninguno de los dos.
- **Lo que añade Android:** guardar en Descargas, imprimir o crear un PDF, elegir archivos, voz, pantalla encendida y botón Atrás (`assets/android.js` y `Puente.java`).

## Construir

`construye.py` explica las opciones. Para entregar una APK, sube `VERSION` y firma siempre con la misma clave: con otra, Android no deja actualizar. La clave no está en este repositorio ni debe estarlo.

## Probar

El flujo `App de Android` la construye con una clave de prueba y la maneja en un Android virtual (`pruebas/`).
