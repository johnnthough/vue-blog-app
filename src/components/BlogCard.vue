<template>
  <article class="post-card">
    <router-link :to="`/post/${post.id}`" class="post-link">
      <div class="image-wrapper">
        <span class="tag">{{ post.category || 'General' }}</span>
      </div>
      <div class="card-body">
        <h3>{{ post.title }}</h3>
        <p>{{ post.excerpt || 'Discover the secrets to optimize your website.' }}</p>
      </div>
    </router-link>
  </article>
</template>

<script setup>
import { blogService } from '@/services/blogService';

// Requirement: Standard props definition for data flow
defineProps({
  post: { type: Object, required: true }
});
</script>

<style scoped>
/* Force typography consistency across the card */
* {
  font-family: 'Plus Jakarta Sans', sans-serif !important;
}

.post-link { text-decoration: none; color: inherit; display: block; }

.post-card { 
  background: #000; 
  border-radius: 24px; 
  overflow: hidden; 
  transition: transform 0.3s ease; 
  height: 100%; /* Ensures all cards in a row are same height */
}

.post-card:hover { transform: translateY(-8px); }

.image-wrapper { 
  position: relative; 
  width: 100%; 
   
}

.image-wrapper img { 
  width: 1%; 
  height: 1%; 
  object-fit: cover; 
}

/* The dynamic tag styling */
.tag { 
  position: absolute; 
  top: 15px; 
  left: 15px; 
  background: #d4ff3f; /* Lime green from your reference UI */
  color: #000; 
  font-size: 0.7rem; 
  font-weight: 800; 
  padding: 5px 12px; 
  border-radius: 6px; 
  text-transform: uppercase; /* Professional editorial look */
}

.card-body { padding: 25px; color: #fff; text-align: left;  }
.card-body h3 { font-size: 1.2rem; font-weight: 700; margin-bottom: 12px; line-height: 1.4; margin-top: 62px; }
.card-body p { color: #a0a0a0; font-size: 0.95rem; line-height: 1.6; }
</style>