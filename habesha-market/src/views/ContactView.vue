<template>
  <div class="bg-[#f5f5f7] min-h-screen py-12">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        
        <!-- Contact Info Card -->
        <div class="bg-white rounded-[28px] p-10 shadow-[0_20px_40px_rgba(0,0,0,0.04)] border border-gray-100">
          <span class="inline-block text-xs font-bold tracking-[0.2em] uppercase text-black mb-4">Get in touch</span>
          <h1 class="text-4xl md:text-5xl font-bold text-gray-900 mb-6 tracking-tight">Contact Habesha Market.</h1>
          <p class="text-lg text-gray-500 mb-10 leading-relaxed">
            Have questions about your order, products, or collaboration? Drop us a message and we will respond quickly.
          </p>

          <div class="space-y-8">
            <div>
              <strong class="block text-sm text-gray-900 mb-1">Email</strong>
              <a href="mailto:michaelamasresha6@gmail.com" class="text-gray-500 hover:text-black transition-colors">michaelamasresha6@gmail.com</a>
            </div>
            <div>
              <strong class="block text-sm text-gray-900 mb-1">Phone</strong>
              <a href="tel:+251912345678" class="text-gray-500 hover:text-black transition-colors">+251 912 345 678</a>
            </div>
            <div>
              <strong class="block text-sm text-gray-900 mb-1">Location</strong>
              <p class="text-gray-500">Addis Ababa, Ethiopia</p>
            </div>
          </div>
        </div>

        <!-- Contact Form Card -->
        <div class="bg-black rounded-[28px] p-10 shadow-[0_30px_60px_rgba(0,0,0,0.12)] text-white">
          <h2 class="text-2xl font-bold mb-8">Send a message</h2>
          <form class="space-y-6">
            <div>
              <label for="name" class="block text-sm font-medium text-gray-300 mb-2">Name</label>
              <input 
                id="name" 
                type="text" 
                placeholder="Your name" 
                class="w-full bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-colors"
              />
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input 
                id="email" 
                type="email" 
                placeholder="you@example.com" 
                class="w-full bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-colors"
              />
            </div>

            <div>
              <label for="message" class="block text-sm font-medium text-gray-300 mb-2">Message</label>
              <textarea 
                id="message" 
                rows="5" 
                placeholder="How can we help you?"
                class="w-full bg-[#1a1a1a] border border-gray-800 rounded-xl px-4 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-gray-500 focus:ring-1 focus:ring-gray-500 transition-colors resize-none"
              ></textarea>
            </div>

            <button 
              type="button" 
              class="w-full bg-white text-black font-semibold rounded-full py-4 mt-4 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-black focus:ring-white"
            >
              Send Message
            </button>
          </form>
        </div>
        
      </div>
    </div>
  </div>
</template>
