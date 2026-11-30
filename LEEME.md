# Nueve Vidas: APK (Android) y EXE (Windows)

Este proyecto envuelve el juego (`src/index.html`) en una app de escritorio (Electron) y una app Android (Capacitor).
Incluye Three.js en local, así que el juego funciona sin internet. Las fuentes medievales se descargan de Google Fonts si hay conexión; sin ella se usa una fuente serif normal.

## Opción A: compilar gratis en GitHub (sin instalar nada)
1. Crea un repositorio en github.com y sube todo el contenido de esta carpeta.
2. Entra en la pestaña **Actions**. Se ejecuta solo "Compilar APK y EXE" (si no, pulsa **Run workflow**).
3. Cuando termine (unos 5-10 minutos), abre la ejecución y descarga en **Artifacts**:
   - `NueveVidas-Windows-EXE`: el instalador `.exe`.
   - `NueveVidas-Android-APK`: el archivo `app-debug.apk`.

## Opción B: compilar en tu equipo
Necesitas Node.js 20 o superior.

**Windows (.exe)**
```
npm install
npm run build:win
```
El instalador queda en `dist/`. Para probar sin instalar: `npm start`.

**Android (.apk)** (necesitas Android Studio con el SDK y Java 17)
```
npm install
npm run prepare-web
npx cap add android
npm run build:android
```
El APK queda en `android/app/build/outputs/apk/debug/app-debug.apk`.

## Instalación
- **Android:** copia el APK al móvil y ábrelo. Si lo pide, permite "instalar apps de orígenes desconocidos". Es un APK de depuración, ideal para jugar; para Google Play haría falta firmarlo.
- **Windows:** ejecuta el instalador. SmartScreen puede avisar de "editor desconocido" porque el instalador no está firmado: elige Más información > Ejecutar de todos modos.

## Controles
Flechas/WASD mover · Espacio esperar · M maullar · F habilidad · Q/E girar cámara. En móvil, los botones en pantalla. F11 = pantalla completa en PC.
