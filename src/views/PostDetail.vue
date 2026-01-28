<template>
  <div class="post-detail-wrapper">
    <nav class="detail-nav">
      <button @click="$router.push('/')" class="btn-back">← Back to Blog</button>
    </nav>

    <article v-if="post && !isLoading" class="post-content">
      <header class="post-header">
        <span class="category-tag">{{ post.category || 'Development' }}</span>
        <h1>{{ post.title }}</h1>
        
        <div class="author-meta">
          <div class="avatar-circle">OL</div>
          <div class="meta-info">
            <span class="author-name">Oluwasetemi</span>
            <span class="post-date">
              {{ new Date(post.publishedAt).toLocaleDateString() }} • 5 min read
            </span>
          </div>
        </div>
      </header>

      <section class="body-text" v-html="post.content"></section>
      
      <footer class="post-footer" v-if="post.tags">
        <span v-for="tag in post.tags.split(',')" :key="tag" class="post-tag">
          #{{ tag.trim() }}
        </span>
      </footer>
    </article>

    <div v-else class="loading-state">
      <div class="spinner"></div>
      <p>Fetching the full story...</p>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
// Import the centralized service we created
import { blogService } from '@/services/blogService';

const route = useRoute();
const router = useRouter();
const post = ref(null);
const isLoading = ref(true);

onMounted(async () => {
  try {
    isLoading.value = true;
    // Data fetching logic is isolated in the service layer
    post.value = await blogService.fetchPostById(route.params.id);
  } catch (err) {
    console.error("Detail Fetch Error:", err);
    router.push({ name: 'not-found' });
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
/* Keeping your high-end typography and layout */
* { font-family: 'Plus Jakarta Sans', sans-serif !important; }
.post-detail-wrapper { max-width: 740px; margin: 0 auto; padding: 60px 20px; }
.btn-back { background: none; border: none; color: #666; cursor: pointer; font-weight: 500; margin-bottom: 40px; }
.post-header { text-align: center; margin-bottom: 20px; }
.category-tag { color: #000; background: #d4ff3f; padding: 6px 14px; border-radius: 4px; font-size: 0.75rem; font-weight: 800; text-transform: uppercase; }
h1 { font-size: 3.2rem; font-weight: 800; margin: 25px 0; line-height: 1.1; letter-spacing: -1px; }
.featured-image img { width: 100%; border-radius: 24px; margin: 40px 0; object-fit: cover; }
.body-text { font-size: 1.25rem; line-height: 1.9; color: #222; text-align: left; }
:deep(p) { margin-bottom: 1.8rem; }
.loading-state { text-align: center; padding: 100px 0; }
.spinner { width: 40px; height: 40px; border: 4px solid #f3f3f3; border-top: 4px solid #d4ff3f; border-radius: 50%; animation: spin 1s linear infinite; margin: 0 auto 20px; }
@keyframes spin { 100% { transform: rotate(360deg); } }
</style>