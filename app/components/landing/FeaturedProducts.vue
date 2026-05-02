<script setup lang="ts">
const products = [
  {
    name: 'Celestial',
    scale: 'D Celtic Minor',
    notes: 9,
    priceRange: '$1,800 - $2,200',
    description: 'A warm, inviting scale perfect for beginners. Rich overtones and easy playability.',
  },
  {
    name: 'Mystic',
    scale: 'D Kurd',
    notes: 10,
    priceRange: '$2,200 - $2,800',
    description: 'The most popular handpan scale worldwide. Deep, meditative tones with endless expression.',
  },
  {
    name: 'Horizon',
    scale: 'C# Annaziska',
    notes: 11,
    priceRange: '$2,800 - $3,400',
    description: 'An exotic, evocative scale with Middle Eastern influences. For the adventurous player.',
  },
]
</script>

<template>
  <section id="featured" class="py-24 bg-sand-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SharedSectionHeading
        title="Our Collection"
        subtitle="Each handpan is carefully selected for its tonal quality, sustain, and craftsmanship"
      />

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <LandingProductCard
          v-for="product in products"
          :key="product.name"
          v-bind="product"
        />
      </div>

      <div class="text-center mt-12">
        <SharedBaseButton to="/contact" variant="primary" size="md">
          Enquire About Our Handpans
        </SharedBaseButton>
      </div>
    </div>
  </section>
</template>
