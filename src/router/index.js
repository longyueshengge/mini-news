import { createRouter, createWebHashHistory } from 'vue-router'
import Home from '../views/Home.vue'
import PostDetail from '../views/PostDetail.vue'

const routes = [
  { path: '/', component: Home },
  { path: '/post/:id', component: PostDetail }
]

const router = createRouter({
  history: createWebHashHistory(),
  routes
})

export default router