<template>
  <section id="avaliacoes" class="bg-premium-charcoal-900 py-24 relative overflow-hidden">
    <!-- Background Decors -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 left-0 w-1/3 h-1/2 bg-premium-gold-500/5 blur-[120px]"></div>
      <div class="absolute bottom-0 right-10 w-1/4 h-1/2 bg-premium-wood-500/5 blur-[100px]"></div>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <!-- Header -->
      <div class="text-center space-y-4 mb-16">
        <span class="text-premium-gold-500 font-bold uppercase tracking-[0.4em] text-xs">A Voz de Quem Confia</span>
        <h2 class="text-5xl md:text-7xl font-serif font-black text-premium-cream-100 italic">Avaliações</h2>
        <p class="text-premium-cream-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed italic">
          O que nossos clientes dizem sobre a experiência Barbearia Cauê Du’corte. A satisfação em cada detalhe.
        </p>
      </div>

      <!-- Carousel Container -->
      <div class="relative group">
        <!-- Scroll Area -->
        <div 
          ref="scrollContainer"
          @scroll="handleScroll"
          class="flex overflow-x-auto gap-6 pb-12 snap-x snap-mandatory scrollbar-hide cursor-grab active:cursor-grabbing"
        >
          <div 
            v-for="(review, index) in reviews" 
            :key="index"
            class="min-w-full md:min-w-[450px] snap-center bg-white/5 border border-white/5 p-8 md:p-12 relative overflow-hidden hover:border-premium-gold-500/30 transition-colors duration-500"
          >
            <!-- Quote Icon -->
            <div class="absolute -top-4 -right-4 text-premium-gold-500/10 scale-150 rotate-12">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-32 h-32" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C19.5693 16 20.017 15.5523 20.017 15V9C20.017 8.44772 19.5693 8 19.017 8H16.017C15.4647 8 15.017 8.44772 15.017 9V12C15.017 12.5523 14.5693 13 14.017 13H13.017V21H14.017ZM6.017 21L6.017 18C6.017 16.8954 6.91243 16 8.017 16H11.017C11.5693 16 12.017 15.5523 12.017 15V9C12.017 8.44772 11.5693 8 11.017 8H8.017C7.46471 8 7.017 8.44772 7.017 9V12C7.017 12.5523 6.56928 13 6.017 13H5.017V21H6.017Z" />
              </svg>
            </div>

            <!-- Content -->
            <div class="space-y-6 relative z-10">
              <!-- Stars -->
              <div class="flex text-premium-gold-500 space-x-1">
                <svg v-for="i in 5" :key="i" xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              </div>

              <p class="text-premium-cream-100 text-xl font-light italic leading-relaxed">
                "{{ review.text }}"
              </p>

              <!-- Client Info -->
              <div class="flex items-center space-x-4 pt-4">
                <div class="w-12 h-12 bg-gradient-to-br from-premium-gold-500 to-premium-gold-700 rounded-full flex items-center justify-center text-premium-charcoal-900 font-bold uppercase tracking-widest text-sm">
                  {{ review.name.charAt(0) }}
                </div>
                <div>
                  <h4 class="text-premium-cream-100 font-bold uppercase tracking-widest text-xs">{{ review.name }}</h4>
                  <p class="text-premium-gold-500/60 text-[10px] uppercase tracking-widest">{{ review.date }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Dots Navigation -->
        <div class="flex justify-center space-x-3 mt-8">
          <button 
            v-for="(_, index) in reviews" 
            :key="index"
            @click="scrollTo(index)"
            class="h-1 transition-all duration-500"
            :class="[
              currentIndex === index ? 'w-12 bg-premium-gold-500' : 'w-4 bg-white/10 hover:bg-white/30'
            ]"
          ></button>
        </div>

        <!-- Arrows (Desktop Only) -->
        <button 
          @click="prevSlide"
          class="absolute top-1/2 -left-6 md:-left-12 -translate-y-1/2 w-12 h-12 border border-white/10 flex items-center justify-center text-premium-gold-500 hover:bg-premium-gold-500 hover:text-premium-charcoal-900 transition-all duration-300 backdrop-blur-sm opacity-0 group-hover:opacity-100 focus:opacity-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button 
          @click="nextSlide"
          class="absolute top-1/2 -right-6 md:-right-12 -translate-y-1/2 w-12 h-12 border border-white/10 flex items-center justify-center text-premium-gold-500 hover:bg-premium-gold-500 hover:text-premium-charcoal-900 transition-all duration-300 backdrop-blur-sm opacity-0 group-hover:opacity-100 focus:opacity-100"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script setup>
const scrollContainer = ref(null)
const currentIndex = ref(0)
const autoplayInterval = ref(null)

const reviews = [
  { 
    name: 'Ricardo Santos', 
    date: 'HÁ 2 SEMANAS',
    text: 'A melhor experiência que já tive em uma barbearia. O Cauê é extremamente detalhista e o ambiente é de altíssimo nível. Recomendo o Royal Combo.'
  },
  { 
    name: 'Gabriel Lima', 
    date: 'HÁ 1 MÊS',
    text: 'Procurei por anos um barbeiro que entendesse o meu estilo. Encontrei no Cauê o profissional perfeito. O corte fade é impecável.'
  },
  { 
    name: 'Marcos Oliveira', 
    date: 'HÁ 3 DIAS',
    text: 'Lugar fantástico! Fui atendido pontualmente e o resultado superou minhas expectativas. Café e atendimento nota 1000.'
  },
  { 
    name: 'Felipe André', 
    date: 'HÁ 1 MÊS',
    text: 'Ambiente premium de verdade. É visível o cuidado com cada ferramenta e o carinho com o cliente. Cauê é um artista.'
  },
]

const handleScroll = () => {
  if (!scrollContainer.value) return
  const scrollLeft = scrollContainer.value.scrollLeft
  const itemWidth = scrollContainer.value.offsetWidth
  currentIndex.value = Math.round(scrollLeft / itemWidth)
}

const scrollTo = (index) => {
  if (!scrollContainer.value) return
  const itemWidth = scrollContainer.value.offsetWidth
  scrollContainer.value.scrollTo({
    left: index * itemWidth,
    behavior: 'smooth'
  })
}

const nextSlide = () => {
  const next = (currentIndex.value + 1) % reviews.length
  scrollTo(next)
}

const prevSlide = () => {
  const prev = (currentIndex.value - 1 + reviews.length) % reviews.length
  scrollTo(prev)
}

const startAutoplay = () => {
  autoplayInterval.value = setInterval(() => {
    nextSlide()
  }, 5000)
}

const stopAutoplay = () => {
  if (autoplayInterval.value) {
    clearInterval(autoplayInterval.value)
  }
}

onMounted(() => {
  startAutoplay()
  // Stop autoplay on user interaction
  scrollContainer.value?.addEventListener('touchstart', stopAutoplay)
  scrollContainer.value?.addEventListener('mousedown', stopAutoplay)
})

onUnmounted(() => {
  stopAutoplay()
})
</script>

<style scoped>
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}
</style>
