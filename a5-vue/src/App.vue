<script setup>
import { ref, computed } from 'vue'
import Tarjeta from './components/Tarjeta.vue'

const busqueda = ref('')

const tecnologias = ref([
  {
    id: 1,
    titulo: 'HTML5 Semántico',
    categoria: 'Frontend',
    nivel: 'Básico',
    descripcion: 'Estructura accesible y moderna para páginas y aplicaciones web.'
  },
  {
    id: 2,
    titulo: 'CSS3 Grid & Flexbox',
    categoria: 'Estilos',
    nivel: 'Intermedio',
    descripcion: 'Maquetación responsiva y diseño adaptable para múltiples pantallas.'
  },
  {
    id: 3,
    titulo: 'JavaScript ES6+',
    categoria: 'Lenguaje',
    nivel: 'Intermedio',
    descripcion: 'Programación asíncrona, módulos, desestructuración y manejo del DOM.'
  },
  {
    id: 4,
    titulo: 'Vue.js 3 + Vite',
    categoria: 'Framework',
    nivel: 'Intermedio',
    descripcion: 'Desarrollo rápido basado en componentes reactivos y Composition API.'
  },
  {
    id: 5,
    titulo: 'Axios & APIs REST',
    categoria: 'Integración',
    nivel: 'Intermedio',
    descripcion: 'Consumo de servicios externos mediante peticiones HTTP y async/await.'
  },
  {
    id: 6,
    titulo: 'Git & GitHub',
    categoria: 'Control de Versiones',
    nivel: 'Básico',
    descripcion: 'Gestión de repositorios, ramas y despliegue colaborativo de código.'
  }
])

const tarjetasFiltradas = computed(() => {
  const texto = busqueda.value.toLowerCase().trim()
  if (!texto) return tecnologias.value

  return tecnologias.value.filter(
    (item) =>
      item.titulo.toLowerCase().includes(texto) ||
      item.categoria.toLowerCase().includes(texto) ||
      item.nivel.toLowerCase().includes(texto)
  )
})
</script>

<template>
  <main class="contenedor">
    <header class="cabecera">
      <h1>Catálogo de Tecnologías Web (Vue 3 + Vite)</h1>
      <p>Componentes reutilizables con props, v-for y filtro en tiempo real</p>
    </header>

    <section class="buscador-box">
      <input
        v-model="busqueda"
        type="text"
        placeholder="Buscar por título, categoría o nivel..."
        class="input-buscador"
      />
    </section>

    <section v-if="tarjetasFiltradas.length > 0" class="grid-tarjetas">
      <Tarjeta
        v-for="item in tarjetasFiltradas"
        :key="item.id"
        :titulo="item.titulo"
        :categoria="item.categoria"
        :descripcion="item.descripcion"
        :nivel="item.nivel"
      />
    </section>

    <p v-else class="sin-resultados">
      No se encontraron tarjetas que coincidan con "{{ busqueda }}".
    </p>
  </main>
</template>

<style>
body {
  margin: 0;
  font-family: system-ui, -apple-system, sans-serif;
  background-color: #f1f5f9;
  color: #1e293b;
}
</style>

<style scoped>
.contenedor {
  max-width: 960px;
  margin: 2rem auto;
  padding: 0 1rem;
}

.cabecera {
  text-align: center;
  margin-bottom: 1.5rem;
}

.cabecera h1 {
  margin: 0 0 0.4rem 0;
  color: #0f172a;
}

.cabecera p {
  margin: 0;
  color: #64748b;
}

.buscador-box {
  margin-bottom: 1.5rem;
}

.input-buscador {
  width: 100%;
  padding: 0.85rem 1rem;
  font-size: 1rem;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  box-sizing: border-box;
  background: #ffffff;
}

.input-buscador:focus {
  outline: none;
  border-color: #42b883;
  box-shadow: 0 0 0 3px rgba(66, 184, 131, 0.2);
}

.grid-tarjetas {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(270px, 1fr));
  gap: 1.1rem;
}

.sin-resultados {
  text-align: center;
  color: #64748b;
  font-size: 1.05rem;
  margin-top: 2rem;
}
</style>