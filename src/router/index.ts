import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomeView,
    },
    {
      path: '/refvsReactive',
      name: 'RefvsReactive',
      component: () => import('../views/RefRectiveView.vue'),
    },
    {
      path: '/computed',
      name: 'computed',
      component: () => import('../views/ComputedView.vue'),
    },
  ],
})

export default router
