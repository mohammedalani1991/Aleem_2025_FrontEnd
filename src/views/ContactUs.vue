<template>
  <div class="pt-24 min-h-screen bg-gray-50 dark:bg-gray-900">
    <!-- Hero Section -->
    <section class="bg-white dark:bg-gray-800">
      <div class="max-w-screen-xl mx-auto px-4 py-16 sm:px-6 lg:px-8 text-center">
        <h1 class="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl">
          {{ $t("Get in Touch") }}
        </h1>
        <p class="mt-6 max-w-3xl mx-auto text-xl text-gray-600 dark:text-gray-300">
          {{ $t("Have a question or need assistance? We're here to help!") }}
        </p>
      </div>
    </section>

    <!-- Contact Information Cards -->
    <section class="py-12 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="grid md:grid-cols-3 gap-8">
          <!-- Email Card -->
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md text-center hover:shadow-xl transition-shadow">
            <div class="flex items-center justify-center w-16 h-16 bg-blue-100 dark:bg-blue-900 rounded-full mx-auto mb-4">
              <svg class="w-8 h-8 text-blue-600 dark:text-blue-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"></path>
                <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ $t("Email Us") }}</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-2">{{ $t("Our team will respond within 24 hours") }}</p>
            <a v-if="websiteSettings?.email" :href="`mailto:${websiteSettings.email}`" class="text-blue-600 dark:text-blue-400 hover:underline">
              {{ websiteSettings.email }}
            </a>
            <span v-else class="text-gray-400 dark:text-gray-500">{{ $t("Loading...") }}</span>
          </div>

          <!-- Phone Card -->
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md text-center hover:shadow-xl transition-shadow">
            <div class="flex items-center justify-center w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full mx-auto mb-4">
              <svg class="w-8 h-8 text-green-600 dark:text-green-400" fill="currentColor" viewBox="0 0 20 20">
                <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ $t("Call Us") }}</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-2">{{ websiteSettings?.workHours || $t("Mon-Fri from 8am to 5pm") }}</p>
            <a v-if="websiteSettings?.phone" :href="`tel:${websiteSettings.phone}`" class="text-blue-600 dark:text-blue-400 hover:underline">
              {{ websiteSettings.phone }}
            </a>
            <span v-else class="text-gray-400 dark:text-gray-500">{{ $t("Loading...") }}</span>
          </div>

          <!-- Location Card -->
          <div class="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-md text-center hover:shadow-xl transition-shadow">
            <div class="flex items-center justify-center w-16 h-16 bg-purple-100 dark:bg-purple-900 rounded-full mx-auto mb-4">
              <svg class="w-8 h-8 text-purple-600 dark:text-purple-400" fill="currentColor" viewBox="0 0 20 20">
                <path fill-rule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clip-rule="evenodd"></path>
              </svg>
            </div>
            <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ $t("Visit Us") }}</h3>
            <p class="text-gray-600 dark:text-gray-400 mb-2">{{ $t("Come say hello at our office") }}</p>
            <p v-if="localizedAddress" class="text-blue-600 dark:text-blue-400 whitespace-pre-line">{{ localizedAddress }}</p>
            <span v-else class="text-gray-400 dark:text-gray-500">{{ $t("Loading...") }}</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact Form & Social Media -->
    <section class="py-12 bg-white dark:bg-gray-800">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="lg:grid lg:grid-cols-2 lg:gap-16">
          <!-- Contact Form -->
          <div>
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-6">{{ $t("Send Us a Message") }}</h2>

            <form @submit.prevent="handleSubmit" class="space-y-6">
              <!-- Name Field -->
              <div>
                <label for="name" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("Your Name") }} <span class="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  v-model="form.name"
                  :disabled="isLoading"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  :placeholder="$t('Enter your name')"
                  required
                />
                <p v-if="errors.name" class="mt-1 text-sm text-red-600 dark:text-red-400">{{ errors.name }}</p>
              </div>

              <!-- Email Field -->
              <div>
                <label for="email" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("Your Email") }} <span class="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  v-model="form.email"
                  :disabled="isLoading"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  :placeholder="$t('Enter your email')"
                  required
                />
                <p v-if="errors.email" class="mt-1 text-sm text-red-600 dark:text-red-400">{{ errors.email }}</p>
              </div>

              <!-- Subject Field -->
              <div>
                <label for="subject" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("Subject") }} <span class="text-red-500">*</span>
                </label>
                <select
                  id="subject"
                  v-model="form.subject"
                  :disabled="isLoading"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  required
                >
                  <option value="">{{ $t("Select a subject") }}</option>
                  <option value="general">{{ $t("General Inquiry") }}</option>
                  <option value="technical">{{ $t("Technical Support") }}</option>
                  <option value="courses">{{ $t("Course Information") }}</option>
                  <option value="billing">{{ $t("Billing & Payments") }}</option>
                  <option value="partnership">{{ $t("Partnership Opportunities") }}</option>
                  <option value="other">{{ $t("Other") }}</option>
                </select>
                <p v-if="errors.subject" class="mt-1 text-sm text-red-600 dark:text-red-400">{{ errors.subject }}</p>
              </div>

              <!-- Message Field -->
              <div>
                <label for="message" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t("Your Message") }} <span class="text-red-500">*</span>
                </label>
                <textarea
                  id="message"
                  v-model="form.message"
                  :disabled="isLoading"
                  rows="6"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white disabled:opacity-50 disabled:cursor-not-allowed"
                  :placeholder="$t('Tell us how we can help you...')"
                  required
                ></textarea>
                <p v-if="errors.message" class="mt-1 text-sm text-red-600 dark:text-red-400">{{ errors.message }}</p>
              </div>

              <!-- Submit Button -->
              <button
                type="submit"
                :disabled="isLoading"
                class="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800 disabled:opacity-50 disabled:cursor-not-allowed inline-flex items-center justify-center"
              >
                <svg v-if="isLoading" class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ isLoading ? $t("Sending...") : $t("Send Message") }}
              </button>
            </form>
          </div>

          <!-- Social Media & Additional Info -->
          <div class="mt-12 lg:mt-0">
            <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-6">{{ $t("Connect With Us") }}</h2>

            <p class="text-gray-600 dark:text-gray-300 mb-6">
              {{ $t("Follow us on social media for the latest updates, course announcements, and learning tips.") }}
            </p>

            <!-- Social Media Links -->
            <div class="flex gap-4 mb-8">
              <a v-if="websiteSettings?.facebookUrl" :href="websiteSettings.facebookUrl" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center w-12 h-12 bg-blue-600 hover:bg-blue-700 rounded-full text-white transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a v-if="websiteSettings?.twitterUrl" :href="websiteSettings.twitterUrl" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center w-12 h-12 bg-sky-500 hover:bg-sky-600 rounded-full text-white transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
              <a v-if="websiteSettings?.linkedInUrl" :href="websiteSettings.linkedInUrl" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center w-12 h-12 bg-blue-700 hover:bg-blue-800 rounded-full text-white transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
              <a v-if="websiteSettings?.instagramUrl" :href="websiteSettings.instagramUrl" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 rounded-full text-white transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913.306.788.717 1.459 1.384 2.126.667.666 1.336 1.079 2.126 1.384.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558.788-.306 1.459-.718 2.126-1.384.666-.667 1.079-1.335 1.384-2.126.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913-.306-.789-.718-1.459-1.384-2.126C21.319 1.347 20.651.935 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0zm0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227-.224.562-.479.96-.899 1.382-.419.419-.824.679-1.38.896-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07-3.211 0-3.586-.015-4.859-.074-1.171-.061-1.816-.256-2.236-.421-.569-.224-.96-.479-1.379-.899-.421-.419-.69-.824-.9-1.38-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844 0-3.196.016-3.586.061-4.861.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06l.045.03zm0 3.678c-3.405 0-6.162 2.76-6.162 6.162 0 3.405 2.76 6.162 6.162 6.162 3.405 0 6.162-2.76 6.162-6.162 0-3.405-2.76-6.162-6.162-6.162zM12 16c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4zm7.846-10.405c0 .795-.646 1.44-1.44 1.44-.795 0-1.44-.646-1.44-1.44 0-.794.646-1.439 1.44-1.439.793-.001 1.44.645 1.44 1.439z"/>
                </svg>
              </a>
              <a v-if="websiteSettings?.youTubeUrl" :href="websiteSettings.youTubeUrl" target="_blank" rel="noopener noreferrer" class="flex items-center justify-center w-12 h-12 bg-red-600 hover:bg-red-700 rounded-full text-white transition-colors">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
            </div>

            <!-- Office Hours -->
            <div v-if="websiteSettings?.workHours" class="bg-blue-50 dark:bg-gray-700 rounded-lg p-6 mb-6">
              <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-4">{{ $t("Office Hours") }}</h3>
              <div class="text-gray-700 dark:text-gray-300 whitespace-pre-line">
                {{ websiteSettings.workHours }}
              </div>
            </div>

            <!-- Response Time -->
            <div class="bg-green-50 dark:bg-gray-700 rounded-lg p-6">
              <h3 class="text-xl font-bold text-gray-900 dark:text-white mb-2">{{ $t("Quick Response") }}</h3>
              <p class="text-gray-700 dark:text-gray-300">
                {{ $t("Our support team typically responds to inquiries within 24 hours during business days.") }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- FAQ Section -->
    <section class="py-12 bg-gray-50 dark:bg-gray-900">
      <div class="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl font-bold text-gray-900 dark:text-white mb-4">{{ $t("Frequently Asked Questions") }}</h2>
          <p class="text-xl text-gray-600 dark:text-gray-300">{{ $t("Find answers to common questions") }}</p>
        </div>

        <div class="max-w-3xl mx-auto space-y-4">
          <!-- FAQ Item 1 -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <button
              @click="toggleFaq(1)"
              class="flex items-center justify-between w-full p-6 text-left"
            >
              <span class="text-lg font-medium text-gray-900 dark:text-white">{{ $t("How do I enroll in a course?") }}</span>
              <svg
                :class="{ 'rotate-180': openFaq === 1 }"
                class="w-6 h-6 text-gray-500 transition-transform"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
            <div v-show="openFaq === 1" class="px-6 pb-6">
              <p class="text-gray-600 dark:text-gray-400">
                {{ $t("Simply browse our course catalog, select the course you're interested in, and click the 'Enroll' button. For paid courses, you'll need to complete the payment process first.") }}
              </p>
            </div>
          </div>

          <!-- FAQ Item 2 -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <button
              @click="toggleFaq(2)"
              class="flex items-center justify-between w-full p-6 text-left"
            >
              <span class="text-lg font-medium text-gray-900 dark:text-white">{{ $t("Are certificates included?") }}</span>
              <svg
                :class="{ 'rotate-180': openFaq === 2 }"
                class="w-6 h-6 text-gray-500 transition-transform"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
            <div v-show="openFaq === 2" class="px-6 pb-6">
              <p class="text-gray-600 dark:text-gray-400">
                {{ $t("Yes! Upon successful completion of a course and passing the final assessment, you'll receive a verified certificate that you can share on LinkedIn and add to your resume.") }}
              </p>
            </div>
          </div>

          <!-- FAQ Item 3 -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <button
              @click="toggleFaq(3)"
              class="flex items-center justify-between w-full p-6 text-left"
            >
              <span class="text-lg font-medium text-gray-900 dark:text-white">{{ $t("What payment methods do you accept?") }}</span>
              <svg
                :class="{ 'rotate-180': openFaq === 3 }"
                class="w-6 h-6 text-gray-500 transition-transform"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
            <div v-show="openFaq === 3" class="px-6 pb-6">
              <p class="text-gray-600 dark:text-gray-400">
                {{ $t("We accept all major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers. All transactions are secure and encrypted.") }}
              </p>
            </div>
          </div>

          <!-- FAQ Item 4 -->
          <div class="bg-white dark:bg-gray-800 rounded-lg shadow-md">
            <button
              @click="toggleFaq(4)"
              class="flex items-center justify-between w-full p-6 text-left"
            >
              <span class="text-lg font-medium text-gray-900 dark:text-white">{{ $t("Can I access courses on mobile devices?") }}</span>
              <svg
                :class="{ 'rotate-180': openFaq === 4 }"
                class="w-6 h-6 text-gray-500 transition-transform"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path fill-rule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clip-rule="evenodd"></path>
              </svg>
            </button>
            <div v-show="openFaq === 4" class="px-6 pb-6">
              <p class="text-gray-600 dark:text-gray-400">
                {{ $t("Absolutely! Our platform is fully responsive and works seamlessly on smartphones, tablets, and desktops. Learn anytime, anywhere.") }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
import { ref, onMounted, computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { showToast } from '@/services/toastService';
import api from '@/services/api';

export default {
  name: 'ContactUs',
  setup() {
    const { locale } = useI18n();
    const isLoading = ref(false);
    const openFaq = ref(null);
    const websiteSettings = ref(null);

    const form = ref({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

    const errors = ref({
      name: '',
      email: '',
      subject: '',
      message: ''
    });

    // Computed properties for localized content
    const localizedAddress = computed(() => {
      if (!websiteSettings.value) return '';
      return locale.value === 'ar' && websiteSettings.value.arAddress
        ? websiteSettings.value.arAddress
        : websiteSettings.value.enAddress || websiteSettings.value.arAddress || '';
    });

    // Fetch website settings
    const fetchWebsiteSettings = async () => {
      try {
        const response = await api.getWebsiteSettings();
        console.log('Website Settings Response:', response);
        console.log('Website Settings Data:', response.data);
        // Backend returns an array, we need the first item
        if (Array.isArray(response.data) && response.data.length > 0) {
          websiteSettings.value = response.data[0];
        } else if (!Array.isArray(response.data)) {
          websiteSettings.value = response.data;
        }
      } catch (error) {
        console.error('Error fetching website settings:', error);
        console.error('Error details:', error.response?.data);
      }
    };

    onMounted(() => {
      fetchWebsiteSettings();
    });

    const validateForm = () => {
      let isValid = true;
      errors.value = { name: '', email: '', subject: '', message: '' };

      // Name validation
      if (!form.value.name.trim()) {
        errors.value.name = 'Name is required';
        isValid = false;
      }

      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!form.value.email.trim()) {
        errors.value.email = 'Email is required';
        isValid = false;
      } else if (!emailRegex.test(form.value.email)) {
        errors.value.email = 'Please enter a valid email address';
        isValid = false;
      }

      // Subject validation
      if (!form.value.subject) {
        errors.value.subject = 'Please select a subject';
        isValid = false;
      }

      // Message validation
      if (!form.value.message.trim()) {
        errors.value.message = 'Message is required';
        isValid = false;
      } else if (form.value.message.trim().length < 10) {
        errors.value.message = 'Message must be at least 10 characters long';
        isValid = false;
      }

      return isValid;
    };

    const handleSubmit = async () => {
      if (!validateForm()) {
        showToast.error('Please fix the errors in the form');
        return;
      }

      isLoading.value = true;

      try {
        const payload = {
          name: form.value.name,
          email: form.value.email,
          subject: form.value.subject,
          message: form.value.message
        };

        await api.createInquery(payload);

        showToast.success('Message sent successfully! We\'ll get back to you soon.');

        // Reset form
        form.value = {
          name: '',
          email: '',
          subject: '',
          message: ''
        };
      } catch (error) {
        console.error('Error submitting contact form:', error);
        showToast.error('Failed to send message. Please try again later.');
      } finally {
        isLoading.value = false;
      }
    };

    const toggleFaq = (index) => {
      openFaq.value = openFaq.value === index ? null : index;
    };

    return {
      isLoading,
      form,
      errors,
      handleSubmit,
      openFaq,
      toggleFaq,
      websiteSettings,
      localizedAddress
    };
  }
};
</script>
