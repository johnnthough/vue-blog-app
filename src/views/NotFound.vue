<template>
  <div class="not-found-container">
    <div class="content">
      <span class="error-code">404</span>
      <h1>Page Not Found</h1>
      <p>The blog post you're looking for has moved or no longer exists.</p>
      <router-link to="/" class="btn-home">
        Back to Home
      </router-link>
    </div>
  </div>
</template>

<style scoped>
.not-found-container {
  height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 20px;
  font-family: 'Plus Jakarta Sans', sans-serif !important;
}

.error-code {
  background: #d4ff3f;
  color: #000;
  padding: 8px 16px;
  border-radius: 8px;
  font-weight: 800;
  font-size: 0.9rem;
  display: inline-block;
  margin-bottom: 20px;
}

h1 {
  font-size: 3rem;
  font-weight: 800;
  letter-spacing: -1.5px;
  margin-bottom: 15px;
}

p {
  color: #666;
  margin-bottom: 40px;
  font-size: 1.1rem;
}

.btn-home {
  background: #000;
  color: #fff;
  padding: 16px 32px;
  border-radius: 12px;
  text-decoration: none;
  font-weight: 600;
  transition: transform 0.2s ease;
  display: inline-block;
}

.btn-home:hover {
  transform: translateY(-3px);
}
</style>