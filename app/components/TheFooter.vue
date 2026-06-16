<template>
  <footer class="bg-premium-charcoal-950 border-t border-premium-gold-900/20 pt-20 pb-10">
    <div class="max-w-7xl mx-auto px-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
        <!-- Brand Info -->
        <div class="space-y-6">
          <div class="flex items-center space-x-2">
            <div class="w-8 h-8 bg-premium-gold-500 rounded flex items-center justify-center">
              <span class="text-premium-charcoal-900 font-serif font-black text-lg italic leading-none">B</span>
            </div>
            <span class="text-premium-gold-500 font-serif font-bold text-xl uppercase tracking-tighter">Barbearia Cauê Du’corte</span>
          </div>
          <p class="text-premium-cream-100/50 text-sm leading-relaxed max-w-xs italic">
            "A arte da barbearia tradicional encontra o luxo moderno. Onde cada detalhe é esculpido com precisão."
          </p>
          <div class="flex space-x-4">
            <a v-for="i in 3" :key="i" href="#" class="w-10 h-10 border border-premium-gold-900/30 rounded-full flex items-center justify-center text-premium-gold-500 hover:bg-premium-gold-500 hover:text-premium-charcoal-900 transition-all duration-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </a>
          </div>
        </div>

        <!-- Links -->
        <div class="space-y-6">
          <h4 class="text-premium-gold-500 font-bold uppercase tracking-widest text-sm">Navegação</h4>
          <ul class="space-y-4">
            <li v-for="item in ['Home', 'Portfolio', 'Galeria', 'Serviços']" :key="item">
              <a href="#" class="text-premium-cream-100/60 hover:text-premium-gold-500 transition-colors text-sm uppercase tracking-wide">{{ item }}</a>
            </li>
          </ul>
        </div>

        <!-- Working Hours -->
        <div class="space-y-6">
          <h4 class="text-premium-gold-500 font-bold uppercase tracking-widest text-sm">Horários</h4>
          <ul class="space-y-3 text-sm">
            <li class="flex justify-between border-b border-white/5 pb-2">
              <span class="text-premium-cream-100/60">Seg - Sex:</span>
              <span class="text-premium-cream-100 italic">09:00 - 20:00</span>
            </li>
            <li class="flex justify-between border-b border-white/5 pb-2">
              <span class="text-premium-cream-100/60">Sábado:</span>
              <span class="text-premium-cream-100 italic">08:00 - 18:00</span>
            </li>
            <li class="flex justify-between border-b border-white/5 pb-2">
              <span class="text-premium-cream-100/60">Domingo:</span>
              <span class="text-premium-gold-500 font-bold">Fechado</span>
            </li>
          </ul>
        </div>

        <!-- Contact Info -->
        <div id="contato" class="space-y-6">
          <h4 class="text-premium-gold-500 font-bold uppercase tracking-widest text-sm">Contato</h4>
          <ul class="space-y-4">
            <li class="flex items-start space-x-3 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-premium-gold-500 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <span class="text-premium-cream-100/70">Av. Principal, 1234 - Centro<br/>São Paulo, SP</span>
            </li>
            <li class="flex items-center space-x-3 text-sm">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-premium-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 5a2 2 0 012-2h2.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span class="text-premium-cream-100/70">+55 61 99312-7711</span>
            </li>
          </ul>
        </div>
      </div>

      <!-- Copyright -->
      <div class="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
        <p class="text-[10px] text-premium-cream-100/30 uppercase tracking-[0.3em]">
          &copy; 2026 Barbearia Cauê Du’corte. Todos os direitos reservados.
        </p>
        <p class="text-[10px] text-premium-gold-500/50 uppercase tracking-[0.3em]">
          Powered by Premium Design Unit
        </p>
      </div>
    </div>
  </footer>
</template>
