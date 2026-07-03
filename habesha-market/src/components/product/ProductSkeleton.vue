<template>
  <div 
    class="bg-white rounded-2xl md:rounded-3xl border border-gray-100 overflow-hidden"
    :class="[
      viewMode === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col'
    ]"
  >
    <!-- Image Skeleton -->
    <div 
      class="bg-gray-100 shrink-0 animate-pulse"
      :class="[
        viewMode === 'list' ? 'w-full sm:w-64 h-64 sm:h-full' : 'w-full aspect-[4/5]'
      ]"
    ></div>

    <!-- Content Skeleton -->
    <div 
      class="p-6 flex flex-col justify-between flex-1"
      :class="[ viewMode === 'list' ? 'justify-center' : '' ]"
    >
      <div>
        <div class="flex items-center justify-between mb-3">
          <div class="h-3 w-16 bg-gray-200 rounded animate-pulse"></div>
          <div class="h-3 w-12 bg-gray-200 rounded animate-pulse"></div>
        </div>
        
        <div class="h-6 w-3/4 bg-gray-200 rounded animate-pulse mb-3"></div>
        
        <div v-if="viewMode === 'list'" class="space-y-2 mt-4">
          <div class="h-4 w-full bg-gray-100 rounded animate-pulse"></div>
          <div class="h-4 w-5/6 bg-gray-100 rounded animate-pulse"></div>
        </div>
      </div>

      <div class="mt-6 flex items-end justify-between">
        <div>
          <div class="h-3 w-10 bg-gray-200 rounded animate-pulse mb-2"></div>
          <div class="h-6 w-24 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div class="w-12 h-12 bg-gray-200 rounded-2xl animate-pulse"></div>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  viewMode: {
    type: String,
    default: 'grid'
  }
})
</script>
