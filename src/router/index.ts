import { createRouter, createWebHistory } from 'vue-router'
import PlannerPage from '../pages/PlannerPage.vue'
import DoctorsPage from '../pages/DoctorsPage.vue'
import DummyPage from '../pages/DummyPage.vue'
import AboutPage from '../pages/AboutPage.vue'

// import SettingsPage from '../pages/SettingsPage.vue'

const routes = [
  { path: '/', redirect: '/planner' },
  { path: '/planner', component: PlannerPage },
  { path: '/staff', component: DoctorsPage },
  { path: '/dummy', component: DummyPage },
  { path: '/about', component: AboutPage },

  // { path: '/settings', component: SettingsPage },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
