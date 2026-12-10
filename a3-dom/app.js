const { createApp } = Vue;

const STORAGE_KEY = 'a3_dom_tarjetas_v1';

const ITEMS_POR_DEFECTO = [
  { id: 1, titulo: 'HTML5', categoria: 'Estructura', descripcion: 'Lenguaje de marcado estándar para crear páginas web.' },
  { id: 2, titulo: 'CSS3', categoria: 'Estilos', descripcion: 'Diseño visual, Flexbox, Grid y responsividad.' },
  { id: 3, titulo: 'JavaScript', categoria: 'Lógica', descripcion: 'Manipulación del DOM, eventos y programación asíncrona.' },
  { id: 4, titulo: 'Vue.js 3', categoria: 'Framework', descripcion: 'Framework progresivo para construir interfaces de usuario.' }
];

createApp({
  data() {
    return {
      items: [],
      textoBusqueda: '',
      nuevoTitulo: '',
      nuevaCategoria: '',
      nuevaDescripcion: '',
      mensajeError: ''
    };
  },
  mounted() {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (guardado) {
      try {
        this.items = JSON.parse(guardado);
        return;
      } catch (e) {
        console.warn('No se pudo leer localStorage, se cargan los datos iniciales.');
      }
    }
    this.items = ITEMS_POR_DEFECTO;
    this.guardarEnStorage();
  },
  computed: {
    tarjetasFiltradas() {
      const filtro = this.textoBusqueda.toLowerCase().trim();
      if (!filtro) {
        return this.items;
      }
      return this.items.filter(item =>
        item.titulo.toLowerCase().includes(filtro) ||
        item.categoria.toLowerCase().includes(filtro)
      );
    }
  },
  methods: {
    guardarEnStorage() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.items));
    },
    agregarTarjeta() {
      if (
        this.nuevoTitulo.trim() === '' ||
        this.nuevaCategoria.trim() === '' ||
        this.nuevaDescripcion.trim() === ''
      ) {
        this.mensajeError = 'Todos los campos son obligatorios. Por favor, complétalos.';
        return;
      }

      this.mensajeError = '';

      this.items.push({
        id: Date.now(),
        titulo: this.nuevoTitulo.trim(),
        categoria: this.nuevaCategoria.trim(),
        descripcion: this.nuevaDescripcion.trim()
      });

      this.guardarEnStorage();

      this.nuevoTitulo = '';
      this.nuevaCategoria = '';
      this.nuevaDescripcion = '';
    }
  }
}).mount('#app');