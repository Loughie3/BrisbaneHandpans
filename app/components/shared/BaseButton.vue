<script setup lang="ts">
defineProps<{
  variant?: 'primary' | 'secondary' | 'outline'
  size?: 'sm' | 'md' | 'lg'
  to?: string
  href?: string
}>()

const variantClasses = {
  primary: 'bg-gold-500 hover:bg-gold-600 text-white',
  secondary: 'bg-charcoal-800 hover:bg-charcoal-700 text-white',
  outline: 'border-2 border-gold-500 text-gold-500 hover:bg-gold-500 hover:text-white',
}

const sizeClasses = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-6 py-3 text-sm',
  lg: 'px-8 py-4 text-base',
}
</script>

<template>
  <NuxtLink
    v-if="to"
    :to="to"
    class="inline-block font-medium tracking-wide uppercase transition-all duration-200 rounded-sm"
    :class="[variantClasses[variant || 'primary'], sizeClasses[size || 'md']]"
  >
    <slot />
  </NuxtLink>
  <a
    v-else-if="href"
    :href="href"
    class="inline-block font-medium tracking-wide uppercase transition-all duration-200 rounded-sm"
    :class="[variantClasses[variant || 'primary'], sizeClasses[size || 'md']]"
  >
    <slot />
  </a>
  <button
    v-else
    class="inline-block font-medium tracking-wide uppercase transition-all duration-200 rounded-sm"
    :class="[variantClasses[variant || 'primary'], sizeClasses[size || 'md']]"
  >
    <slot />
  </button>
</template>
