<template>
  <section class="py-24 bg-charcoal-900 relative overflow-hidden">
    <!-- Decorative glow -->
    <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gold-500/5 blur-3xl" />

    <div class="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <h2 class="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-white tracking-tight">
        Ready to Find Your
        <span class="text-gold-400">Handpan?</span>
      </h2>
      <p class="mt-6 text-charcoal-300 text-lg leading-relaxed">
        Whether you're a curious beginner or a seasoned player looking for your next instrument, we're here to help. Book a showroom visit or get in touch today.
      </p>
      <div class="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <SharedBaseButton to="/contact" size="lg" variant="primary">
          Contact Us Today
        </SharedBaseButton>
        <SharedBaseButton to="/contact" size="lg" variant="outline">
          Book a Showroom Visit
        </SharedBaseButton>
      </div>
    </div>
  </section>
</template>
