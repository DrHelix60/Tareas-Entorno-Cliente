# Tarea 8 · Formulario de inscripción

**Autor:** Rafael Santiago De La Torre Jiménez · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene el formulario de inscripción a las Jornadas de Desarrollo Web 2026 (`index.html`) y la página de recepción por GET (`recibido.html`). Para probarla, abre `index.html` con Live Server en VS Code y deja abierta la consola (F12) para seguir los mensajes de validación y eventos.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="El formulario vacío con mi nombre en la navbar" width="600">

Se muestra la página recién cargada con mi nombre en la barra de navegación, el formulario maquetado con Bootstrap en sus dos `fieldset` («Tus datos» y «Tu inscripción») y la tarjeta de resumen a la derecha.

### b) Ejercicio 2: el mensaje del navegador

<img src="capturas/b-ej2-navegador.png" alt="El mensaje del navegador sobre un campo" width="600">

Antes de activar `novalidate`, el navegador muestra su aviso nativo al dejar un campo obligatorio vacío o escribir un valor que no cumple el `pattern`. Al abrir F12 y borrar el atributo `required` de un campo obligatorio, el formulario se deja enviar vacío, lo que demuestra que el usuario puede alterar el HTML en su navegador y que el servidor siempre debe volver a validar los datos.

### c) Ejercicio 3: lo que llega por GET

<img src="capturas/c-ej3-recibido.png" alt="recibido.html con los datos en la URL y en una tabla" width="600">

En la barra de direcciones viajan todos los campos con `name` en pares `clave=valor` separados por `&` tras el `?`, que `recibido.html` lee y pinta con `URLSearchParams` y `textContent`. El campo «Repite el correo» (`email2`) no llega porque no tiene `name`. Nunca enviaría una contraseña por GET porque queda expuesta en la URL, el historial del navegador y los registros del servidor.

### d) Ejercicio 4: los errores, junto a cada campo

![Los errores debajo de cada campo](capturas/d-ej4-errores.png)

Con `novalidate` y JavaScript se muestran varios errores a la vez debajo de su campo: `valueMissing` saca el mensaje de `OBLIGATORIOS`, `typeMismatch` avisa de correo inválido, `tooShort` usa `minLength` y `patternMismatch` o los límites de fecha muestran el `title` del campo.

### e) Ejercicios 5 y 6: eventos y resumen

<img src="capturas/e-ej5-ej6.png" alt="El contador, el nivel, los correos que no coinciden y el resumen" width="600">

Se ven el contador de caracteres de la `textarea` y el valor del `range` actualizándose en directo con `input`, el error personalizado de `setCustomValidity` cuando los dos correos no coinciden y el resumen generado con `new FormData(form)`.

## Reflexión

Validar con JavaScript en lugar de depender solo del navegador permite controlar el diseño de los avisos con Bootstrap, mostrar todos los errores a la vez junto a cada campo, redactar mensajes claros en español y añadir comprobaciones propias como verificar que los dos correos coinciden con `setCustomValidity`. Sin embargo, ni la validación HTML5 ni la de JavaScript sustituyen a la del servidor, porque ambas se ejecutan en el cliente y cualquiera puede desactivarlas desde F12 o mandar una petición manipulada directamente. Por último, al usar una función flecha en el manejador del `submit`, `this` no apunta al formulario sino al contexto exterior (`window`), por lo que debemos usar `e.target` (o la constante `form`) para acceder al formulario y enviarlo con `e.target.submit()`.

## Fuentes

- [MDN Web Docs - Validación de formularios del lado del cliente](https://developer.mozilla.org/es/docs/Learn_web_development/Extensions/Forms/Form_validation)
- [MDN Web Docs - URLSearchParams](https://developer.mozilla.org/es/docs/Web/API/URLSearchParams)
- [MDN Web Docs - FormData](https://developer.mozilla.org/es/docs/Web/API/FormData)
- [Bootstrap 5 - Forms & Validation](https://getbootstrap.com/docs/5.3/forms/validation/)

## Uso de IA

He usado Qwen3.7-Plus como guía y como base para las explicaciones.
