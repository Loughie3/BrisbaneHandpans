<script setup lang="ts">
defineProps<{
  quote: string
  author: string
  location: string
  rating: number
}>()
</script>

<template>
  <blockquote class="bg-warm-white p-8 rounded-sm shadow-sm">
    <!-- Stars -->
    <div class="flex gap-1 mb-4">
      <svg
        v-for="i in 5"
        :key="i"
        class="w-4 h-4"
        :class="i <= rating ? 'text-gold-400' : 'text-charcoal-200'"
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    </div>

    <p class="text-charcoal-600 leading-relaxed italic">"{{ quote }}"</p>

    <footer class="mt-6 flex items-center gap-3">
      <div class="w-10 h-10 rounded-full bg-gold-100 flex items-center justify-center">
        <span class="text-gold-600 font-semibold text-sm">{{ author.charAt(0) }}</span>
      </div>
      <div>
        <cite class="not-italic font-medium text-charcoal-900 text-sm">{{ author }}</cite>
        <p class="text-charcoal-400 text-xs">{{ location }}</p>
      </div>
    </footer>
  </blockquote>
</template>
