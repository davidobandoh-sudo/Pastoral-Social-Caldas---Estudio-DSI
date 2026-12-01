# Cómo editar y publicar la app desde tu computador

Esta carpeta es la app completa. Lo que está en la carpeta **fuente** es lo que se edita. Con **CONSTRUIR.bat** se arma la app, y con GitHub Desktop (o **PUBLICAR.bat**) se publica. Uno o dos minutos después, la app se actualiza sola en todos los celulares que la instalaron desde el enlace web.

## 1. Preparar el computador (una sola vez)

1. **Instala Python** desde python.org (botón «Download Python»). Al instalar, marca la casilla **«Add python.exe to PATH»**.
2. **Instala GitHub Desktop** desde desktop.github.com e inicia sesión con tu cuenta de GitHub (davidobandoh-sudo).
3. En GitHub Desktop elige **File → Clone repository**. Busca `Pastoral-Social-Caldas---Estudio-DSI` y clónalo, por ejemplo en Documentos.
4. Para editar cómodamente, instala **Visual Studio Code** (code.visualstudio.com). Te colorea el texto y te avisa si se te olvida una comilla o una coma.

## 2. Qué archivo cambiar para cada cosa

Todos están dentro de la carpeta `fuente`:

| Quiero cambiar…                                       | Archivo   | Busca           |
|-------------------------------------------------------|-----------|-----------------|
| Frases de santos y papas                              | `d7.js`   | `FR.push(`      |
| Gestos del día                                        | `d19.js`  | `GESTOS`        |
| Oraciones para cada situación                         | `d15.js`  | `ORSIT`         |
| Esquemas de oración para reuniones                    | `d15.js`  | `ESQ`           |
| Novena y Vía Lucis                                    | `d15.js`  | `NOVENA`, `VIALUCIS` |
| Oraciones de siempre y Coronilla                      | `d14.js`  | `ORAC`, `CORONILLA` |
| Santoral (nombre, fecha, vida, frase)                 | `d10.js`  | `SANTOS`        |
| Palabra del día, reflexiones y Lectio                 | `d10.js`  | `PALABRA`, `REFLEX`, `LECTIO` |
| Adviento                                              | `d18.js`  | `ADVIENTO`      |
| Ruta, momentos y fichas del COPPAS                    | `d11.js`  | `COPPASOS`, `COPMOM`, `COPFICHAS` |
| Dudas frecuentes, glosario, documentos                | `d3.js`   | `DUDAS`, `GLOS`, `DOCS` |
| Historia de la Diócesis y sesiones                    | `d8.js`   | `DIO`, `SES`    |
| Diseño: colores, letras, espacios                     | `style.css` |               |
| Pantallas y funcionamiento                            | `app.js`  |                 |

**Imágenes:**
- Los retratos de santos van en la carpeta `img` con el nombre `st-NN.webp` (cuadrados, 600×600). En `app.js` se agrega su línea dentro de `SANTOIMG`, por ejemplo `'San Andrés':'38'`.
- Los paisajes son `img/pa-noche.webp`, `pa-alba`, `pa-manana`, `pa-dia`, `pa-tarde` y `pa-ocaso`. Si cambias uno, conserva el mismo encuadre de las otras horas.

**El buzón de avisos** se edita en `mensajes.json`, que está fuera de la carpeta fuente. Para el buzón no hace falta construir: basta con guardar y publicar.

## 3. Cuidados al editar

- Cada texto va entre comillas, y los elementos se separan con comas. Si un texto lleva comillas dobles por dentro, usa «comillas latinas».
- Edita poco a poco y revisa en el navegador antes de publicar.
- Si algo se dañó (la página queda en blanco), en GitHub Desktop haz clic derecho sobre el archivo y elige **Discard changes**. Vuelve a como estaba antes.

## 4. Publicar

1. Doble clic en **CONSTRUIR.bat**. Te pide una frase con lo que cambiaste: es la nota que la gente verá en «Novedades». Luego arma la app, sube el número de versión y la abre en tu navegador para que la revises.
2. Si todo se ve bien, abre **GitHub Desktop**, escribe un resumen abajo a la izquierda, pulsa **Commit to main** y después **Push origin**.
   - También puedes hacer doble clic en **PUBLICAR.bat**, que hace lo mismo.
3. En uno o dos minutos está en línea: https://davidobandoh-sudo.github.io/Pastoral-Social-Caldas---Estudio-DSI/

## 5. Sobre el APK de Android

El APK lleva dentro una copia de la app. Quienes lo instalaron reciben el aviso de que hay versión nueva, pero para actualizar su contenido hay que generar y firmar un APK nuevo con Android Studio y la llave privada.

Lo más sencillo es invitar a todos a instalarla desde el enlace web («Agregar a pantalla de inicio»): así se actualiza sola.
