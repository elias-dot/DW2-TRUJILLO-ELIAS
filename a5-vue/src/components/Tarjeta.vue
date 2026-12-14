<script setup>
defineProps({
  titulo: {
    type: String,
    required: true
  },
  categoria: {
    type: String,
    required: true
  },
  descripcion: {
    type: String,
    required: true
  },
  nivel: {
    type: String,
    default: 'Básico'
  }
})
</script>

<template>
  <article class="tarjeta">
    <div class="tarjeta-header">
      <span class="badge-categoria">{{ categoria }}</span>
      <span class="badge-nivel">{{ nivel }}</span>
    </div>
    <h3>{{ titulo }}</h3>
    <p>{{ descripcion }}</p>
  </article>
</template>

<style scoped>
.tarjeta {
  background: #ffffff;
  border-radius: 10px;
  padding: 1.25rem;
  border-top: 4px solid #42b883;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.08);
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.tarjeta:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

.tarjeta-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 0.5rem;
}

.badge-categoria {
  background-color: #e6f7ef;
  color: #218257;
  font-size: 0.78rem;
  font-weight: 700;
  padding: 0.25rem 0.65rem;
  border-radius: 999px;
}

.badge-nivel {
  background-color: #eef2ff;
  color: #3730a3;
  font-size: 0.75rem;
  font-weight: 600;
  padding: 0.2rem 0.55rem;
  border-radius: 6px;
}

h3 {
  margin: 0.2rem 0 0 0;
  color: #1e293b;
  font-size: 1.15rem;
}

p {
  margin: 0;
  color: #475569;
  font-size: 0.94rem;
  line-height: 1.45;
}
</style>