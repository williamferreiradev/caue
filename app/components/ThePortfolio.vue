<template>
  <section id="portfolio" class="bg-premium-charcoal-900 py-24 relative overflow-hidden">
    <!-- Decorações de Fundo -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-1/2 left-0 w-1/4 h-1/2 bg-premium-gold-500/5 blur-[120px]"></div>
      <div class="absolute bottom-0 right-0 w-1/4 h-1/2 bg-premium-wood-500/5 blur-[100px]"></div>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <!-- Header da Seção -->
      <div class="text-center space-y-4 mb-16">
        <span class="text-premium-gold-500 font-bold uppercase tracking-[0.4em] text-xs">Galeria Completa</span>
        <h2 class="text-5xl md:text-7xl font-serif font-black text-premium-cream-100 italic">Portfolio</h2>
        <p class="text-premium-cream-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed italic">
          Cada corte conta uma história de estilo e confiança. Explore nossa galeria e encontre inspiração para sua próxima transformação.
        </p>
      </div>

      <!-- Filtros -->
      <div class="flex flex-wrap justify-center gap-4 mb-12">
        <button 
          v-for="cat in categories" 
          :key="cat.id"
          @click="activeFilter = cat.id"
          class="px-8 py-3 text-xs font-bold uppercase tracking-widest transition-all duration-300 relative group overflow-hidden border border-white/5"
          :class="[
            activeFilter === cat.id 
              ? 'bg-gradient-to-r from-premium-gold-500 to-premium-gold-600 text-premium-charcoal-900 shadow-xl shadow-premium-gold-500/20' 
              : 'bg-white/5 text-premium-cream-300 hover:border-premium-gold-500/50'
          ]"
        >
          <span class="relative z-10">{{ cat.label }}</span>
        </button>
      </div>

      <!-- Grid de Imagens -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <TransitionGroup 
          name="list" 
          tag="div" 
          class="contents"
        >
          <div 
            v-for="item in filteredItems" 
            :key="item.id"
            class="group relative aspect-[4/5] overflow-hidden bg-premium-charcoal-800 border border-white/5"
          >
            <!-- Imagem -->
            <img 
              :src="item.image" 
              :alt="item.title"
              class="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
            />
            
            <!-- Overlay de Informação -->
            <div class="absolute inset-0 bg-gradient-to-t from-premium-charcoal-950 via-premium-charcoal-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0">
              <span class="text-premium-gold-500 text-[10px] font-bold uppercase tracking-[0.3em] mb-2">
                {{ categories.find(c => c.id === item.category)?.label }}
              </span>
              <h4 class="text-2xl font-serif text-premium-cream-100 font-bold mb-4">{{ item.title }}</h4>
              
              <div class="h-px w-0 group-hover:w-full bg-premium-gold-500 transition-all duration-700 delay-100"></div>
            </div>

            <!-- Moldura Decorativa -->
            <div class="absolute inset-4 border border-premium-gold-500/0 group-hover:border-premium-gold-500/20 transition-all duration-500 pointer-events-none"></div>
          </div>
        </TransitionGroup>
      </div>

      <!-- CTA Final -->
      <div class="text-center mt-20">
        <p class="text-premium-cream-500/50 text-sm italic mb-8 uppercase tracking-widest">Gostou de algum estilo em particular?</p>
        <a 
          href="https://wa.me/5561993127711" 
          target="_blank"
          class="inline-flex items-center px-12 py-5 bg-premium-gold-500 text-premium-charcoal-900 font-serif font-black text-xl italic hover:bg-premium-gold-400 transition-all active:scale-95 shadow-2xl shadow-premium-gold-500/20"
        >
          Agendar esse Visual
          <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6 ml-4" fill="currentColor" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.406.836 2.965 1.277 4.557 1.277 5.038 0 9.138-4.101 9.14-9.141.002-2.441-.951-4.736-2.684-6.469-1.731-1.733-4.027-2.688-6.471-2.689-5.039 0-9.138 4.101-9.14 9.141-.001 1.696.467 3.348 1.355 4.793l-1.03 3.763 3.844-1.008zm11.367-6.013c-.3-.15-1.771-.875-2.046-.975-.276-.1-.476-.15-.676.15s-.776.975-.951 1.175-.35.225-.65.075c-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.49-1.773-1.665-2.073s-.019-.463.13-.611c.134-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525-.676-1.625-.926-2.225c-.244-.585-.491-.505-.676-.514-.175-.008-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.116 3.231 5.126 4.534.716.311 1.275.497 1.711.636.72.229 1.375.196 1.892.119.576-.085 1.771-.725 2.021-1.425s.25-1.3.175-1.425-.275-.225-.575-.375z"/>
          </svg>
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
const activeFilter = ref('all')

const categories = [
  { id: 'all', label: 'Todos' },
  { id: 'cabelo', label: 'Cortes' },
  { id: 'barba', label: 'Barba' },
  { id: 'pigmentacao', label: 'Pigmentação' },
  { id: 'infantil', label: 'Infantil' },
]

const items = [
  { id: 1, category: 'cabelo', title: 'Fade Moderno', image: '/WhatsApp Image 2026-06-16 at 10.53.43 (1).jpeg' },
  { id: 2, category: 'barba', title: 'Barba Esculpida', image: '/WhatsApp Image 2026-06-16 at 10.53.43 (2).jpeg' },
  { id: 3, category: 'pigmentacao', title: 'Perfil Alinhado', image: '/WhatsApp Image 2026-06-16 at 10.53.43 (3).jpeg' },
  { id: 4, category: 'cabelo', title: 'Pompadour Classic', image: '/WhatsApp Image 2026-06-16 at 10.53.43.jpeg' },
  { id: 5, category: 'infantil', title: 'Corte Kids', image: '/WhatsApp Image 2026-06-16 at 10.53.44 (1).jpeg' },
  { id: 6, category: 'combo', title: 'The Royal Treatment', image: '/WhatsApp Image 2026-06-16 at 10.53.44.jpeg' },
  { id: 7, category: 'cabelo', title: 'Estilo Premium', image: '/718220925_1030341799942873_1848742681283827947_n.jpg' },
  { id: 8, category: 'barba', title: 'Design de Barba', image: '/719938712_1025336203265842_1030973012568255141_n.jpg' },
  { id: 9, category: 'pigmentacao', title: 'Acabamento Perfeito', image: '/720248295_887396887731795_279261923510372831_n.jpg' },
  { id: 10, category: 'cabelo', title: 'Corte Clássico', image: '/723153660_1022738973462388_1003816284091814662_n.jpg' },
  { id: 11, category: 'combo', title: 'Transformação', image: '/WhatsApp Image 2026-06-16 at 10.53.44 (2).jpeg' },
]

const filteredItems = computed(() => {
  if (activeFilter.value === 'all') return items
  return items.filter(item => item.category === activeFilter.value)
})
</script>

<style scoped>
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: scale(0.9);
}
.list-move {
  transition: transform 0.5s ease;
}
</style>
