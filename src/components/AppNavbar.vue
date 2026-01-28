<template>
  <header class="navbar">
    <div class="container">
      <router-link to="/" class="logo">
        <span class="logo-icon">N</span>
        <strong>Nexus Reading</strong>
      </router-link>
    </div>
  </header>
</template>

<style scoped>
.navbar {
  padding: 20px 0;
  border-bottom: 1px solid #f0f0f0;
  background: #fff;
  position: sticky;
  top: 0;
  z-index: 1000;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: center; /* Centered logo as per your UI */
}

.logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: #000;
}

.logo-icon {
  background: #000;
  color: #fff;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  font-weight: 800;
}

.logo strong {
  font-family: 'Plus Jakarta Sans', sans-serif !important;
  font-size: 1.2rem;
  font-weight: 800;
  letter-spacing: -0.5px;
}
</style>