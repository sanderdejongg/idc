import { createRouter, createWebHistory } from 'vue-router';

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  scrollBehavior() {
    return { top: 0 };
  },
  routes: [
    {
      path: '/',
      name: 'home',
      component: () => import('../views/HomeView.vue'),
    },
    {
      path: '/diensten',
      name: 'diensten',
      component: () => import('../views/DienstenView.vue'),
    },
    {
      path: '/over-ons',
      name: 'over',
      component: () => import('../views/OverView.vue'),
    },
    {
      path: '/kosten',
      name: 'kosten',
      component: () => import('../views/KostenView.vue'),
    },
    {
      path: '/prijzen',
      redirect: '/kosten',
    },
    {
      path: '/contact',
      name: 'contact',
      component: () => import('../views/ContactView.vue'),
    },
    {
      path: '/:pathMatch(.*)*',
      redirect: { name: 'home' },
    },
  ],
});

export default router;
