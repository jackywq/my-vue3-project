<template>
  <div class="computed">
    <h1>Computed Get/Set Example</h1>

    <div class="card">
      <h2>User Profile</h2>

      <div class="form-group">
        <label>First Name:</label>
        <input v-model="firstName" placeholder="First Name" />
      </div>

      <div class="form-group">
        <label>Last Name:</label>
        <input v-model="lastName" placeholder="Last Name" />
      </div>

      <div class="divider"></div>

      <div class="form-group highlight">
        <label>Full Name (Computed):</label>
        <input v-model="fullName" placeholder="Full Name" />
        <p class="hint">Try editing the full name directly!</p>
      </div>

      <div class="debug-info">
        <p><strong>Raw Data:</strong></p>
        <pre>{ firstName: "{{ firstName }}", lastName: "{{ lastName }}" }</pre>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'

const firstName = ref('John')
const lastName = ref('Doe')

const fullName = computed({
  get() {
    return `${firstName.value} ${lastName.value}`
  },
  set(newValue: string) {
    const names = newValue.split(' ')
    firstName.value = names[0] ?? ''
    lastName.value = names.length > 1 ? names.slice(1).join(' ') : ''
  },
})
</script>

<style scoped>
.computed {
  padding: 2rem;
  max-width: 600px;
  margin: 0 auto;
}

.card {
  background: #fff;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #eee;
}

.form-group {
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: bold;
}

input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 1rem;
}

.divider {
  height: 1px;
  background: #eee;
  margin: 1.5rem 0;
}

.highlight {
  background: #f0f9ff;
  padding: 1rem;
  border-radius: 6px;
  border: 1px dashed #007bff;
}

.hint {
  font-size: 0.85rem;
  color: #666;
  margin-top: 0.5rem;
}

.debug-info {
  margin-top: 2rem;
  padding: 1rem;
  background: #f8f9fa;
  border-radius: 4px;
}
</style>