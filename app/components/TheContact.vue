<template>
  <section id="contato" class="bg-premium-charcoal-950 py-24 relative overflow-hidden">
    <!-- Decorações de Fundo -->
    <div class="absolute inset-0 pointer-events-none">
      <div class="absolute top-1/2 right-0 w-1/3 h-1/2 bg-premium-gold-500/5 blur-[120px]"></div>
      <div class="absolute bottom-0 left-0 w-1/4 h-1/2 bg-premium-wood-500/5 blur-[100px]"></div>
    </div>

    <div class="max-w-7xl mx-auto px-6 relative z-10">
      <!-- Layout Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-start mb-20">
        
        <!-- Left: Form -->
        <div class="bg-white/5 border border-white/10 p-8 md:p-12 space-y-8 backdrop-blur-sm">
          <div class="space-y-4">
            <h3 class="text-3xl font-serif font-bold text-premium-cream-100 italic">Envie uma Mensagem</h3>
            <p class="text-premium-cream-400 font-light italic text-sm">Preencha o formulário abaixo e entraremos em contato o mais breve possível.</p>
          </div>

          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div class="space-y-2">
              <label class="text-[10px] uppercase tracking-[0.3em] text-premium-gold-500 font-bold">Nome Completo</label>
              <input 
                type="text" 
                placeholder="Ex: Carlos Silva"
                class="w-full bg-premium-charcoal-900 border border-white/10 py-4 px-6 text-premium-cream-100 placeholder:text-white/20 focus:border-premium-gold-500/50 focus:outline-none transition-colors italic"
              />
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div class="space-y-2">
                <label class="text-[10px] uppercase tracking-[0.3em] text-premium-gold-500 font-bold">WhatsApp / Telefone</label>
                <input 
                  type="tel" 
                  placeholder="(00) 00000-0000"
                  class="w-full bg-premium-charcoal-900 border border-white/10 py-4 px-6 text-premium-cream-100 placeholder:text-white/20 focus:border-premium-gold-500/50 focus:outline-none transition-colors italic"
                />
              </div>
              <div class="space-y-2">
                <label class="text-[10px] uppercase tracking-[0.3em] text-premium-gold-500 font-bold">Serviço de Interesse</label>
                <select class="w-full bg-premium-charcoal-900 border border-white/10 py-4 px-6 text-premium-cream-100 focus:border-premium-gold-500/50 focus:outline-none transition-colors italic appearance-none">
                  <option>Corte de Cabelo</option>
                  <option>Barba Profissional</option>
                  <option>Combo Royal</option>
                  <option>Pigmentação</option>
                </select>
              </div>
            </div>

            <div class="space-y-2">
              <label class="text-[10px] uppercase tracking-[0.3em] text-premium-gold-500 font-bold">Sua Mensagem</label>
              <textarea 
                rows="4"
                placeholder="Como podemos te ajudar?"
                class="w-full bg-premium-charcoal-900 border border-white/10 py-4 px-6 text-premium-cream-100 placeholder:text-white/20 focus:border-premium-gold-500/50 focus:outline-none transition-colors italic resize-none"
              ></textarea>
            </div>

            <button class="w-full bg-premium-gold-500 text-premium-charcoal-900 py-5 font-bold uppercase tracking-[0.2em] hover:bg-premium-gold-400 transition-all active:scale-[0.98] shadow-2xl shadow-premium-gold-500/20">
              Enviar Mensagem agora
            </button>
          </form>
        </div>

        <!-- Right: Content & Info -->
        <div class="space-y-12">
          <div class="space-y-6">
            <span class="text-premium-gold-500 font-bold uppercase tracking-[0.4em] text-xs">Onde a Mágica Acontece</span>
            <h2 class="text-5xl md:text-7xl font-serif font-black text-premium-cream-100 italic">Contato</h2>
            <p class="text-premium-cream-400 text-lg leading-relaxed font-light italic">
              Estamos localizados no coração da cidade, prontos para oferecer o melhor atendimento. Venha nos visitar ou agende pelo WhatsApp.
            </p>
          </div>

          <div class="space-y-8">
            <div class="flex items-start space-x-6 group">
              <div class="w-12 h-12 border border-premium-gold-500/30 flex items-center justify-center text-premium-gold-500 group-hover:bg-premium-gold-500 group-hover:text-premium-charcoal-900 transition-all duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h4 class="text-premium-cream-100 font-bold uppercase tracking-widest text-xs mb-1">Nosso Endereço</h4>
                <p class="text-premium-cream-400 font-light italic">Av. Principal das Barbas, 123 - Centro<br/>Alex Town - AT</p>
              </div>
            </div>

            <div class="flex items-start space-x-6 group">
              <div class="w-12 h-12 border border-premium-gold-500/30 flex items-center justify-center text-premium-gold-500 group-hover:bg-premium-gold-500 group-hover:text-premium-charcoal-900 transition-all duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h4 class="text-premium-cream-100 font-bold uppercase tracking-widest text-xs mb-1">Horário de Atendimento</h4>
                <p class="text-premium-cream-400 font-light italic">Ter - Sex: 09:00 - 20:00<br/>Sáb: 08:00 - 18:00</p>
              </div>
            </div>
          </div>

          <div class="pt-8 border-t border-white/5 space-y-6">
            <p class="text-premium-gold-500 font-bold uppercase tracking-[0.2em] text-[10px]">Prefere Agilidade?</p>
            <a 
              href="https://wa.me/5500000000000" 
              target="_blank"
              class="inline-flex items-center text-premium-cream-100 hover:text-premium-gold-500 transition-colors group"
            >
              <div class="w-14 h-14 bg-green-500/10 rounded-full flex items-center justify-center mr-6 group-hover:bg-green-500 transition-all duration-500">
                <svg xmlns="http://www.w3.org/2000/svg" class="w-7 h-7 text-green-500 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.599-3.835c1.406.836 2.965 1.277 4.557 1.277 5.038 0 9.138-4.101 9.14-9.141.002-2.441-.951-4.736-2.684-6.469-1.731-1.733-4.027-2.688-6.471-2.689-5.039 0-9.138 4.101-9.14 9.141-.001 1.696.467 3.348 1.355 4.793l-1.03 3.763 3.844-1.008zm11.367-6.013c-.3-.15-1.771-.875-2.046-.975-.276-.1-.476-.15-.676.15s-.776.975-.951 1.175-.35.225-.65.075c-.3-.15-1.265-.467-2.41-1.485-.89-.794-1.49-1.773-1.665-2.073s-.019-.463.13-.611c.134-.133.3-.35.45-.525.15-.175.2-.3.3-.5s.05-.375-.025-.525-.676-1.625-.926-2.225c-.244-.585-.491-.505-.676-.514-.175-.008-.375-.01-.575-.01s-.525.075-.8.375c-.275.3-1.05 1.025-1.05 2.5s1.075 2.9 1.225 3.1c.15.2 2.116 3.231 5.126 4.534.716.311 1.275.497 1.711.636.72.229 1.375.196 1.892.119.576-.085 1.771-.725 2.021-1.425s.25-1.3.175-1.425-.275-.225-.575-.375z"/>
                </svg>
              </div>
              <div>
                <p class="text-xs font-bold uppercase tracking-widest flex items-center">Chamar no WhatsApp direto <span class="ml-3 group-hover:translate-x-2 transition-transform">&rarr;</span></p>
                <p class="text-[10px] uppercase text-premium-gold-500/50 mt-1">Resposta em menos de 10 minutos</p>
              </div>
            </a>
          </div>
        </div>
      </div>

      <!-- Bottom: Map -->
      <div class="relative w-full aspect-video md:aspect-[21/9] bg-premium-charcoal-900 border border-white/5 grayscale saturate-50 contrast-125 opacity-70 hover:opacity-100 hover:grayscale-0 transition-all duration-1000 overflow-hidden">
        <iframe 
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14620.000000000002!2d-46.6333!3d-23.5505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDMzJzAxLjgiUyA0NsKwMzgnMDAuMCJX!5e0!3m2!1spt-BR!2sbr!4v1620000000000!5m2!1spt-BR!2sbr" 
          width="100%" 
          height="100%" 
          style="border:0;" 
          allowfullscreen="" 
          loading="lazy"
        ></iframe>
        <!-- Map Overlay Frame -->
        <div class="absolute inset-0 border-[24px] border-premium-charcoal-950 pointer-events-none origin-center scale-105"></div>
      </div>
    </div>
  </section>
</template>

<script setup>
const handleSubmit = () => {
  // Simulação de envio
  alert('Mensagem enviada com sucesso! Alex entrará em contato em breve.')
}
</script>
