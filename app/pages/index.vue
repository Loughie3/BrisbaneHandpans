<script setup lang="ts">
useSeoMeta({
  title: 'Handpans Brisbane | Buy Handcrafted Handpans in Australia',
  description: 'Discover handcrafted handpans in Brisbane, Australia. Premium quality steel instruments with a showroom experience. Book a visit or explore our collection.',
  ogTitle: 'Handpans Brisbane | Handcrafted Steel Instruments',
  ogDescription: 'Discover handcrafted handpans in Brisbane, Australia. Premium quality steel instruments with a showroom experience.',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Handpans Brisbane | Handcrafted Steel Instruments',
  twitterDescription: 'Discover handcrafted handpans in Brisbane. Premium quality steel instruments with expert guidance.',
})

useSchemaOrg([
  defineWebSite({
    name: 'Handpans Brisbane',
  }),
  defineLocalBusiness({
    name: 'Handpans Brisbane',
    description: 'Premium handcrafted handpans in Brisbane, Australia. Steel percussion instruments with showroom experience and expert guidance.',
    address: {
      streetAddress: 'Brisbane',
      addressLocality: 'Brisbane',
      addressRegion: 'QLD',
      postalCode: '4000',
      addressCountry: 'AU',
    },
    geo: {
      latitude: -27.4698,
      longitude: 153.0251,
    },
    image: '/og-image.jpg',
    telephone: '+61400000000',
    priceRange: '$$',
    openingHoursSpecification: [
      {
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '09:00',
        closes: '17:00',
      },
      {
        dayOfWeek: 'Saturday',
        opens: '10:00',
        closes: '14:00',
      },
    ],
  }),
])
</script>

<template>
  <div>
    <LandingHeroSection />
    <LandingAboutSection />
    <LandingFeaturedProducts />
    <LandingWhyChooseUs />
    <LandingTestimonialsSection />
    <LandingCallToAction />
  </div>
</template>
