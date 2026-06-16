<template>
  <header 
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b"
    :class="[
      isScrolled || isMenuOpen
        ? 'bg-premium-charcoal-900 shadow-2xl py-3 border-premium-gold-900/30' 
        : 'bg-transparent border-transparent py-6'
    ]"
  >
    <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
      <!-- Logo -->
      <NuxtLink to="/" class="flex items-center space-x-2 group">
        <div class="w-10 h-10 bg-premium-gold-500 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
          <span class="text-premium-charcoal-900 font-serif font-black text-xl italic leading-none">B</span>
        </div>
        <div class="hidden sm:block">
          <span class="block text-premium-gold-500 font-serif font-bold text-lg leading-tight tracking-tighter uppercase">Cauê Du’corte</span>
          <span class="block text-premium-cream-500 font-light text-[10px] tracking-[0.3em] uppercase opacity-70">Barbearia Premium</span>
        </div>
      </NuxtLink>

      <!-- Navigation -->
      <nav class="hidden md:flex items-center space-x-10">
        <a 
          v-for="item in navItems" 
          :key="item.label" 
          :href="item.href"
          class="text-sm font-medium uppercase tracking-[0.2em] transition-all duration-300 relative group"
          :class="[
            activeSection === item.href.replace('#', '') 
              ? 'text-premium-gold-500' 
              : 'text-premium-cream-100/70 hover:text-premium-gold-500'
          ]"
        >
          {{ item.label }}
          <span 
            class="absolute -bottom-1 left-0 h-px bg-premium-gold-500 transition-all duration-300"
            :class="[activeSection === item.href.replace('#', '') ? 'w-full' : 'w-0 group-hover:w-full']"
          ></span>
        </a>
      </nav>

      <!-- CTA Button -->
      <div class="flex items-center space-x-4">
        <a 
          href="https://wa.me/5561993127711" 
          target="_blank"
          class="hidden sm:flex items-center px-6 py-2.5 bg-premium-gold-500 text-premium-charcoal-900 text-xs font-black uppercase tracking-widest hover:bg-premium-gold-400 transition-all duration-300 active:scale-95 shadow-lg shadow-premium-gold-500/10"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.406.836 2.965 1.277 4.557 1.277 5.038 0 9.138-4.101 9.14-9.141.002-2.441-.951-4.736-2.684-6.469-1.731-1.733-4.027-2.688-6.471-2.689-5.039 0-9.138 4.101-9.14 9.141-.001 1.696.467 3.348 1.355 4.793l-1.03 3.763 3.844-1.008zm11.367-6.013c-.3-.15-1.771-.875-2.046-.975-.276-.1-.476-.15-.676.15s-.776.975-.951 1.175-.35.225-.65.075c-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.49-1.773-1.665-2.073s-.019-.463.13-.611c.134-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525-.676-1.625-.926-2.225c-.244-.585-.491-.505-.676-.514-.175-.008-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.116 3.231 5.126 4.534.716.311 1.275.497 1.711.636.72.229 1.375.196 1.892.119.576-.085 1.771-.725 2.021-1.425s.25-1.3.175-1.425-.275-.225-.575-.375z"/>
          </svg>
          Reservar Agora
        </a>
      </div>
    </div>

    <!-- Mobile Menu Toggle Button -->
    <button 
      @click="isMenuOpen = !isMenuOpen"
      class="md:hidden fixed top-4 right-6 text-premium-gold-500 p-2 z-[110] transition-colors duration-300"
      :class="{ 'text-premium-cream-100': isMenuOpen }"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8 transition-transform duration-500" :class="{ 'rotate-90': isMenuOpen }" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path v-if="!isMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16m-7 6h7" />
        <path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </button>

    <!-- Mobile Menu Overlay (Teleported to Body) -->
    <Teleport to="body">
      <transition 
        enter-active-class="transition duration-500 ease-out"
        enter-from-class="opacity-0 translate-x-full"
        enter-to-class="opacity-100 translate-x-0"
        leave-active-class="transition duration-400 ease-in"
        leave-from-class="opacity-100 translate-x-0"
        leave-to-class="opacity-0 translate-x-full"
      >
        <div v-if="isMenuOpen" class="fixed inset-0 bg-premium-charcoal-900 z-[100] md:hidden flex flex-col items-center justify-center p-6 space-y-12 overflow-hidden touch-none">
          <!-- Background Decoration -->
          <div class="absolute inset-0 pointer-events-none">
            <div class="absolute top-0 right-0 w-2/3 h-1/2 bg-premium-gold-500/10 blur-[120px]"></div>
            <div class="absolute bottom-0 left-0 w-2/3 h-1/2 bg-premium-wood-500/10 blur-[120px]"></div>
          </div>

          <!-- Logo in Menu -->
          <div class="relative z-10 flex flex-col items-center space-y-4">
            <div class="w-16 h-16 bg-premium-gold-500 rounded-2xl flex items-center justify-center shadow-2xl shadow-premium-gold-500/20">
              <span class="text-premium-charcoal-900 font-serif font-black text-3xl italic leading-none">B</span>
            </div>
            <p class="text-premium-gold-500 font-serif font-black text-2xl uppercase tracking-tighter">Barbearia Cauê Du’corte</p>
          </div>

          <!-- Links -->
          <nav class="relative z-10 flex flex-col items-center space-y-8">
            <a 
              v-for="item in navItems" 
              :key="item.label" 
              :href="item.href"
              @click="isMenuOpen = false"
              class="text-2xl font-serif font-bold uppercase tracking-[0.3em] transition-all duration-300"
              :class="[
                activeSection === item.href.replace('#', '') 
                  ? 'text-premium-gold-500' 
                  : 'text-premium-cream-100/50 hover:text-premium-gold-500'
              ]"
            >
              {{ item.label }}
            </a>
          </nav>

          <!-- Socials/CTA -->
          <div class="relative z-10 flex flex-col items-center space-y-6 pt-8 border-t border-white/5 w-full max-w-[200px]">
            <a 
              href="https://wa.me/5561993127711" 
              target="_blank"
              class="w-full text-center py-4 bg-premium-gold-500 text-premium-charcoal-900 font-black uppercase tracking-widest text-sm shadow-2xl shadow-premium-gold-500/20"
            >
              Reservar Agora
            </a>
          </div>
        </div>
      </transition>
    </Teleport>
  </header>
</template>

<script setup>
const isScrolled = ref(false)
const activeSection = ref('home')
const isMenuOpen = ref(false)

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contato', href: '#contato' },
]

// Lock scroll when menu is open
watch(isMenuOpen, (val) => {
  if (val) {
    document.body.style.overflow = 'hidden'
  } else {
    document.body.style.overflow = ''
  }
})

onMounted(() => {
  window.addEventListener('scroll', () => {
    isScrolled.value = window.scrollY > 20
  })

  const observerOptions = {
    root: null,
    rootMargin: '-80px 0px -50% 0px',
    threshold: 0
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activeSection.value = entry.target.id
      }
    })
  }, observerOptions)

  navItems.forEach((item) => {
    const section = document.querySelector(item.href)
    if (section) observer.observe(section)
  })
})

onUnmounted(() => {
  document.body.style.overflow = ''
})
</script>
