import { createRouter, createWebHistory } from 'vue-router';
import HomeView from '@/views/HomeView.vue';
import PostDetail from '@/views/PostDetail.vue';
// Consistently using 'NotFound' to match your file name
import NotFound from '../views/NotFound.vue';

const routes = [
  { 
    path: '/', 
    name: 'home', 
    component: HomeView 
  },
  { 
    path: '/post/:id', 
    name: 'post-detail', 
    component: PostDetail 
  },
  { 
    // FIXED: component name now matches the import above
    path: '/:pathMatch(.*)*', 
    name: 'not-found', 
    component: NotFound 
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;