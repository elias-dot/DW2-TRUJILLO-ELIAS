// 1. Uso de const y let
const materia = "Desarrollo Web II";
let notaObjetivo = 100;

// 2. Al menos 2 arrow functions
const saludar = (nombre) => `Hola, ${nombre}. Bienvenido a ${materia}.`;
const calcularPromedio = (n1, n2) => (n1 + n2) / 2;

// 3. Destructuring de un objeto
const estudiante = {
  nombre: "Elias",
  apellido: "Trujillo Tapia",
  semestre: 4
};
const { nombre, apellido, semestre } = estudiante;

// 4. Template literals
const mensaje = `${saludar(nombre)} Estas en el semestre ${semestre} y tu meta es ${notaObjetivo} puntos.`;

// 5. Spread para unir dos arrays
const tecnologiasBase = ["HTML", "CSS"];
const tecnologiasModernas = ["JavaScript ES6", "Git"];
const stackCompleto = [...tecnologiasBase, ...tecnologiasModernas];

// 6. Mostrar resultados con console.log
console.log(mensaje);
console.log("Estudiante:", nombre, apellido);
console.log("Promedio de ejemplo:", calcularPromedio(90, 95));
console.log("Stack completo:", stackCompleto);