<script setup lang="ts">
import { ref, reactive } from 'vue'

const form = reactive({
  name: '',
  email: '',
  phone: '',
  enquiryType: '',
  message: '',
  preferredContact: 'email',
})

const isSubmitting = ref(false)
const submitStatus = ref<'idle' | 'success' | 'error'>('idle')

const enquiryTypes = [
  { value: '', label: 'Select an enquiry type' },
  { value: 'general', label: 'General Enquiry' },
  { value: 'product', label: 'Product Enquiry' },
  { value: 'showroom', label: 'Book a Showroom Visit' },
  { value: 'custom', label: 'Custom Order' },
]

async function handleSubmit() {
  isSubmitting.value = true
  submitStatus.value = 'idle'

  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: form,
    })
    submitStatus.value = 'success'
    // Reset form
    Object.assign(form, {
      name: '',
      email: '',
      phone: '',
      enquiryType: '',
      message: '',
      preferredContact: 'email',
    })
  } catch {
    submitStatus.value = 'error'
  } finally {
    isSubmitting.value = false
  }
}
</script>

<template>
  <form @submit.prevent="handleSubmit" class="space-y-6">
    <!-- Success Message -->
    <div v-if="submitStatus === 'success'" class="bg-sage-50 border border-sage-200 rounded-sm p-4">
      <p class="text-sage-500 font-medium">Thank you for your enquiry! We'll get back to you shortly.</p>
    </div>

    <!-- Error Message -->
    <div v-if="submitStatus === 'error'" class="bg-red-50 border border-red-200 rounded-sm p-4">
      <p class="text-red-600 font-medium">Something went wrong. Please try again or contact us directly.</p>
    </div>

    <!-- Name -->
    <div>
      <label for="name" class="block text-sm font-medium text-charcoal-700 mb-1.5">
        Full Name <span class="text-gold-500">*</span>
      </label>
      <input
        id="name"
        v-model="form.name"
        type="text"
        required
        class="w-full rounded-sm border-charcoal-200 bg-warm-white focus:border-gold-500 focus:ring-gold-500/20 text-charcoal-900 placeholder:text-charcoal-300"
        placeholder="Your full name"
      />
    </div>

    <!-- Email -->
    <div>
      <label for="email" class="block text-sm font-medium text-charcoal-700 mb-1.5">
        Email Address <span class="text-gold-500">*</span>
      </label>
      <input
        id="email"
        v-model="form.email"
        type="email"
        required
        class="w-full rounded-sm border-charcoal-200 bg-warm-white focus:border-gold-500 focus:ring-gold-500/20 text-charcoal-900 placeholder:text-charcoal-300"
        placeholder="you@example.com"
      />
    </div>

    <!-- Phone -->
    <div>
      <label for="phone" class="block text-sm font-medium text-charcoal-700 mb-1.5">
        Phone Number
      </label>
      <input
        id="phone"
        v-model="form.phone"
        type="tel"
        class="w-full rounded-sm border-charcoal-200 bg-warm-white focus:border-gold-500 focus:ring-gold-500/20 text-charcoal-900 placeholder:text-charcoal-300"
        placeholder="04XX XXX XXX"
      />
    </div>

    <!-- Enquiry Type -->
    <div>
      <label for="enquiryType" class="block text-sm font-medium text-charcoal-700 mb-1.5">
        Enquiry Type
      </label>
      <select
        id="enquiryType"
        v-model="form.enquiryType"
        class="w-full rounded-sm border-charcoal-200 bg-warm-white focus:border-gold-500 focus:ring-gold-500/20 text-charcoal-900"
      >
        <option v-for="type in enquiryTypes" :key="type.value" :value="type.value">
          {{ type.label }}
        </option>
      </select>
    </div>

    <!-- Message -->
    <div>
      <label for="message" class="block text-sm font-medium text-charcoal-700 mb-1.5">
        Message <span class="text-gold-500">*</span>
      </label>
      <textarea
        id="message"
        v-model="form.message"
        required
        rows="5"
        class="w-full rounded-sm border-charcoal-200 bg-warm-white focus:border-gold-500 focus:ring-gold-500/20 text-charcoal-900 placeholder:text-charcoal-300 resize-none"
        placeholder="Tell us about your handpan interests..."
      />
    </div>

    <!-- Preferred Contact Method -->
    <fieldset>
      <legend class="block text-sm font-medium text-charcoal-700 mb-3">
        Preferred Contact Method
      </legend>
      <div class="flex gap-6">
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            v-model="form.preferredContact"
            type="radio"
            value="email"
            class="text-gold-500 focus:ring-gold-500/20 border-charcoal-300"
          />
          <span class="text-sm text-charcoal-600">Email</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            v-model="form.preferredContact"
            type="radio"
            value="phone"
            class="text-gold-500 focus:ring-gold-500/20 border-charcoal-300"
          />
          <span class="text-sm text-charcoal-600">Phone</span>
        </label>
        <label class="flex items-center gap-2 cursor-pointer">
          <input
            v-model="form.preferredContact"
            type="radio"
            value="either"
            class="text-gold-500 focus:ring-gold-500/20 border-charcoal-300"
          />
          <span class="text-sm text-charcoal-600">Either</span>
        </label>
      </div>
    </fieldset>

    <!-- Submit -->
    <button
      type="submit"
      :disabled="isSubmitting"
      class="w-full bg-gold-500 hover:bg-gold-600 disabled:opacity-50 disabled:cursor-not-allowed text-white py-3 px-6 rounded-sm font-medium tracking-wide uppercase text-sm transition-colors duration-200"
    >
      {{ isSubmitting ? 'Sending...' : 'Send Enquiry' }}
    </button>
  </form>
</template>
