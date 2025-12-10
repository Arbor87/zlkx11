import HomeView from '@/views/HomeView.vue'
import { createRouter, createWebHistory } from 'vue-router'

const route = [
    {
        name: 'index',
        path: '/',
        redirect: '/home'
    },
    {
        name: 'home',
        path: '/home',
        component: HomeView
    }
]
const router = createRouter({
    routes: route,
    history: createWebHistory()
})
export default router
