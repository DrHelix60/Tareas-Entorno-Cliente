# Tarea 9 · Laboratorio de eventos

**Autor:** Rafael Santiago De La Torre Jiménez · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene el laboratorio de eventos del tema 9 (`index.html` y `js/app.js`). Para probarla correctamente, abre la carpeta en VS Code, pulsa **Go Live** (Live Server) y mantén abierta la consola (F12) para ver los registros; con `file://` el navegador no guarda las cookies del ejercicio 6.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Se muestra la página recién cargada con mi nombre en la navbar, las seis cards maquetadas con Bootstrap y el ejercicio 6 sin preferencias guardadas (`(vacío)`).

### b) Ejercicios 1 y 2: formas de enganchar un evento y teclado

<img src="capturas/b-ej1-ej2.png" alt="El registro de los cuatro botones y las teclas pulsadas" width="600">

Con `.onclick` solo sale la segunda línea porque asignar la propiedad sobrescribe el manejador anterior, mientras que `addEventListener` acumula los dos. Al pulsar una tecla con Mayús se ve la diferencia entre `e.key` (el carácter generado, en mayúscula) y `e.code` (la tecla física), y en la casilla de cifras `e.preventDefault()` cancela la escritura de cualquier carácter que no sea un dígito sin bloquear teclas especiales ni atajos con `Ctrl`.

### c) Ejercicios 3 y 4: captura, burbujeo y delegación

<img src="capturas/c-ej3-ej4.png" alt="El orden de los manejadores al pulsar en interior y la lista de ideas" width="600">

Al pulsar en `interior` con ambos interruptores activos, el evento baja primero en captura (`exterior` -> `medio` -> `interior`) y sube después en burbujeo (`interior` -> `medio`), deteniéndose ahí por `e.stopPropagation()`. En cada línea, `e.target` es siempre `interior` (donde se hizo clic) y `e.currentTarget` cambia según la caja que escucha; en el ejercicio 4, las ideas nuevas funcionan igual sin añadirles manejadores porque el `click` burbujea hasta el único listener de `#ideas`.

### d) Ejercicio 5: expresiones regulares

<img src="capturas/d-ej5-regex.png" alt="Los cinco campos comprobados y el texto con los teléfonos ocultos" width="600">

Se ven campos válidos (`dni`, `cp`, `telefono`, `correo`) e inválidos (`matricula` con vocales o formato erróneo). Los anclajes `^` y `$` obligan a que coincida todo el texto de principio a fin, y al quitar la bandera `g` en `replace()` y `match()` solo se detecta y oculta el primer teléfono del texto en lugar de todos.

### e) Ejercicio 6: preferencias en cookies

<img src="capturas/e-ej6-cookies.png" alt="La página en tema oscuro con el saludo leído de las cookies" width="600">

Tras guardar el nombre y el tema oscuro y recargar la página, la interfaz mantiene el tema y muestra `document.cookie` con `nombre` (codificado con `encodeURIComponent`) y `tema`. Cada cookie lleva `max-age` (duración de 30 días en segundos), `path=/` (válida en todo el sitio) y `SameSite=Lax`, y para borrarlas se vuelven a escribir vacías con `max-age=0` y el mismo `path`.

## Reflexión

El burbujeo hace posible la delegación de eventos: como los clics e `input` suben desde el elemento pulsado hasta sus padres, basta un único `addEventListener` en el contenedor para gestionar elementos existentes y futuros, ahorrando memoria y código. Sin embargo, validar formatos con expresiones regulares en el navegador solo mejora la experiencia de usuario y nunca basta por sí solo, porque cualquiera puede desactivar JavaScript o enviar peticiones manipuladas al servidor, que siempre debe revalidar. En una cookie guardaría preferencias ligeras no sensibles como el idioma o el tema, y nunca guardaría contraseñas, datos personales sensibles ni tokens sin protección adecuada del servidor.

## Fuentes

- [MDN Web Docs - Introducción a los eventos](https://developer.mozilla.org/es/docs/Learn_web_development/Core/Scripting/Events)
- [MDN Web Docs - Expresiones regulares](https://developer.mozilla.org/es/docs/Web/JavaScript/Guide/Regular_expressions)
- [MDN Web Docs - Document.cookie](https://developer.mozilla.org/es/docs/Web/API/Document/cookie)

## Uso de IA

He usado Qwen3.7-Plus como guía y como base para las explicaciones.
