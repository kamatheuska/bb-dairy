import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '@/views/Home.vue'
import MusicView from '@/views/Music.vue'

const routes = [
  {
    path: '/',
    component: HomeView
  },
  {
    path: '/music',
    component: MusicView
  },
]

export default createRouter({
  history: createWebHashHistory(),
  routes
})