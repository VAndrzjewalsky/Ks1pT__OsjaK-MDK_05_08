import {createRouter, createWebHistory} from 'vue-router'

import AppMain from '@/components/Main.vue'
import AppContent from '@/components/Content.vue'
import AppAbout from '@/components/About.vue'

const routes = [
    {
        path: '/',
        component: AppMain
    },
    {
        path: '/',
        component: AppContent
    },
    {
        path: '/about',
        component: AppAbout
    },
    {
        path: '/:any(.*)',
        component: AppAbout
    },
];

export default createRouter({
    routes,
    history: createWebHistory
}
);