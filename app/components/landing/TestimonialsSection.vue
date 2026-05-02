<script setup lang="ts">
const testimonials = [
  {
    quote: 'The moment I played my first note, I knew this was the instrument I had been searching for. The team helped me find the perfect scale for my style.',
    author: 'Sarah M.',
    location: 'West End, Brisbane',
    rating: 5,
  },
  {
    quote: 'Incredible quality and such a personal experience. Being able to try different handpans in the showroom made all the difference in my decision.',
    author: 'James T.',
    location: 'New Farm, Brisbane',
    rating: 5,
  },
  {
    quote: 'I bought my handpan as a complete beginner and within days I was playing songs that moved people to tears. Best purchase I have ever made.',
    author: 'Michelle K.',
    location: 'Paddington, Brisbane',
    rating: 5,
  },
]
</script>

<template>
  <section class="py-24 bg-sand-50">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SharedSectionHeading
        title="What Our Customers Say"
        subtitle="Hear from handpan players across Brisbane"
      />

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <LandingTestimonialCard
          v-for="testimonial in testimonials"
          :key="testimonial.author"
          v-bind="testimonial"
        />
      </div>
    </div>
  </section>
</template>
