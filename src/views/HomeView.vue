<template>
  <section class="latest-news">
    <div class="header-content">
      <h1 class="main-title">Latest News</h1>
      <p class="subtitle">Stay updated with the latest trends, tips, and insights in web design.</p>
      
      <div class="category-filters" style="display: flex; justify-content: center; gap: 10px; margin-top: 20px; margin-bottom: 40px; flex-wrap: wrap;">
        <button 
          v-for="cat in categories" 
          :key="cat"
          @click="activeCategory = cat"
          :style="{
            padding: '8px 18px',
            borderRadius: '20px',
            border: 'none',
            cursor: 'pointer',
            fontWeight: '600',
            backgroundColor: activeCategory === cat ? '#d4ff3f' : '#f0f0f0',
            color: '#000'
          }"
        >
          {{ cat }}
        </button>
      </div>
    </div>

    <div v-if="isLoading" class="loader-container">
      <div class="spinner"></div>
    </div>

    <div v-else class="posts-grid">
      <BlogCard v-for="post in filteredPosts" :key="post.id" :post="post" />
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { blogService } from '@/services/blogService';
import BlogCard from '@/components/BlogCard.vue';

const posts = ref([]);
const categories = ref(['All']);
const activeCategory = ref('All');
const isLoading = ref(true);

// Logic: Filters the list without changing the original data
const filteredPosts = computed(() => {
  if (activeCategory.value === 'All') return posts.value;
  return posts.value.filter(post => post.category === activeCategory.value);
});

onMounted(async () => {
  try {
    const data = await blogService.fetchAllPosts();
    posts.value = data;
    // Dynamically gets unique categories from your merged service
    categories.value = blogService.getUniqueCategories(data);
  } finally {
    isLoading.value = false;
  }
});
</script>

<style scoped>
/* Keeping your existing CSS exactly as you had it */
* { font-family: 'Plus Jakarta Sans', sans-serif !important; }
.latest-news { padding: 60px 20px; max-width: 1200px; margin: 0 auto; text-align: center; }
.main-title { font-size: clamp(2rem, 5vw, 3.5rem); font-weight: 800; margin-bottom: 15px; letter-spacing: -1.5px; }
.posts-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(320px, 1fr)); gap: 30px; }
/* ... (Rest of your original CSS) ... */
</style>