<template>
  <div class="min-h-screen bg-premium-charcoal-900 text-premium-cream-500 p-8 md:p-16 space-y-16">
    <!-- Header -->
    <header class="max-w-4xl mx-auto space-y-4">
      <h1 class="text-6xl md:text-8xl font-serif text-premium-gold-500 font-bold tracking-tighter">
        Premium<br/>Barber Shop
      </h1>
      <p class="text-xl md:text-2xl text-premium-cream-300/60 font-light max-w-xl">
        Design System & Brand Identity Guidelines Visualized.
      </p>
    </header>

    <!-- Colors Section -->
    <section class="max-w-6xl mx-auto space-y-8">
      <div class="flex items-center space-x-4">
        <h2 class="text-2xl font-bold uppercase tracking-widest text-premium-gold-400">01 Color Palette</h2>
        <div class="h-px bg-premium-gold-900/50 flex-grow"></div>
      </div>
      
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <!-- Gold Column -->
        <div class="space-y-4">
          <h3 class="font-bold text-premium-gold-500 uppercase tracking-tight">Luxury Gold</h3>
          <div class="space-y-2">
            <div class="group relative">
              <div class="h-32 w-full bg-premium-gold-500 rounded-xl shadow-2xl shadow-premium-gold-500/20"></div>
              <div class="mt-2 flex justify-between items-center text-xs">
                <span>Gold 500 (Primary)</span>
                <span class="font-mono">#D4AF37</span>
              </div>
            </div>
            <div class="grid grid-cols-5 gap-1">
              <div class="h-10 bg-premium-gold-300 rounded-md"></div>
              <div class="h-10 bg-premium-gold-400 rounded-md"></div>
              <div class="h-10 bg-premium-gold-500 rounded-md ring-2 ring-white"></div>
              <div class="h-10 bg-premium-gold-600 rounded-md"></div>
              <div class="h-10 bg-premium-gold-700 rounded-md"></div>
            </div>
          </div>
        </div>

        <!-- Charcoal Column -->
        <div class="space-y-4">
          <h3 class="font-bold text-premium-cream-100 uppercase tracking-tight">Charcoal Depth</h3>
          <div class="space-y-2">
            <div class="h-32 w-full bg-premium-charcoal-500 rounded-xl border border-white/10"></div>
            <div class="mt-2 flex justify-between items-center text-xs">
              <span>Charcoal 500</span>
              <span class="font-mono">#121212</span>
            </div>
            <div class="grid grid-cols-5 gap-1">
              <div class="h-10 bg-premium-charcoal-700 rounded-md"></div>
              <div class="h-10 bg-premium-charcoal-800 rounded-md"></div>
              <div class="h-10 bg-premium-charcoal-900 rounded-md ring-2 ring-white"></div>
              <div class="h-10 bg-premium-charcoal-400 rounded-md"></div>
              <div class="h-10 bg-premium-charcoal-300 rounded-md"></div>
            </div>
          </div>
        </div>

        <!-- Wood Column -->
        <div class="space-y-4">
          <h3 class="font-bold text-premium-wood-500 uppercase tracking-tight">Vintage Wood</h3>
          <div class="space-y-2">
            <div class="h-32 w-full bg-premium-wood-500 rounded-xl"></div>
            <div class="mt-2 flex justify-between items-center text-xs">
              <span>Wood 500</span>
              <span class="font-mono">#8B4513</span>
            </div>
            <div class="grid grid-cols-5 gap-1">
              <div class="h-10 bg-premium-wood-300 rounded-md"></div>
              <div class="h-10 bg-premium-wood-400 rounded-md"></div>
              <div class="h-10 bg-premium-wood-500 rounded-md ring-2 ring-white"></div>
              <div class="h-10 bg-premium-wood-600 rounded-md"></div>
              <div class="h-10 bg-premium-wood-700 rounded-md"></div>
            </div>
          </div>
        </div>

        <!-- Cream Column -->
        <div class="space-y-4">
          <h3 class="font-bold text-premium-cream-500 uppercase tracking-tight">Elegant Cream</h3>
          <div class="space-y-2">
            <div class="h-32 w-full bg-premium-cream-500 rounded-xl"></div>
            <div class="mt-2 flex justify-between items-center text-xs">
              <span>Cream 500</span>
              <span class="font-mono">#F5F5DC</span>
            </div>
            <div class="grid grid-cols-5 gap-1 text-black font-bold">
              <div class="h-10 bg-premium-cream-300 rounded-md"></div>
              <div class="h-10 bg-premium-cream-400 rounded-md"></div>
              <div class="h-10 bg-premium-cream-500 rounded-md ring-2 ring-white"></div>
              <div class="h-10 bg-premium-cream-600 rounded-md"></div>
              <div class="h-10 bg-premium-cream-700 rounded-md"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- UI Components Section -->
    <section class="max-w-6xl mx-auto space-y-12 pb-20">
      <div class="flex items-center space-x-4">
        <h2 class="text-2xl font-bold uppercase tracking-widest text-premium-gold-400">02 Interface Elements</h2>
        <div class="h-px bg-premium-gold-900/50 flex-grow"></div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-16">
        <!-- Buttons -->
        <div class="space-y-8">
          <h3 class="text-lg font-bold border-b border-white/10 pb-2">Action Elements</h3>
          <div class="flex flex-wrap gap-4">
            <button class="px-8 py-3 bg-premium-gold-500 text-premium-charcoal-950 font-bold uppercase tracking-widest rounded-none hover:bg-premium-gold-400 transition-all active:scale-95 duration-200">
              Agendar Agora
            </button>
            <button class="px-8 py-3 border-2 border-premium-gold-500 text-premium-gold-500 font-bold uppercase tracking-widest rounded-none hover:bg-premium-gold-500 hover:text-premium-charcoal-900 transition-all duration-300">
              Ver Serviços
            </button>
            <button class="px-8 py-3 bg-premium-charcoal-400 text-white font-bold uppercase tracking-widest rounded-none hover:bg-premium-charcoal-300 transition-all duration-300">
              Cancelar
            </button>
          </div>
        </div>

        <!-- Typography -->
        <div class="space-y-8">
          <h3 class="text-lg font-bold border-b border-white/10 pb-2">Typography</h3>
          <div class="space-y-4">
            <p class="text-5xl font-serif italic text-premium-gold-300">Class & Heritage</p>
            <p class="text-xl font-light leading-relaxed text-premium-cream-400">
              Experience the art of traditional grooming combined with modern luxury. Each cut is a masterpiece crafted for the modern gentleman.
            </p>
          </div>
        </div>
      </div>

      <!-- Live Card Sample -->
      <div class="mt-8">
        <h3 class="text-lg font-bold border-b border-white/10 pb-4 mb-8 text-center uppercase tracking-widest">Premium Service Card Preview</h3>
        <div class="max-w-md mx-auto relative group">
          <div class="absolute -inset-1 bg-gradient-to-r from-premium-gold-600 to-premium-wood-600 rounded-none blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div class="relative bg-premium-charcoal-800 border border-premium-gold-900/50 p-8">
            <div class="flex justify-between items-start mb-6">
              <div>
                <h4 class="text-3xl font-serif text-premium-gold-500">The Royal Cut</h4>
                <p class="text-premium-cream-400 text-sm italic">Haircut + Beard Trim + Hot Towel</p>
              </div>
              <span class="text-2xl font-bold text-premium-gold-300">$85</span>
            </div>
            <p class="text-premium-cream-500/70 text-sm mb-8 leading-relaxed">
              Our signature service including a personalized consultation, precision cut, beard sculpting, and a traditional straight razor finish.
            </p>
            <button class="w-full py-4 bg-premium-gold-500 text-premium-charcoal-950 font-bold uppercase tracking-[0.2em] transition-all hover:tracking-[0.3em]">
              Reservar Horário
            </button>
          </div>
        </div>
      </div>

      <!-- Global Components Showcase -->
      <div class="mt-24 space-y-12">
        <div class="flex items-center space-x-4">
          <h2 class="text-2xl font-bold uppercase tracking-widest text-premium-gold-400">03 Global Components</h2>
          <div class="h-px bg-premium-gold-900/50 flex-grow"></div>
        </div>

        <div class="space-y-16">
          <div class="space-y-4">
            <h3 class="text-sm font-bold text-premium-cream-300 uppercase tracking-[0.2em]">Header (Sticky/Glass)</h3>
            <div class="relative h-64 border border-white/10 rounded-xl overflow-hidden bg-premium-charcoal-800">
               <TheHeader class="!absolute !top-0" />
               <div class="flex items-center justify-center h-full pt-16">
                  <p class="text-premium-cream-100/20 text-xs italic">O Header é fixo no topo real da página.</p>
               </div>
            </div>
          </div>

          <div class="space-y-4">
            <h3 class="text-sm font-bold text-premium-cream-300 uppercase tracking-[0.2em]">Footer (Full Width)</h3>
            <div class="border border-white/10 rounded-xl overflow-hidden scale-90 origin-top">
               <TheFooter />
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Navigation Back -->
    <div class="fixed bottom-8 right-8">
      <NuxtLink to="/" class="p-4 bg-premium-gold-500 text-premium-charcoal-900 rounded-full shadow-2xl hover:scale-110 transition-transform">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      </NuxtLink>
    </div>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,800;1,400&family=Outfit:wght@200;300;400;600;700&display=swap');

body {
  font-family: 'Outfit', sans-serif;
  background-color: #000;
}
</style>
