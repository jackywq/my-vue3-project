<template>
  <main class="home-container">
    <h1 class="page-title">Dashboard</h1>

    <div class="grid-container">
      <!-- Section 1: Counter -->
      <div class="card">
        <div class="card-header">
          <h2>Counter</h2>
        </div>
        <div class="card-body">
          <div class="stat-display">{{ count }}</div>
          <button class="btn primary" @click="addCount">Increment</button>
        </div>
      </div>

      <!-- Section 2: Object State -->
      <div class="card">
        <div class="card-header">
          <h2>Framework Info</h2>
        </div>
        <div class="card-body">
          <div class="info-item">
            <span class="label">Name:</span>
            <span class="value">{{ obj.name }}</span>
          </div>
          <div class="info-item">
            <span class="label">Version:</span>
            <span class="value">{{ obj.version }}</span>
          </div>
          <button class="btn secondary" @click="changeName">Switch Framework</button>
        </div>
      </div>

      <!-- Section 3: Template Ref -->
      <div class="card">
        <div class="card-header">
          <h2>DOM Interaction</h2>
        </div>
        <div class="card-body">
          <p class="description">Test template refs by focusing the input below.</p>
          <div class="input-group">
            <input ref="inputRef" class="input-field" placeholder="Waiting for focus..." />
            <button class="btn outline" @click="focusInput">Focus Me</button>
          </div>
        </div>
      </div>
    </div>
  </main>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const count = ref(0)
const obj = ref({
  name: 'vue3',
  version: '3.0.0',
})

const addCount = () => {
  count.value++
}

const changeName = () => {
  if (obj.value.name === 'vue3') {
    obj.value.name = 'react18'
    obj.value.version = '18.0.0'
  } else {
    obj.value.name = 'vue3'
    obj.value.version = '3.0.0'
  }
}

const inputRef = ref<HTMLInputElement | null>(null)

const focusInput = () => {
  inputRef.value?.focus()
}
</script>

<style scoped>
.home-container {
  padding: 0;
  width: 100%;
}

.page-title {
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: #2c3e50;
  font-weight: 600;
}

.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  overflow: hidden;
  border: 1px solid #eee;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0, 0, 0, 0.1);
}

.card-header {
  background: #f8f9fa;
  padding: 1.5rem;
  border-bottom: 1px solid #eee;
}

.card-header h2 {
  margin: 0;
  font-size: 1.25rem;
  color: #333;
}

.card-body {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* Stat Styles */
.stat-display {
  font-size: 4rem;
  font-weight: 700;
  color: #42b883;
  text-align: center;
  margin: 1rem 0;
}

/* Info Styles */
.info-item {
  display: flex;
  justify-content: space-between;
  padding: 0.5rem 0;
  border-bottom: 1px dashed #eee;
}

.label {
  color: #666;
}

.value {
  font-weight: 600;
  color: #2c3e50;
}

/* Input Styles */
.description {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
}

.input-group {
  display: flex;
  gap: 0.5rem;
}

.input-field {
  flex: 1;
  padding: 0.75rem;
  border: 2px solid #eee;
  border-radius: 8px;
  outline: none;
  transition: border-color 0.2s;
}

.input-field:focus {
  border-color: #42b883;
}

/* Button Styles */
.btn {
  padding: 0.75rem 1.5rem;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  border: none;
  transition: all 0.2s;
  font-size: 1rem;
}

.btn.primary {
  background: #42b883;
  color: white;
}

.btn.primary:hover {
  background: #3aa876;
}

.btn.secondary {
  background: #35495e;
  color: white;
}

.btn.secondary:hover {
  background: #2c3e50;
}

.btn.outline {
  background: transparent;
  border: 2px solid #42b883;
  color: #42b883;
}

.btn.outline:hover {
  background: #42b883;
  color: white;
}
</style>
