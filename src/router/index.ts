import { createRouter, createWebHistory } from 'vue-router'

import ProductList from '@/views/product/ProductList.vue'
import OrderList from '@/views/order/OrderList.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'dashboard',
      component: () => import('@/views/Dashboard.vue'),
      redirect: '/category/list',
      children: [
        {
          path: '/product/list',
          name: 'productList',
          component: ProductList,
        },
        {
          path: '/category/list',
          name: 'categoryList',
          // route level code-splitting
          // this generates a separate chunk (cart.[hash].js) for this route
          // which is lazy-loaded when the route is visited.
          component: () => import('@/views/product/CategoryList.vue'),
        },
        {
          path: '/order/list',
          name: 'orderList',
          component: OrderList,
        },
        {
          path: '/user/list',
          name: 'userList',
          component: () => import('@/views/user/UserList.vue'),
        },
        {
          path: '/:pathMatch(.*)*',
          name: 'notFound',
          component: () => import('@/views/NotFound.vue'),
        },
      ]
    },
    {
      path: '/signin',
      name: 'signin',
      component: () => import('@/views/Signin.vue')
    },
  ],
})

router.beforeEach((to, from, resolve) => {
  // console.log(to, from)
  if (to.path !== '/signin' && !localStorage.token) {
    router.push('/signin')
  }
  resolve()
})

export default router
