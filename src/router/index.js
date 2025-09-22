import { createRouter, createWebHistory } from 'vue-router';

// Componentes
import Home from "../components/Home.vue";
import Favs from "../components/Favs.vue";

const routes = [
    { path:"/", name: "Home", component: Home },
    { path:"/favoritos", name: "Favs", component: Favs }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;