<template>
  <section id="sobre" class="bg-premium-charcoal-950 py-24 relative overflow-hidden">
    <!-- Background Accents -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-0 right-0 w-1/3 h-1/2 bg-premium-gold-500/5 blur-[120px]"></div>
      <div class="absolute bottom-0 left-0 w-1/4 h-1/2 bg-premium-wood-500/5 blur-[100px]"></div>
    </div>

    <div class="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center relative z-10">
      <!-- Left: Text Content -->
      <div class="space-y-8">
        <div class="space-y-4">
          <span class="text-premium-gold-500 font-bold uppercase tracking-[0.4em] text-xs">A Mente por Trás da Cadeira</span>
          <h2 class="text-5xl md:text-7xl font-serif font-black text-premium-cream-100 italic">Quem sou eu?</h2>
        </div>

        <div class="space-y-6 text-premium-cream-400 text-lg leading-relaxed font-light italic">
          <p>
            Olá, eu sou o <span class="text-premium-gold-500 font-bold uppercase tracking-widest not-italic">Alex</span>. Minha jornada na barbearia começou não apenas como um ofício, mas como uma paixão por transformar a autoestima de cada homem que se senta em minha cadeira.
          </p>
          <p>
            Com mais de uma década de experiência, especializei-me em técnicas que unem a precisão da velha guarda ao estilo arrojado do design contemporâneo. Para mim, barbearia é sobre detalhes, conexão e, acima de tudo, arte.
          </p>
          <p>
            Na Alex Barbearia, não entregamos apenas cortes; entregamos uma experiência premium onde você é o protagonista. Venha descobrir o seu melhor visual.
          </p>
        </div>

        <div class="pt-6">
          <a 
            href="https://wa.me/5500000000000" 
            target="_blank"
            class="group relative inline-flex items-center px-10 py-5 bg-white/5 border border-premium-gold-900/30 overflow-hidden transition-all hover:border-premium-gold-500/50"
          >
            <div class="absolute inset-0 bg-premium-gold-500 translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
            <span class="relative text-premium-gold-500 group-hover:text-premium-charcoal-900 font-bold uppercase tracking-[0.2em] flex items-center">
              Chamar no WhatsApp
              <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5 ml-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.406.836 2.965 1.277 4.557 1.277 5.038 0 9.138-4.101 9.14-9.141.002-2.441-.951-4.736-2.684-6.469-1.731-1.733-4.027-2.688-6.471-2.689-5.039 0-9.138 4.101-9.14 9.141-.001 1.696.467 3.348 1.355 4.793l-1.03 3.763 3.844-1.008zm11.367-6.013c-.3-.15-1.771-.875-2.046-.975-.276-.1-.476-.15-.676.15s-.776.975-.951 1.175-.35.225-.65.075c-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.49-1.773-1.665-2.073s-.019-.463.13-.611c.134-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525-.676-1.625-.926-2.225c-.244-.585-.491-.505-.676-.514-.175-.008-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.116 3.231 5.126 4.534.716.311 1.275.497 1.711.636.72.229 1.375.196 1.892.119.576-.085 1.771-.725 2.021-1.425s.25-1.3.175-1.425-.275-.225-.575-.375z"/>
              </svg>
            </span>
          </a>
        </div>
      </div>

      <!-- Right: Photo Section -->
      <div class="relative">
        <!-- Floating Elements -->
        <div class="absolute -top-12 -left-12 w-32 h-32 border-l border-t border-premium-gold-500/30 -z-0"></div>
        <div class="absolute -bottom-12 -right-12 w-32 h-32 border-r border-b border-premium-gold-500/30 -z-0"></div>

        <div class="grid grid-cols-2 gap-4 relative z-10">
          <div class="space-y-4">
            <div class="aspect-[3/4] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1593702295094-172c69a1544a?q=80&w=2070" 
                alt="Alex em ação" 
                class="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
            </div>
            <div class="aspect-square overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1542385151-efd9000785a0?q=80&w=2070" 
                alt="Detalhes do corte" 
                class="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </div>
          <div class="pt-8 space-y-4">
            <div class="aspect-square overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1512690196222-7c7d974e493c?q=80&w=2070" 
                alt="Ambiente Alex Barbearia" 
                class="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
            </div>
            <div class="aspect-[3/4] overflow-hidden shadow-2xl grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1503951914875-452162b0f3f1?q=80&w=2070" 
                alt="Alex Finalizando" 
                class="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
            </div>
          </div>
        </div>

        <!-- Signature/Logo Floating -->
        <div class="absolute -bottom-6 -left-6 bg-premium-gold-500 p-6 shadow-2xl">
          <p class="text-premium-charcoal-900 font-serif font-black text-xl italic uppercase tracking-tighter">Alex Barbearia</p>
          <p class="text-premium-charcoal-900 text-[8px] font-bold uppercase tracking-[0.2em] opacity-80">Qualidade Inabalável</p>
        </div>
      </div>
    </div>
  </section>
</template>
