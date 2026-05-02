<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isScrolled = ref(false)
const isMobileMenuOpen = ref(false)

const navLinks = [
  { name: 'Home', to: '/' },
  { name: 'Contact', to: '/contact' },
]

function handleScroll() {
  isScrolled.value = window.scrollY > 50
}

function toggleMobileMenu() {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

function closeMobileMenu() {
  isMobileMenuOpen.value = false
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<template>
  <header
    class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
    :class="isScrolled ? 'bg-charcoal-900/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'"
  >
    <nav class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-20">
        <!-- Logo -->
        <NuxtLink to="/" class="flex items-center gap-3" @click="closeMobileMenu">
          <span class="text-2xl font-heading font-semibold text-white tracking-wide">
            Handpans Brisbane
          </span>
        </NuxtLink>

        <!-- Desktop Nav -->
        <div class="hidden md:flex items-center gap-8">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.to"
            :to="link.to"
            class="text-white/80 hover:text-gold-400 transition-colors duration-200 text-sm font-medium tracking-wide uppercase"
            active-class="!text-gold-400"
          >
            {{ link.name }}
          </NuxtLink>
          <NuxtLink
            to="/contact"
            class="bg-gold-500 hover:bg-gold-600 text-white px-6 py-2.5 rounded-sm text-sm font-medium tracking-wide uppercase transition-colors duration-200"
          >
            Get In Touch
          </NuxtLink>
        </div>

        <!-- Mobile Hamburger -->
        <button
          class="md:hidden text-white p-2"
          :aria-expanded="isMobileMenuOpen"
          aria-label="Toggle navigation menu"
          @click="toggleMobileMenu"
        >
          <svg v-if="!isMobileMenuOpen" class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
          <svg v-else class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <!-- Mobile Menu -->
      <Transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="isMobileMenuOpen" class="md:hidden bg-charcoal-900/95 backdrop-blur-sm pb-6">
          <div class="flex flex-col gap-4 px-4">
            <NuxtLink
              v-for="link in navLinks"
              :key="link.to"
              :to="link.to"
              class="text-white/80 hover:text-gold-400 transition-colors py-2 text-sm font-medium tracking-wide uppercase"
              active-class="!text-gold-400"
              @click="closeMobileMenu"
            >
              {{ link.name }}
            </NuxtLink>
            <NuxtLink
              to="/contact"
              class="bg-gold-500 hover:bg-gold-600 text-white px-6 py-2.5 rounded-sm text-sm font-medium tracking-wide uppercase transition-colors text-center mt-2"
              @click="closeMobileMenu"
            >
              Get In Touch
            </NuxtLink>
          </div>
        </div>
      </Transition>
    </nav>
  </header>
</template>
