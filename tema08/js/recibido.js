/*
  Tarea 8 · DWEC · Rafael Santiago De La Torre Jiménez
  recibido.html: lee lo que ha llegado por GET y lo pinta en la tabla.
  En una web real esto lo haría el servidor; aquí lo hacemos en el navegador para verlo.
*/

console.log("recibido.js cargado");

// location.search es la parte de la URL desde el ?, por ejemplo "?nombre=Luc%C3%ADa&taller=html"
console.log("Ha llegado:", location.search);

const consulta = document.querySelector("#consulta");
const tbody = document.querySelector("#datos");
const aviso = document.querySelector("#aviso");

// Mostrar la cadena de consulta completa o "(nada)" si viene vacía
consulta.textContent = location.search === "" ? "(nada)" : location.search;

// URLSearchParams separa location.search en pares nombre -> valor y decodifica tildes y espacios
const parametros = new URLSearchParams(location.search);
console.log("nombre =", parametros.get("nombre"));

let total = 0;

for (const [campo, valor] of parametros) {
  const fila = document.createElement("tr");

  const celdaCampo = document.createElement("th");
  celdaCampo.scope = "row";
  celdaCampo.textContent = campo;

  const celdaValor = document.createElement("td");
  celdaValor.textContent = valor === "" ? "(vacío)" : valor;

  fila.appendChild(celdaCampo);
  fila.appendChild(celdaValor);
  tbody.appendChild(fila);
  total++;
}

console.log("Total de parámetros recibidos:", total);

// Si no ha llegado ningún dato por GET, enseñamos un aviso
if (total === 0) {
  aviso.textContent = "No ha llegado ningún dato en la URL. Rellena el formulario y vuelve a enviarlo.";
  aviso.classList.remove("d-none");
}
