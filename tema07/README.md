# Tarea 7 · Funciones, flechas y clases

**Autor:** Rafael Santiago De La Torre Jiménez · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene la solución completa de la Tarea 7 de DWEC. La aplicación demuestra el uso de funciones con parámetros por defecto, funciones flecha en callbacks de arrays, closures para encapsulación de estado, POO con clases y herencia en ES6, y el manejo de los objetos nativos String, Math y Date. Para visualizarla y probarla, abrir el archivo `index.html` en el navegador (o mediante Live Server en VS Code) con las herramientas de desarrollo abiertas (F12) para consultar los registros de consola.

## Capturas

### a) La página recién cargada

<img src="capturas/a-pagina.png" alt="La página recién cargada con mi nombre en la navbar" width="600">

Vista inicial de la página tras cargar, mostrando mi nombre completo en la barra de navegación superior, en el encabezado y en el pie de página, junto a las tarjetas de los dos alumnos iniciales de partida.

### b) Ejercicios 1 y 2: el precio y las películas

<img src="capturas/b-ej1-ej2.png" alt="El desglose del precio y una lista de películas" width="600">

Desglose del precio calculado con `calcularPrecio()` aplicando base imponible, selección de IVA y descuento con validación de entradas. A la derecha, resultados de aplicar funciones flecha concisas en métodos de array (`map`, `filter`, `sort`, `reduce` y `find`).

### c) Ejercicios 3 y 4: tu callback y los contadores

![El resultado de transformar y los dos contadores](capturas/c-ej3-ej4.png)

Prueba de la función de orden superior `transformar()` recorriendo el array con `for...of` sin mutar el array original. A la derecha, ejecución independiente de los contadores creados con el closure `crearContador()`, manteniendo cada uno su variable `cuenta` aislada en su propio ámbito léxico.

### d) Ejercicio 5: los alumnos

![Las tarjetas de los alumnos](capturas/d-ej5-clases.png)

Tarjetas dinámicas generadas a partir de instancias de `Alumno` y `AlumnoFCT`, con notas evaluadas y nota media calculada mediante `reduce()`. El formulario evalúa la existencia de empresa para decidir qué clase instanciar.

### e) Ejercicio 6: fechas y textos

![Los días que faltan para una fecha y unas iniciales](capturas/e-ej6-fechas-textos.png)

Cálculo de días restantes hasta una fecha determinada con normalización a medianoche y redondeo con `Math.round()`, junto con la extracción de iniciales y generación aleatoria de identificador de usuario con `padStart()`.

## Reflexión

Al pasar un callback de `function` tradicional a función flecha (`arrow function`), la sintaxis se vuelve mucho más compacta y el enlace de `this` pasa a ser léxico (se toma del contexto envolvente en lugar de cómo se invoque la función). La palabra clave `return` solo es necesaria cuando el cuerpo de la flecha está delimitado por llaves `{ ... }`; si es una expresión única sin llaves, el retorno es implícito (por ejemplo: `(pelicula) => pelicula.duracion > 120`). En cuanto a las clases, los métodos no se declaran como funciones flecha porque las flechas quedarían ligadas a la instancia individual en lugar de incorporarse al `prototype` de la clase, lo que desperdiciaría memoria y rompería el funcionamiento de la herencia y de la llamada a métodos del padre con `super`.

## Fuentes

- [MDN Web Docs: Funciones flecha](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Functions/Arrow_functions)
- [MDN Web Docs: Closures](https://developer.mozilla.org/es/docs/Web/JavaScript/Closures)
- [MDN Web Docs: Clases en JavaScript](https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Classes)
- [Bootstrap 5 Documentation](https://getbootstrap.com/docs/5.3/getting-started/introduction/)

## Uso de IA

Para la realización de esta práctica he utilizado **Qwen3.7-Plus** como guía y como base para las explicaciones y la reflexión técnica.

