<script setup lang="ts">
defineProps<{
  name: string
  scale: string
  notes: number
  priceRange: string
  description: string
}>()
</script>

<template>
  <article class="group bg-warm-white rounded-sm overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
    <!-- Image Placeholder -->
    <div class="aspect-square bg-sand-100 relative overflow-hidden">
      <div class="absolute inset-0 flex items-center justify-center">
        <svg class="w-24 h-24 text-charcoal-300/30" viewBox="0 0 100 100" fill="currentColor">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" stroke-width="2" />
          <circle cx="50" cy="50" r="15" fill="none" stroke="currentColor" stroke-width="2" />
          <circle cx="50" cy="25" r="6" fill="none" stroke="currentColor" stroke-width="1.5" />
          <circle cx="71" cy="33" r="6" fill="none" stroke="currentColor" stroke-width="1.5" />
          <circle cx="75" cy="55" r="6" fill="none" stroke="currentColor" stroke-width="1.5" />
          <circle cx="65" cy="73" r="6" fill="none" stroke="currentColor" stroke-width="1.5" />
          <circle cx="35" cy="73" r="6" fill="none" stroke="currentColor" stroke-width="1.5" />
          <circle cx="25" cy="55" r="6" fill="none" stroke="currentColor" stroke-width="1.5" />
          <circle cx="29" cy="33" r="6" fill="none" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </div>
      <!-- Hover overlay -->
      <div class="absolute inset-0 bg-charcoal-900/0 group-hover:bg-charcoal-900/20 transition-all duration-300" />
    </div>

    <!-- Info -->
    <div class="p-6">
      <h3 class="font-heading text-xl font-semibold text-charcoal-900">{{ name }}</h3>
      <p class="text-gold-500 text-sm font-medium mt-1">{{ scale }}</p>
      <p class="text-charcoal-500 text-sm mt-3 leading-relaxed">{{ description }}</p>
      <div class="flex items-center justify-between mt-4 pt-4 border-t border-sand-200">
        <span class="text-xs text-charcoal-400 uppercase tracking-wide">{{ notes }} Notes</span>
        <span class="text-gold-600 font-semibold">{{ priceRange }}</span>
      </div>
    </div>
  </article>
</template>
