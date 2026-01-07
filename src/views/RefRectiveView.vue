<template>
  <div class="about">
    <h1>Ref vs Reactive Comparison</h1>

    <div class="comparison-container">
      <!-- Ref Section -->
      <div class="demo-card ref-card">
        <h2>1. Ref Complex Example</h2>
        <p class="subtitle">Handling Deeply Nested Objects</p>

        <div class="data-view">
          <p>User: {{ refData.user.profile.name }}</p>
          <p>
            Theme: <strong>{{ refData.user.profile.settings.theme }}</strong>
          </p>
          <p>Tags: {{ refData.tags.join(', ') }}</p>
        </div>

        <div class="controls">
          <button @click="updateRefDeep">Toggle Theme (Deep)</button>
          <button @click="addRefTag">Add Tag (Array)</button>
        </div>

        <div class="code-hint">
          <code>refData.value.user...</code>
        </div>
      </div>

      <!-- Reactive Section -->
      <div class="demo-card reactive-card">
        <h2>2. Reactive Complex Example</h2>
        <p class="subtitle">Handling Deeply Nested Objects</p>

        <div class="data-view">
          <p>Project: {{ reactiveData.project.meta.name }}</p>
          <p>
            Status: <strong>{{ reactiveData.project.meta.config.status }}</strong>
          </p>
          <p>Tasks: {{ reactiveData.tasks.length }} items</p>
        </div>

        <div class="controls">
          <button @click="updateReactiveDeep">Toggle Status (Deep)</button>
          <button @click="addReactiveTask">Add Task (Array)</button>
        </div>

        <div class="code-hint"><code>reactiveData.project...</code> (No .value)</div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

// ==========================================
// 1. Ref Example with Complex Data
// ==========================================
// 适用场景：基本类型，或者需要整体替换的对象
const refData = ref({
  user: {
    profile: {
      name: 'John Doe',
      settings: {
        theme: 'dark',
        notifications: true,
      },
    },
  },
  tags: ['admin', 'editor'],
})

const updateRefDeep = () => {
  // CRITICAL: Must use .value to access the object
  refData.value.user.profile.settings.theme =
    refData.value.user.profile.settings.theme === 'dark' ? 'light' : 'dark'
}

const addRefTag = () => {
  // CRITICAL: Must use .value to access array methods
  refData.value.tags.push(`tag-${refData.value.tags.length + 1}`)
}

// ==========================================
// 2. Reactive Example with Complex Data
// ==========================================
// 适用场景：层级较深的对象，表单数据集合
const reactiveData = reactive({
  project: {
    meta: {
      name: 'Project Alpha',
      config: {
        status: 'active',
        priority: 'high',
      },
    },
  },
  tasks: [{ id: 1, title: 'Init' }],
})

const updateReactiveDeep = () => {
  // CRITICAL: Access directly WITHOUT .value
  reactiveData.project.meta.config.status =
    reactiveData.project.meta.config.status === 'active' ? 'paused' : 'active'
}

const addReactiveTask = () => {
  // CRITICAL: Access directly WITHOUT .value
  reactiveData.tasks.push({
    id: Date.now(),
    title: `Task ${reactiveData.tasks.length + 1}`,
  })
}
</script>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    flex-direction: column;
    justify-content: center;
  }
}

.comparison-container {
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  margin-top: 2rem;
}

.demo-card {
  flex: 1;
  min-width: 300px;
  padding: 1.5rem;
  border-radius: 12px;
  border: 1px solid #e0e0e0;
  background-color: #fff;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.ref-card {
  border-left: 5px solid #42b883; /* Vue Green */
}

.reactive-card {
  border-left: 5px solid #35495e; /* Vue Dark Blue */
}

.subtitle {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.data-view {
  background: #f5f5f5;
  padding: 1rem;
  border-radius: 6px;
  margin-bottom: 1rem;
  font-family: monospace;
}

.controls button {
  display: block;
  width: 100%;
  margin-bottom: 0.5rem;
  padding: 0.5rem;
  cursor: pointer;
}

.code-hint {
  margin-top: 1rem;
  font-size: 0.8rem;
  color: #888;
  text-align: center;
  background: #eee;
  padding: 0.2rem;
  border-radius: 4px;
}
</style>