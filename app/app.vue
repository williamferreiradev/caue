<template>
  <div class="min-h-screen bg-premium-charcoal-900 text-premium-cream-100 font-sans selection:bg-premium-gold-500/30 selection:text-premium-gold-300">
    <!-- Componente Global: Header -->
    <TheHeader />

    <main>
      <NuxtPage />
    </main>

    <!-- Componente Global: Footer -->
    <TheFooter />
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,800;1,400&family=Outfit:wght@200;300;400;600;700&display=swap');

body {
  font-family: 'Outfit', sans-serif;
  margin: 0;
  -webkit-font-smoothing: antialiased;
  background-color: #050505;
}

/* Smooth Scroll for Anchor Links */
html {
  scroll-behavior: smooth;
}

section {
  scroll-margin-top: 80px;
}

::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  background: #121212;
}
::-webkit-scrollbar-thumb {
  background: #D4AF37;
  border-radius: 5px;
}
::-webkit-scrollbar-thumb:hover {
  background: #B8962D;
}
</style>
