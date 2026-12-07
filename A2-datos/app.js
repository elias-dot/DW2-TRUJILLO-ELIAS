// 1. Array de 8 objetos con 5 propiedades cada uno (id, nombre, categoria, precioBs, stock)
const catalogoProductos = [
  { id: 1, nombre: "Teclado Mecánico RGB", categoria: "Periféricos", precioBs: 320, stock: 12 },
  { id: 2, nombre: "Mouse Gamer Inalámbrico", categoria: "Periféricos", precioBs: 240, stock: 8 },
  { id: 3, nombre: "SSD NVMe 500GB", categoria: "Almacenamiento", precioBs: 380, stock: 0 },
  { id: 4, nombre: "Memoria RAM DDR4 16GB", categoria: "Componentes", precioBs: 310, stock: 15 },
  { id: 5, nombre: "Monitor IPS 24 Pulgadas", categoria: "Monitores", precioBs: 1150, stock: 5 },
  { id: 6, nombre: "Audífonos USB con Micrófono", categoria: "Audio", precioBs: 195, stock: 0 },
  { id: 7, nombre: "Cámara Web Full HD 1080p", categoria: "Periféricos", precioBs: 260, stock: 9 },
  { id: 8, nombre: "Router Wi-Fi Doble Banda", categoria: "Redes", precioBs: 290, stock: 6 }
];

// 2. Guardar el array en localStorage usando JSON.stringify()
const CLAVE_STORAGE = "a2_catalogo_productos";
localStorage.setItem(CLAVE_STORAGE, JSON.stringify(catalogoProductos));

// 3. Volver a leerlo desde localStorage usando JSON.parse()
const datosGuardados = JSON.parse(localStorage.getItem(CLAVE_STORAGE)) || [];

// 4. FILTER: Obtener subconjunto de productos con stock mayor a 0
const productosDisponibles = datosGuardados.filter((producto) => producto.stock > 0);

// 5. MAP: Transformar los datos para agregar el valor total por ítem y un texto formateado
const productosTransformados = productosDisponibles.map((producto) => ({
  id: producto.id,
  etiqueta: `${producto.nombre} (${producto.categoria})`,
  precioUnitario: producto.precioBs,
  stock: producto.stock,
  subtotalBs: producto.precioBs * producto.stock
}));

// 6. REDUCE: Calcular el valor total del inventario disponible y el promedio de precios
const valorTotalInventario = productosTransformados.reduce(
  (acumulador, item) => acumulador + item.subtotalBs,
  0
);

const promedioPreciosDisponibles =
  productosDisponibles.reduce((acum, item) => acum + item.precioBs, 0) /
  productosDisponibles.length;

// Mostrar resultados en consola
console.log("Datos leídos con JSON.parse:", datosGuardados);
console.log("Productos disponibles (filter):", productosDisponibles);
console.log("Productos transformados (map):", productosTransformados);
console.log("Valor total inventario (reduce):", valorTotalInventario, "Bs");
console.log("Promedio de precios (reduce):", promedioPreciosDisponibles.toFixed(2), "Bs");

// Renderizar resultados en el HTML para la captura de pantalla
document.getElementById("resumen-totales").innerHTML = `
  <p>Total de productos registrados: <span class="badge">${datosGuardados.length}</span></p>
  <p>Productos con stock disponible: <span class="badge">${productosDisponibles.length}</span></p>
  <p>Valor total del inventario disponible: <span class="badge">${valorTotalInventario} Bs</span></p>
  <p>Precio promedio de productos disponibles: <span class="badge">${promedioPreciosDisponibles.toFixed(2)} Bs</span></p>
`;

const listaUI = document.getElementById("lista-disponibles");
productosTransformados.forEach((item) => {
  const li = document.createElement("li");
  li.textContent = `${item.etiqueta} — Precio: ${item.precioUnitario} Bs | Stock: ${item.stock} | Subtotal: ${item.subtotalBs} Bs`;
  listaUI.appendChild(li);
});

document.getElementById("salida-json").textContent = JSON.stringify(datosGuardados, null, 2);