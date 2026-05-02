<script setup lang="ts">
useSeoMeta({
  title: 'Contact Us | Handpans Brisbane',
  description: 'Get in touch with Handpans Brisbane. Book a showroom visit, enquire about handpans, or place a custom order. Call us or fill out our contact form.',
  ogTitle: 'Contact Us | Handpans Brisbane',
  ogDescription: 'Get in touch with Handpans Brisbane. Book a showroom visit, enquire about handpans, or place a custom order.',
  ogType: 'website',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Contact Us | Handpans Brisbane',
  twitterDescription: 'Get in touch with Handpans Brisbane. Book a showroom visit or place a custom order.',
})

useSchemaOrg([
  defineWebPage({
    '@type': 'ContactPage',
    name: 'Contact Handpans Brisbane',
    description: 'Contact form and business information for Handpans Brisbane.',
  }),
])
</script>

<template>
  <div>
    <!-- Hero Banner -->
    <section class="bg-charcoal-900 pt-32 pb-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 class="font-heading text-4xl sm:text-5xl font-semibold text-white tracking-tight">
          Contact <span class="text-gold-400">Us</span>
        </h1>
        <p class="mt-4 text-charcoal-300 text-lg max-w-2xl mx-auto">
          Ready to start your handpan journey? We'd love to hear from you.
        </p>
      </div>
    </section>

    <!-- Contact Content -->
    <section class="py-20 bg-cream">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <!-- Form -->
          <div class="bg-warm-white p-8 sm:p-10 rounded-sm shadow-sm">
            <h2 class="font-heading text-2xl font-semibold text-charcoal-900 mb-6">Send Us a Message</h2>
            <ContactContactForm />
          </div>

          <!-- Info -->
          <div class="lg:pt-4">
            <ContactContactInfo />
          </div>
        </div>

        <!-- Map -->
        <div class="mt-16">
          <h2 class="font-heading text-2xl font-semibold text-charcoal-900 mb-6">Find Us</h2>
          <ContactLocationMap />
        </div>
      </div>
    </section>
  </div>
</template>
