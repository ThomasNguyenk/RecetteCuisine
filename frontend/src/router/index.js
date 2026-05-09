import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/Homeviews.vue'
import ExploreView from '../views/ExploreView.vue'

export default createRouter({
    history: createWebHistory(),
    routes: [
        { path: '/', component: HomeView },
        { path: '/explorer', component: ExploreView }
    ]
})