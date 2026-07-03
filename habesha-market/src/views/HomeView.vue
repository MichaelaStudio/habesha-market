<template>
  <div class="home-page bg-white">
    <!-- SECTION 1: HERO (Apple Cinematic) -->
    <section id="home" class="relative h-screen min-h-[700px] w-full bg-black overflow-hidden flex flex-col justify-center items-center text-center">
      <!-- Background Video/Image (Using a high quality placeholder for cinematic feel) -->
      <div class="absolute inset-0 z-0 opacity-60">
        <img :src="getImagePath('https://loremflickr.com/1920/1080/ethiopia,culture?lock=10')" alt="Habesha Heritage" class="w-full h-full object-cover object-center" />
      </div>
      
      <!-- Gradient Overlay -->
      <div class="absolute inset-0 z-10 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

      <!-- Hero Content -->
      <div class="relative z-20 max-w-5xl mx-auto px-6 mt-20">
        <h1 class="text-6xl md:text-8xl font-extrabold text-white tracking-tight leading-[1.1] mb-6">
          Profoundly <br />
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-400 to-amber-700">Habesha.</span>
        </h1>
        <p class="text-xl md:text-3xl text-gray-300 font-medium tracking-wide mb-10 max-w-3xl mx-auto">
          The ultimate marketplace for premium Ethiopian heritage, modern electronics, and luxury fashion.
        </p>
        <div class="flex flex-col sm:flex-row items-center justify-center gap-6">
          <router-link :to="{ path: '/', hash: '#products' }" class="px-8 py-4 bg-white text-black text-lg font-semibold rounded-full hover:scale-105 transition-transform duration-300">
            Shop the Collection
          </router-link>
          <router-link :to="{ path: '/', hash: '#featured' }" class="px-8 py-4 bg-transparent border border-white text-white text-lg font-semibold rounded-full hover:bg-white/10 transition-colors duration-300 flex items-center gap-2">
            Explore Features
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="w-5 h-5"><path stroke-linecap="round" stroke-linejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" /></svg>
          </router-link>
        </div>
      </div>
    </section>

    <!-- SECTION 2: FEATURED (Bento Box) -->
    <section id="featured" class="py-24 bg-[#f5f5f7] px-6 lg:px-12">
      <div class="max-w-[1400px] mx-auto">
        <h2 class="text-4xl md:text-5xl font-bold text-gray-900 mb-12 tracking-tight text-center md:text-left">The latest. <span class="text-gray-500">Take a look at what's new.</span></h2>
        
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[400px]">
          
          <!-- Bento Item 1: Large -->
          <router-link :to="{ path: '/', query: { category: 'ethiopian' }, hash: '#products' }" class="group relative md:col-span-2 lg:col-span-2 rounded-[2rem] overflow-hidden bg-black flex flex-col justify-end p-10 hover:shadow-2xl transition-all duration-500">
            <img src="https://loremflickr.com/1200/800/ethiopia,coffee?lock=20" class="absolute inset-0 w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-700" alt="Coffee" />
            <div class="relative z-10">
              <h3 class="text-white text-3xl font-bold mb-2">Premium Coffee.</h3>
              <p class="text-gray-200 text-lg">Rich, organic, straight from the highlands.</p>
            </div>
          </router-link>

          <!-- Bento Item 2: Medium -->
          <router-link :to="{ path: '/', query: { category: 'electronics' }, hash: '#products' }" class="group relative rounded-[2rem] overflow-hidden bg-white p-10 flex flex-col items-center text-center justify-start hover:shadow-2xl transition-all duration-500">
            <h3 class="text-black text-2xl font-bold mb-2 z-10">Pro Tech.</h3>
            <p class="text-gray-500 text-base z-10">Powering your daily life.</p>
            <img src="https://loremflickr.com/600/600/laptop?lock=30" class="absolute bottom-0 w-[80%] object-contain group-hover:-translate-y-4 transition-transform duration-700" alt="Electronics" />
          </router-link>

          <!-- Bento Item 3: Medium -->
          <router-link :to="{ path: '/', query: { category: 'fashion' }, hash: '#products' }" class="group relative rounded-[2rem] overflow-hidden bg-amber-500 p-10 flex flex-col items-start justify-start hover:shadow-2xl transition-all duration-500">
            <h3 class="text-black text-2xl font-bold mb-2 z-10">Timeless Style.</h3>
            <p class="text-black/80 text-base z-10 mb-8">Modern fits with heritage.</p>
            <img src="https://loremflickr.com/600/600/fashion,shoes?lock=40" class="absolute -right-10 -bottom-10 w-full object-cover group-hover:scale-110 transition-transform duration-700 rounded-tl-3xl shadow-2xl" alt="Fashion" />
          </router-link>

          <!-- Bento Item 4: Large Horizontal -->
          <router-link :to="{ path: '/', query: { category: 'ethiopian' }, hash: '#products' }" class="group relative md:col-span-2 rounded-[2rem] overflow-hidden bg-gray-900 p-10 flex items-center justify-between hover:shadow-2xl transition-all duration-500">
            <img src="https://loremflickr.com/1000/600/ethiopia,dress?lock=50" class="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-60 transition-opacity duration-700" alt="Traditional" />
            <div class="relative z-10 max-w-sm">
              <h3 class="text-white text-4xl font-bold mb-4">Habesha Kemis.</h3>
              <p class="text-gray-300 text-lg">Handwoven perfection for your special day.</p>
            </div>
          </router-link>

        </div>
      </div>
    </section>

    <!-- SECTION 3: PRODUCTS (Amazon Hybrid) -->
    <section id="products" class="scroll-mt-20 border-t border-gray-200">
      <ProductsView />
    </section>

    <!-- SECTION 4: CONTACT & FOOTER -->
    <section id="contact" class="scroll-mt-20 flex flex-col justify-between">
      <ContactView />
    </section>
  </div>
</template>

<script setup>
import ProductsView from './ProductsView.vue';
import ContactView from './ContactView.vue';

const getImagePath = (path) => path;
</script>

<style scoped>
html {
  scroll-behavior: smooth;
}
</style>