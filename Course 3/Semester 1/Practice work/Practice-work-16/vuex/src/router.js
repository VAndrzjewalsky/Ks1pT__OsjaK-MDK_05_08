import { createRouter, createWebHistory } from 'vue-router'
import AppMain from '@/components/Main.vue'
import AppProduct from '@/components/Product.vue'
import AppCart from '@/components/Cart.vue'
import AppE404 from '@/components/E404.vue'

const routes = [{
  path: '/',
  name: 'main',
  component: AppMain
},
  {
    path: '/product/:id',
    name: 'product',
    component: AppProduct
  },
  {
    path: '/cart',
    name: 'cart',
    component: AppCart
  },
  {
    path: '/:any(.*)',
    name: 'e404',
    component: AppE404
  }
]

export default createRouter({
  routes,
  history: createWebHistory()
})