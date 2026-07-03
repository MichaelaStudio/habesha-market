<template>
  <footer class="bg-black text-white pt-16 pb-8 mt-auto">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
        
        <!-- Brand Info -->
        <div>
          <h3 class="text-xl font-bold mb-4 tracking-tight">Habesha Market.</h3>
          <p class="text-gray-400 max-w-xs leading-relaxed">
            Premium Ethiopian marketplace for authentic fashion, organic coffee, cultural gifts, and electronics.
          </p>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-6">Quick Links</h3>
          <nav class="flex flex-col space-y-4">
            <router-link to="/" class="text-gray-300 hover:text-white transition-colors">Home</router-link>
            <router-link to="/products" class="text-gray-300 hover:text-white transition-colors">Shop</router-link>
            <router-link to="/contact" class="text-gray-300 hover:text-white transition-colors">Contact</router-link>
          </nav>
        </div>

        <!-- Contact Info -->
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-6">Contact Us</h3>
          <div class="space-y-4 text-gray-300">
            <p>
              <a href="mailto:michaelamasresha6@gmail.com" class="hover:text-white transition-colors">michaelamasresha6@gmail.com</a>
            </p>
            <p>
              <a href="tel:+251912345678" class="hover:text-white transition-colors">+251 912 345 678</a>
            </p>
            <p>Addis Ababa, Ethiopia</p>
          </div>
        </div>
      </div>

      <!-- Bottom Bar -->
      <div class="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
        <p>&copy; {{ new Date().getFullYear() }} Habesha Market. All rights reserved.</p>
        <div class="flex space-x-6">
          <a href="#" class="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" class="hover:text-white transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
</template>