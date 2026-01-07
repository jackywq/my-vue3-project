<script setup lang="ts">
import { ref, watch } from 'vue'
import { RouterView, useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()
const activeKey = ref(route.path)

// Watch route changes to update active tab
watch(
  () => route.path,
  (newPath) => {
    activeKey.value = newPath
  },
  { immediate: true }
)

const handleTabChange = (key: any) => {
  router.push(key)
}
</script>

<template>
  <div class="app-layout">
    <div class="top-nav">
      <div class="logo-container">
        <img alt="Vue logo" class="logo" src="@/assets/logo.svg" />
      </div>
      <a-tabs v-model:activeKey="activeKey" @change="handleTabChange" class="nav-tabs">
        <a-tab-pane key="/" tab="基本api测试" />
        <a-tab-pane key="/RefvsReactive" tab="Ref对比Reactive" />
        <a-tab-pane key="/computed" tab="Computed" />
      </a-tabs>
    </div>

    <main class="content-area">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app-layout {
  min-height: 100vh;
  background-color: #fcfcfc;
}

.top-nav {
  display: flex;
  align-items: center;
  padding: 0 2rem;
  background: white;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  margin-bottom: 2rem;
}

.logo-container {
  margin-right: 2rem;
  display: flex;
  align-items: center;
}

.logo {
  width: 32px;
  height: 32px;
}

.nav-tabs {
  flex: 1;
}

/* Ensure tabs have proper height and alignment */
:deep(.ant-tabs-nav) {
  margin-bottom: 0;
}

.content-area {
  padding: 2rem;
  width: 100%;
}
</style>
