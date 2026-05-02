<script setup lang="ts">
defineProps<{
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  light?: boolean
}>()
</script>

<template>
  <div :class="align === 'left' ? 'text-left' : 'text-center'" class="mb-12">
    <h2
      class="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight"
      :class="light ? 'text-white' : 'text-charcoal-900'"
    >
      {{ title }}
    </h2>
    <div class="mt-3 w-16 h-0.5 bg-gold-500" :class="align === 'left' ? '' : 'mx-auto'" />
    <p
      v-if="subtitle"
      class="mt-4 text-lg max-w-2xl"
      :class="[
        align === 'left' ? '' : 'mx-auto',
        light ? 'text-charcoal-300' : 'text-charcoal-500'
      ]"
    >
      {{ subtitle }}
    </p>
  </div>
</template>
