<template>
  <section class="relative min-h-screen flex items-center justify-center overflow-hidden">
    <!-- Background -->
    <div class="absolute inset-0 bg-charcoal-900">
      <!-- Gradient overlay for elegance -->
      <div class="absolute inset-0 bg-gradient-to-b from-charcoal-900/60 via-charcoal-900/40 to-charcoal-900/80" />
      <!-- Decorative radial glow -->
      <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-gold-500/5 blur-3xl" />
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <!-- Decorative line -->
      <div class="w-12 h-px bg-gold-400 mx-auto mb-8" />

      <h1 class="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold text-white tracking-tight leading-tight">
        Handcrafted Handpans
        <span class="block text-gold-400 mt-2">in Brisbane</span>
      </h1>

      <p class="mt-6 text-lg sm:text-xl text-charcoal-300 max-w-2xl mx-auto leading-relaxed">
        Discover the sound that moves your soul. Premium steel instruments crafted with passion, played with purpose.
      </p>

      <div class="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <SharedBaseButton to="#featured" size="lg" variant="primary">
          Explore Our Collection
        </SharedBaseButton>
        <SharedBaseButton to="/contact" size="lg" variant="outline">
          Get In Touch
        </SharedBaseButton>
      </div>

      <!-- Scroll indicator -->
      <div class="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg class="w-6 h-6 text-gold-400/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </div>
  </section>
</template>
