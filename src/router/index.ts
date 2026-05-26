import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import ChargingProjectPage from '../views/portfolio/charging/ChargingProjectPage.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: 'home',
      component: HomePage
    },
    {
      path: '/portfolio/charging',
      name: 'portfolio-charging',
      component: ChargingProjectPage
    }
  ],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    }

    if (to.hash) {
      return new Promise(resolve => {
        setTimeout(() => {
          resolve({
            el: to.hash,
            top: 88,
            behavior: 'smooth'
          })
        }, 120)
      })
    }

    return {
      top: 0,
      behavior: 'smooth'
    }
  }
})

export default router
