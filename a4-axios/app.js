const { createApp } = Vue;

createApp({
  data() {
    return {
      usuarios: [],
      cargando: true,
      error: ''
    };
  },
  mounted() {
    this.obtenerUsuarios();
  },
  methods: {
    async obtenerUsuarios() {
      this.cargando = true;
      this.error = '';

      try {
        // 1. Consumo de la API con Axios y async/await
        const respuesta = await axios.get('https://jsonplaceholder.typicode.com/users');
        this.usuarios = respuesta.data;
      } catch (err) {
        // 4. Manejo de errores con try/catch
        this.error = 'Ocurrió un error al obtener los usuarios. Verifica tu conexión o intenta más tarde.';
        console.error('Error en la petición Axios:', err);
      } finally {
        // Oculta el texto "Cargando..." al finalizar (con éxito o con error)
        this.cargando = false;
      }
    }
  }
}).mount('#app');