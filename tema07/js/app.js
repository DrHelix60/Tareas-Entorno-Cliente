/*
  Tarea 7 · DWEC · Rafael Santiago De La Torre Jiménez
  Funciones, flechas y clases.

  Cómo usar esta plantilla:
  · Hay una función por botón. Escribe tu código donde pone TODO y, cuando termines, borra el TODO.
  · La regla de este tema:
      - declaración, function nombre() { ... }, para las funciones con nombre, como las de los botones;
      - FLECHA para todos los callbacks: forEach, map, filter, sort, reduce, find, some...;
      - nunca una flecha como método: en las clases, la forma corta media() { ... }.
  · Los resultados se pintan en la página como en los temas 5 y 6: createElement, textContent, classList y append.
  · Cada función deja también su rastro en la consola con console.log().
  · let y const, nunca var. Compara siempre con ===. Comillas rectas.
*/

console.log("app.js cargado");


// ============================================================
// Ayuda: pinta una lista de textos en un <ul class="list-group">
// (ya está hecha, y su forEach ya lleva una flecha: es el modelo)
// ============================================================

function pintarLista(selector, textos) {
  const lista = document.querySelector(selector);
  lista.textContent = "";

  textos.forEach((texto) => {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = texto;
    lista.append(li);
  });
}


// ============================================================
// Ejercicio 1 · Precio final
// ============================================================

function calcularPrecio(base, iva = 21, descuento = 0) {
  const baseConDescuento = base - (base * (descuento / 100));
  const total = baseConDescuento + (baseConDescuento * (iva / 100));
  return total;
}

// Ya está hecha: 74.8 → "74.80 €"
function formatearEuros(cantidad) {
  return cantidad.toFixed(2) + " €";
}

function mostrarPrecio() {
  const baseInput = document.querySelector("#base").value.trim();
  const iva = Number(document.querySelector("#iva").value);
  const descuentoInput = document.querySelector("#descuento").value.trim();
  const errorEl = document.querySelector("#error1");

  const base = Number(baseInput);

  if (baseInput === "" || Number.isNaN(base) || base < 0) {
    errorEl.classList.remove("d-none");
    return;
  }

  let final;
  let textoDescuento = "Descuento: 0 %";

  if (descuentoInput === "") {
    final = calcularPrecio(base, iva);
  } else {
    const descuento = Number(descuentoInput);
    if (Number.isNaN(descuento) || descuento < 0 || descuento > 100) {
      errorEl.classList.remove("d-none");
      return;
    }
    final = calcularPrecio(base, iva, descuento);
    textoDescuento = `Descuento: ${descuento} %`;
  }

  errorEl.classList.add("d-none");

  const desglose = [
    `Precio sin IVA: ${formatearEuros(base)}`,
    textoDescuento,
    `IVA: ${iva} %`,
    `Precio final: ${formatearEuros(final)}`
  ];

  pintarLista("#salida1", desglose);
  console.log("Ejercicio 1: precio final →", final);
}


// ============================================================
// Ejercicio 2 · Películas: de function a flecha
// ============================================================

const peliculas = [
  { titulo: "El laberinto del fauno", anio: 2006, duracion: 118 },
  { titulo: "Coco", anio: 2017, duracion: 105 },
  { titulo: "Interstellar", anio: 2014, duracion: 169 },
  { titulo: "Regreso al futuro", anio: 1985, duracion: 116 },
  { titulo: "Parásitos", anio: 2019, duracion: 132 },
  { titulo: "Toy Story", anio: 1995, duracion: 81 }
];

// Ya está hecha: una película como texto, «Coco (2017) · 105 min»
function comoTexto(pelicula) {
  return `${pelicula.titulo} (${pelicula.anio}) · ${pelicula.duracion} min`;
}

function verTitulos() {
  const titulos = peliculas.map((pelicula) => pelicula.titulo);
  pintarLista("#salida2", titulos);
  document.querySelector("#mensaje2").textContent = `${titulos.length} títulos.`;
  console.log("Ejercicio 2: map →", titulos);
}

function verLargas() {
  const largas = peliculas.filter((pelicula) => pelicula.duracion > 120);
  pintarLista("#salida2", largas.map(comoTexto));   // comoTexto ya es una función: se pasa sin paréntesis
  document.querySelector("#mensaje2").textContent = `${largas.length} películas duran más de 2 horas.`;
  console.log("Ejercicio 2: filter →", largas);
}

function ordenarPorAnio() {
  const ordenadas = [...peliculas].sort((a, b) => a.anio - b.anio);
  pintarLista("#salida2", ordenadas.map(comoTexto));
  document.querySelector("#mensaje2").textContent = "De la más antigua a la más reciente.";
  console.log("Ejercicio 2: sort →", ordenadas);
}

function verDuracionTotal() {
  const minutos = peliculas.reduce((total, pelicula) => total + pelicula.duracion, 0);
  pintarLista("#salida2", [`${minutos} minutos de películas`]);
  document.querySelector("#mensaje2").textContent = "La suma de las seis duraciones.";
  console.log("Ejercicio 2: reduce →", minutos);
}

function buscarAntigua() {
  const antigua = peliculas.find((pelicula) => pelicula.anio < 1990);
  const mensajeEl = document.querySelector("#mensaje2");
  if (antigua === undefined) {
    mensajeEl.textContent = "No se ha encontrado ninguna película anterior a 1990.";
    pintarLista("#salida2", []);
  } else {
    pintarLista("#salida2", [comoTexto(antigua)]);
    mensajeEl.textContent = "Primera película anterior a 1990 encontrada.";
  }
  console.log("Ejercicio 2: find →", antigua);
}


// ============================================================
// Ejercicio 3 · Tu propio callback
// ============================================================

const numeros = [3, -1, 4, -1, 5, 9];
document.querySelector("#numeros3").textContent = `const numeros = [${numeros.join(", ")}];`;

function transformar(lista, operacion) {
  const resultado = [];
  for (const elemento of lista) {
    resultado.push(operacion(elemento));
  }
  return resultado;
}

// Ya está hecha: escribe en #salida3 tu resultado, el de map y numeros
function mostrar3(nombre, resultado, conMap) {
  const salida = document.querySelector("#salida3");
  salida.textContent = "";
  const lineas = [
    `${nombre} → [${resultado.join(", ")}]`,
    `con map → [${conMap.join(", ")}]`,
    `numeros → [${numeros.join(", ")}] (no cambia)`
  ];
  lineas.forEach((linea) => {
    const p = document.createElement("p");
    p.classList.add("mb-1");
    p.textContent = linea;
    salida.append(p);
  });
}

// El modelo: funcionará cuando hayas escrito transformar()
function verDobles() {
  const resultado = transformar(numeros, (n) => n * 2);
  mostrar3("dobles", resultado, numeros.map((n) => n * 2));
  console.log("Ejercicio 3: dobles →", resultado);
}

function verCuadrados() {
  const resultado = transformar(numeros, (n) => n ** 2);
  mostrar3("cuadrados", resultado, numeros.map((n) => n ** 2));
  console.log("Ejercicio 3: cuadrados →", resultado);
}

function verAbsolutos() {
  const resultado = transformar(numeros, Math.abs);
  mostrar3("absolutos", resultado, numeros.map(Math.abs));
  console.log("Ejercicio 3: absolutos →", resultado);
}


// ============================================================
// Ejercicio 4 · Dos contadores con closure
// ============================================================

function crearContador(paso = 1) {
  let cuenta = 0;
  return () => {
    cuenta += paso;
    return cuenta;
  };
}

const contarDeUno = crearContador();
const contarDeCinco = crearContador(5);

// El modelo
function sumarUno() {
  const valor = contarDeUno();
  document.querySelector("#cuenta1").textContent = valor;
  console.log("Ejercicio 4: de 1 en 1 →", valor);
}

function sumarCinco() {
  const valor = contarDeCinco();
  document.querySelector("#cuenta5").textContent = valor;
  console.log("Ejercicio 4: de 5 en 5 →", valor);
}


// ============================================================
// Ejercicio 5 · Clases
// ============================================================

class Alumno {
  constructor(nombre, curso) {
    this.nombre = nombre;
    this.curso = curso;
    this.notas = [];
  }

  anadirNota(nota) {
    if (typeof nota !== "number" || Number.isNaN(nota) || nota < 0 || nota > 10) {
      return false;
    }
    this.notas.push(nota);
    return true;
  }

  media() {
    if (this.notas.length === 0) {
      return 0;
    }
    const suma = this.notas.reduce((total, n) => total + n, 0);
    return suma / this.notas.length;
  }

  presentarse() {
    return `${this.nombre}, de ${this.curso}`;
  }
}

class AlumnoFCT extends Alumno {
  constructor(nombre, curso, empresa) {
    super(nombre, curso);
    this.empresa = empresa;
  }

  presentarse() {
    return `${super.presentarse()}, en prácticas en ${this.empresa}`;
  }
}

const alumnos = [];

const alumno1 = new Alumno("Lucía Martín", "2.º DAW");
alumno1.anadirNota(8);
alumno1.anadirNota(8);

const alumno2 = new AlumnoFCT("Marcos Ruiz", "2.º DAW", "TecnoSur");
alumno2.anadirNota(7);
alumno2.anadirNota(7.5);

alumnos.push(alumno1, alumno2);

// Ya está hecha: pinta una tarjeta por alumno en #listaAlumnos y actualiza #totalAlumnos
function pintarAlumnos() {
  const contenedor = document.querySelector("#listaAlumnos");
  contenedor.textContent = "";

  alumnos.forEach((alumno) => {
    const columna = document.createElement("div");
    columna.classList.add("col-12", "col-md-6", "col-xl-4");

    const tarjeta = document.createElement("div");
    tarjeta.classList.add("border", "rounded", "p-2", "h-100");

    const frase = document.createElement("p");
    frase.classList.add("mb-1");
    frase.textContent = alumno.presentarse();

    const media = document.createElement("span");
    media.classList.add("badge", "me-1");
    if (alumno.notas.length === 0) {
      media.classList.add("text-bg-secondary");
      media.textContent = "Sin notas";
    } else {
      media.classList.add(alumno.media() >= 5 ? "text-bg-success" : "text-bg-danger");
      media.textContent = `Media ${alumno.media().toFixed(2)}`;
    }

    tarjeta.append(frase, media);

    if (alumno instanceof AlumnoFCT) {
      const fct = document.createElement("span");
      fct.classList.add("badge", "text-bg-info");
      fct.textContent = "FCT";
      tarjeta.append(fct);
    }

    columna.append(tarjeta);
    contenedor.append(columna);
  });

  document.querySelector("#totalAlumnos").textContent = alumnos.length;
}

function crearAlumno() {
  const nombre = document.querySelector("#nombre5").value.trim();
  const curso = document.querySelector("#curso5").value.trim();
  const empresa = document.querySelector("#empresa5").value.trim();
  const notasInput = document.querySelector("#notas5").value.trim();
  const errorEl = document.querySelector("#error5");

  if (nombre === "") {
    errorEl.classList.remove("d-none");
    return;
  }

  let notasArr = [];
  if (notasInput !== "") {
    notasArr = notasInput.split(",").map((texto) => Number(texto.trim()));
    const algunaInvalida = notasArr.some((n) => Number.isNaN(n) || n < 0 || n > 10);
    if (algunaInvalida) {
      errorEl.classList.remove("d-none");
      return;
    }
  }

  errorEl.classList.add("d-none");

  const nuevoAlumno = empresa !== ""
    ? new AlumnoFCT(nombre, curso, empresa)
    : new Alumno(nombre, curso);

  notasArr.forEach((nota) => nuevoAlumno.anadirNota(nota));

  alumnos.push(nuevoAlumno);

  document.querySelector("#nombre5").value = "";
  document.querySelector("#empresa5").value = "";
  document.querySelector("#notas5").value = "";

  pintarAlumnos();
  console.log("Ejercicio 5: alumno creado →", nuevoAlumno);
}

pintarAlumnos();


// ============================================================
// Ejercicio 6 · Fechas y textos
// ============================================================

function diasHasta(fecha) {
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  const fechaDestino = new Date(fecha);
  fechaDestino.setHours(0, 0, 0, 0);

  const msPorDia = 1000 * 60 * 60 * 24;
  const diferenciaMs = fechaDestino.getTime() - hoy.getTime();
  return Math.round(diferenciaMs / msPorDia);
}

function mostrarDias() {
  const valor = document.querySelector("#fecha6").value;        // "2026-12-25", o "" si está vacía
  const salida = document.querySelector("#salida6a");

  if (valor === "") {
    salida.textContent = "Elige una fecha.";
    return;
  }

  // Ya está hecho: de "2026-12-25" a un Date. Fíjate en el mes - 1: el mes va de 0 a 11
  const [anio, mes, dia] = valor.split("-").map(Number);
  const fecha = new Date(anio, mes - 1, dia);

  const dias = diasHasta(fecha);
  const opciones = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
  const fechaTexto = fecha.toLocaleDateString("es-ES", opciones);

  let mensaje = "";
  if (dias > 0) {
    mensaje = `Faltan ${dias} días: será ${fechaTexto}.`;
  } else if (dias === 0) {
    mensaje = `Es hoy: ${fechaTexto}.`;
  } else {
    mensaje = `Fue hace ${Math.abs(dias)} días: fue ${fechaTexto}.`;
  }

  salida.textContent = mensaje;
  console.log("Ejercicio 6: fecha →", mensaje);
}

function iniciales(nombreCompleto) {
  return nombreCompleto
    .trim()
    .split(" ")
    .filter((palabra) => palabra.length > 0)
    .map((palabra) => palabra[0].toUpperCase())
    .join("");
}

function crearUsuario(nombreCompleto) {
  const ini = iniciales(nombreCompleto).toLowerCase();
  const numero = Math.floor(Math.random() * 1000).toString().padStart(3, "0");
  return `${ini}${numero}`;
}

function mostrarIniciales() {
  const nombre = document.querySelector("#nombre6").value;
  const salida = document.querySelector("#salida6b");

  if (nombre.trim() === "") {
    salida.textContent = "Escribe un nombre completo.";
    return;
  }

  const ini = iniciales(nombre);
  const user = crearUsuario(nombre);
  salida.textContent = `Iniciales: ${ini} · usuario: ${user}`;
  console.log("Ejercicio 6: iniciales y usuario →", ini, user);
}
