# Tarea 10 · Cafetería con patrones

**Autor:** Rafael Santiago De La Torre Jiménez · Desarrollo Web en Entorno Cliente (DWEC) · 2.º DAW · Curso 2026-27

Esta carpeta contiene la aplicación de la cafetería organizada con módulos ES y patrones de diseño (Factoría, Decorador, Singleton y Observador) en arquitectura MVC. Para probarla, abre la carpeta en VS Code, pulsa **Go Live** (Live Server) y abre la consola del navegador (F12); con `file://` los módulos ES no cargan.

## Capturas

### a) Ejercicio 1: los módulos

<img src="capturas/a-modulos.png" alt="La cafetería con mi nombre y la consola con el error de crearBebida" width="600">

Se muestra la página con mi nombre y la consola después de ejecutar `crearBebida("cafe")`. Sale un `ReferenceError: crearBebida is not defined` porque al cargar `app.js` con `type="module"` todo lo importado y declarado en los módulos tiene ámbito de módulo y no se expone en el ámbito global (`window`), por lo que la consola no puede acceder directamente a `crearBebida`.

### b) Ejercicio 2: mi bebida y mi extra

<img src="capturas/b-especial.png" alt="La carta con mi bebida especial y mi extra, y un pedido con ellas" width="600">

Se ve la carta con la bebida `Especial Rafael` y el extra `Canela`, junto con un pedido que incluye ambos. Mi bebida cuesta `1,60 €` porque parte de `1,00 €` más `0,10 €` por cada una de las 6 letras de mi primer nombre (`Rafael`), y al añadir el extra de canela (`+0,30 €`) mediante el decorador `conCanela()` pasa a costar `1,90 €`.

### c) Ejercicio 3: el pedido avisa

<img src="capturas/c-firma.png" alt="El pedido después de quitar una bebida, con mi firma y el registro" width="600">

Tras quitar una bebida pulsando su botón `×`, el modelo llama a `notificar()` y se enteran automáticamente los cuatro observadores suscritos: `pintarPedido()` actualiza la lista de líneas y el total, `pintarContador()` actualiza la insignia de bebidas, `anotar()` añade una nueva línea arriba del registro de avisos y `firmar()` actualiza el pie del pedido con `Te atiende Rafael · ...`.

## Uso de IA

He usado Qwen3.7-Plus como guía y como base para las explicaciones.
