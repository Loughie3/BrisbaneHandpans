<template>
  <section class="py-24 bg-cream">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <!-- Text Content -->
        <div>
          <SharedSectionHeading
            title="The Art of the Handpan"
            subtitle="A journey into sound and serenity"
            align="left"
          />
          <article class="prose prose-lg text-charcoal-600 leading-relaxed space-y-4">
            <p>
              The handpan is a mesmerising steel instrument that produces hauntingly
              beautiful, melodic tones. Born from the Swiss Hang drum tradition,
              each handpan is meticulously hand-tuned to create a unique voice that
              resonates with both player and listener.
            </p>
            <p>
              Whether you're a seasoned musician or a complete beginner, the handpan
              invites you into a meditative experience. Its intuitive layout means
              you can create beautiful music from your very first touch — no musical
              training required.
            </p>
            <p>
              Based in Brisbane, we are passionate about connecting people with
              these extraordinary instruments. Every handpan in our collection is
              selected for its tonal quality, sustain, and craftsmanship.
            </p>
          </article>
        </div>

        <!-- Image Placeholder -->
        <div class="relative">
          <div class="aspect-[4/5] rounded-sm bg-sand-200 overflow-hidden">
            <div class="absolute inset-0 flex items-center justify-center text-charcoal-400">
              <!-- Decorative handpan illustration placeholder -->
              <svg class="w-32 h-32 opacity-30" viewBox="0 0 100 100" fill="currentColor">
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
          </div>
          <!-- Decorative accent -->
          <div class="absolute -bottom-4 -right-4 w-full h-full border-2 border-gold-400/20 rounded-sm -z-10" />
        </div>
      </div>
    </div>
  </section>
</template>
