<template>
  <section id="home" class="relative min-h-[90vh] flex items-center bg-premium-charcoal-900 overflow-hidden py-20">
    <!-- Background Texture/Glow -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 right-0 w-1/3 h-full bg-premium-gold-500/5 blur-[120px]"></div>
      <div class="absolute bottom-0 left-0 w-1/4 h-1/2 bg-premium-wood-500/5 blur-[100px]"></div>
    </div>

    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10">
      <!-- Left Content -->
      <div class="space-y-8 text-left">
        <div class="space-y-2">
          <span class="inline-block text-premium-gold-500 font-bold uppercase tracking-[0.4em] text-xs animate-fade-in">
            Tradição & Estilo
          </span>
          <h2 class="text-premium-cream-100 font-serif text-xl md:text-2xl font-light italic">
            Bem-vindo à Alex Barbearia
          </h2>
          <h1 class="text-5xl md:text-7xl lg:text-8xl font-serif font-black text-premium-cream-100 leading-[0.9] tracking-tighter">
            Ousadia em <br/>
            <span class="text-premium-gold-500">Cada Corte.</span>
          </h1>
        </div>

        <p class="text-premium-cream-400 text-lg md:text-xl max-w-xl leading-relaxed font-light italic">
          Experiência premium de cuidados masculinos. Combinamos técnicas clássicas com o luxo contemporâneo para esculpir sua melhor versão.
        </p>

        <div class="flex flex-col sm:flex-row gap-4 pt-4">
          <button class="px-10 py-5 bg-premium-gold-500 text-premium-charcoal-900 font-bold uppercase tracking-widest text-sm hover:bg-premium-gold-400 transition-all active:scale-95 shadow-2xl shadow-premium-gold-500/20">
            Agendar Horário
          </button>
          <button class="px-10 py-5 border border-premium-gold-900/50 text-premium-gold-500 font-bold uppercase tracking-widest text-sm hover:border-premium-gold-500 hover:text-white transition-all bg-white/5 backdrop-blur-sm">
            Ver Portfolio
          </button>
        </div>

        <!-- Stats Backdrop -->
        <div class="pt-12 grid grid-cols-3 gap-8 border-t border-white/5">
          <div v-for="(stat, index) in stats" :key="index" class="space-y-1">
            <p class="text-2xl font-serif font-bold text-premium-gold-300">{{ stat.value }}</p>
            <p class="text-[10px] uppercase tracking-widest text-premium-cream-500/50">{{ stat.label }}</p>
          </div>
        </div>
      </div>

      <!-- Right Image -->
      <div class="relative group">
        <!-- Frame Decoration -->
        <div class="absolute -inset-4 border border-premium-gold-900/30 -z-10 group-hover:scale-105 transition-transform duration-700"></div>
        <div class="absolute -bottom-8 -left-8 w-32 h-32 border-l border-b border-premium-gold-500/50 -z-10"></div>
        
        <div class="relative aspect-[4/5] overflow-hidden shadow-2xl">
          <div class="absolute inset-0 bg-gradient-to-t from-premium-charcoal-900 via-transparent to-transparent z-10 opacity-60"></div>
          <img 
            src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070&auto=format&fit=crop" 
            alt="Barbeiro profissional" 
            class="w-full h-full object-cover grayscale-[20%] group-hover:scale-110 transition-transform duration-1000"
          />
        </div>

        <!-- Floating Badge -->
        <div class="absolute -bottom-6 -right-6 bg-premium-gold-500 p-6 shadow-2xl hidden md:block animate-bounce-slow">
          <p class="text-premium-charcoal-900 font-serif font-black text-4xl leading-none">15+</p>
          <p class="text-premium-charcoal-900 text-[10px] font-bold uppercase tracking-tighter leading-none">Anos de Experiência</p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const stats = [
  { value: '5k+', label: 'Clientes' },
  { value: '15', label: 'Barbeiros' },
  { value: '100%', label: 'Satisfação' },
]
</script>

<style scoped>
.animate-fade-in {
  animation: fadeIn 1s ease-out;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

.animate-bounce-slow {
  animation: bounceSlow 3s infinite ease-in-out;
}

@keyframes bounceSlow {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
}
</style>
