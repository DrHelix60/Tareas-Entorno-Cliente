# Tarea 7 · Funciones, flechas y clases

**Autor:** Rafael Santiago De La Torre Jiménez · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Para probar la tarea, abre `index.html` en un navegador o usa la extensión Live Server de VS Code. Abre la consola (F12) para ver los registros de cada función.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Se ve la página al cargar con mi nombre en la barra de navegación y los dos alumnos iniciales en la lista.

### b) Ejercicios 1 y 2: el precio y las películas

<img src="capturas/b-ej1-ej2.png" alt="El desglose del precio y una lista de películas" width="600">

A la izquierda se ve el desglose del precio calculado con base, IVA y descuento. A la derecha, la lista con las películas filtradas y ordenadas usando funciones flecha.

### c) Ejercicios 3 y 4: tu callback y los contadores

![El resultado de transformar y los dos contadores](capturas/c-ej3-ej4.png)

Se muestra el array transformado con el callback sin tocar el original, y a la derecha los dos contadores funcionando por separado gracias al closure.

### d) Ejercicio 5: los alumnos

![Las tarjetas de los alumnos](capturas/d-ej5-clases.png)

Las tarjetas de los alumnos generadas con las clases `Alumno` y `AlumnoFCT`, mostrando sus notas y su media calculada.

### e) Ejercicio 6: fechas y textos

![Los días que faltan para una fecha y unas iniciales](capturas/e-ej6-fechas-textos.png)

El cálculo de los días que faltan hasta la fecha indicada y las iniciales y usuario generados.

## Reflexión

Al pasar una función normal a función flecha la sintaxis queda mucho más limpia y corta. La palabra `return` solo hace falta si abrimos llaves `{ ... }`, pero si dejamos la expresión en una sola línea no se pone porque hace el retorno directo. En las clases no usamos funciones flecha como métodos porque se crearían dentro de cada objeto individual en vez de compartirse en el `prototype` de la clase, lo que gastaría más memoria y daría problemas con la herencia y `super`.

## Fuentes

- [MDN Web Docs - Funciones flecha](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [MDN Web Docs - Closures](https://developer.mozilla.org/es/docs/Web/JavaScript/Closures)
- [MDN Web Docs - Clases](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Classes)

## Uso de IA

He usado Qwen3.7-Plus como guía y como base para las explicaciones.
