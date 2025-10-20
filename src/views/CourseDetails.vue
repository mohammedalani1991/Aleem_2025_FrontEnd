<template>
  <div v-if="loading" class="pt-24 p-6">
    <SkeletonLoader />
  </div>

  <div v-else class="pt-24 max-w-screen-xl mx-auto px-6 pb-6">
    <!-- Header Section - Full Width -->
    <div class="mb-6">
      <h1 class="text-4xl font-extrabold text-gray-900 dark:text-white mb-4" v-text="displayName"></h1>
      <div class="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
        <div class="flex items-center">
          <svg class="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z"></path>
          </svg>
          <span><strong>{{ $t('Category') }}:</strong> {{ course.courseCategory?.name || '-' }}</span>
        </div>
        <div class="flex items-center">
          <svg class="w-4 h-4 mr-1.5" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clip-rule="evenodd"></path>
          </svg>
          <span><strong>{{ $t('Added by') }}:</strong> {{ course.applicationUserId || '-' }}</span>
        </div>
      </div>

      <!-- Badges -->
      <div class="flex flex-wrap gap-2">
        <span v-if="course.isActive" class="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-green-900 dark:text-green-300">{{ $t('Active') }}</span>
        <span v-else class="bg-gray-100 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-gray-700 dark:text-gray-300">{{ $t('Closed') }}</span>
        <span v-if="course.isPaid" class="bg-yellow-100 text-yellow-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-yellow-900 dark:text-yellow-300">{{ $t('Paid') }}</span>
        <span v-if="course.isPrerecorded" class="bg-blue-100 text-blue-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300">{{ $t('Prerecorded') }}</span>
        <span v-if="course.isFeatured" class="bg-purple-100 text-purple-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-purple-900 dark:text-purple-300">{{ $t('Featured') }}</span>
        <span v-if="!course.isAdminApproved" class="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-red-900 dark:text-red-300">{{ $t('Pending Approval') }}</span>
        <span v-if="course.isPrivate" class="bg-indigo-100 text-indigo-800 text-xs font-medium px-2.5 py-0.5 rounded dark:bg-indigo-900 dark:text-indigo-300">
          <svg class="w-3 h-3 inline mr-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path>
          </svg>
          {{ $t('Private') }}
        </span>
      </div>
    </div>

    <!-- Hero Course Flyer - Full Width -->
    <div class="mb-6 bg-white border border-gray-200 rounded-lg shadow-md dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
      <img
        v-if="course.flyer"
        :src="getImageUrl(course.flyer)"
        :alt="displayName"
        class="w-full h-96 object-cover"
      />
      <div v-else class="w-full h-96 bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
        <div class="text-center text-gray-400 dark:text-gray-500">
          <svg class="w-16 h-16 mx-auto mb-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
            <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path>
          </svg>
          <p class="text-sm">{{ $t('No flyer') }}</p>
        </div>
      </div>
    </div>

    <!-- Two Column Layout: Content + Sidebar -->
    <div class="grid md:grid-cols-3 gap-6">
      <!-- Left Column: Main Content -->
      <div class="md:col-span-2 space-y-6">
        <!-- Intro Video Card -->
        <div v-if="introEmbedUrl" class="bg-white border border-gray-200 rounded-lg shadow-md dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
          <iframe
            :src="introEmbedUrl"
            class="w-full h-64"
            frameborder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowfullscreen
          ></iframe>
        </div>

        <!-- Overview / Introduction -->
        <div class="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">{{ $t('Overview') }}</h2>
          <div v-if="course.overview" class="prose dark:prose-invert max-w-none text-gray-700 dark:text-gray-300" v-html="sanitizedOverview"></div>
          <p v-else class="text-gray-500 dark:text-gray-400">{{ $t('No overview provided.') }}</p>
        </div>

        <!-- Course Image -->
        <div v-if="course.image" class="bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700 overflow-hidden">
          <div class="p-4 border-b border-gray-200 dark:border-gray-700">
          </div>
          <img
            :src="getImageUrl(course.image)"
            :alt="displayName"
            class="w-full h-auto object-cover"
          />
        </div>

        <!-- Key details as cards -->
        <div class="grid md:grid-cols-2 gap-4">
          <div class="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h3 class="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{{ $t('Introduction') }}</h3>
            <div class="text-gray-700 dark:text-gray-300" v-html="sanitizedIntroduction || `<span class='text-gray-500 dark:text-gray-400'>${$t('No introduction')}</span>`"></div>
          </div>

          <div class="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h3 class="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{{ $t('Learning Outcomes') }}</h3>
            <div class="text-gray-700 dark:text-gray-300" v-html="sanitizedLearningOutcomes || `<span class='text-gray-500 dark:text-gray-400'>${$t('No learning outcomes')}</span>`"></div>
          </div>

          <div class="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h3 class="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{{ $t('Requirements') }}</h3>
            <div class="text-gray-700 dark:text-gray-300" v-html="sanitizedRequirements || `<span class='text-gray-500 dark:text-gray-400'>${$t('None')}</span>`"></div>
          </div>

          <div class="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
            <h3 class="mb-3 text-xl font-semibold text-gray-900 dark:text-white">{{ $t('Target Students') }}</h3>
            <div class="text-gray-700 dark:text-gray-300" v-html="sanitizedTargetStudents || `<span class='text-gray-500 dark:text-gray-400'>${$t('General')}</span>`"></div>
          </div>
        </div>

        <!-- Tags & Important Dates -->
        <div class="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">{{ $t('Tags') }}</h3>
              <div class="flex flex-wrap gap-2">
                <template v-for="tag in tagList" :key="tag">
                  <span class="inline-flex items-center px-3 py-1 text-sm font-medium text-blue-800 bg-blue-100 rounded-full dark:bg-blue-900 dark:text-blue-300">
                    {{ tag }}
                  </span>
                </template>
                <span v-if="!tagList.length" class="text-gray-500 dark:text-gray-400 text-sm">{{ $t('No tags') }}</span>
              </div>
            </div>

            <div class="text-sm text-gray-700 dark:text-gray-300 space-y-2">
              <h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">{{ $t('Schedule') }}</h3>
              <div class="flex items-center">
                <svg class="w-4 h-4 mr-2 text-green-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path>
                </svg>
                <span><strong>{{ $t('Start') }}:</strong> {{ formatDate(course.startingDate) }}</span>
              </div>
              <div class="flex items-center">
                <svg class="w-4 h-4 mr-2 text-red-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path>
                </svg>
                <span><strong>{{ $t('End') }}:</strong> {{ formatDate(course.endingDate) }}</span>
              </div>
              <div v-if="course.importantDates" class="flex items-start">
                <svg class="w-4 h-4 mr-2 mt-0.5 text-yellow-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                </svg>
                <span><strong>{{ $t('Important Dates') }}:</strong> {{ course.importantDates }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right Column: Sidebar -->
      <aside class="space-y-6">
        <!-- Price & Enrollment Card -->
        <div class="sticky top-6 p-6 bg-white border border-gray-200 rounded-lg shadow-md dark:bg-gray-800 dark:border-gray-700">
          <div class="text-3xl font-bold text-gray-900 dark:text-white mb-2">{{ priceLabel }}</div>
          <div class="text-sm text-gray-500 dark:text-gray-400 mb-6">{{ feeHint }}</div>

          <div class="space-y-3">
            <!-- Register Button -->
            <button
              v-if="showRegisterButton"
              @click="handleRegister"
              class="w-full text-white bg-green-700 hover:bg-green-800 focus:ring-4 focus:ring-green-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center justify-center dark:bg-green-600 dark:hover:bg-green-700 dark:focus:ring-green-800 disabled:opacity-50 disabled:cursor-not-allowed"
              :disabled="registrationLoading || isRegistered"
            >
              <span v-if="registrationLoading" class="flex items-center justify-center">
                <svg class="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                {{ $t('Registering...') }}
              </span>
              <span v-else class="flex items-center">
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M6 2a2 2 0 00-2 2v12a2 2 0 002 2h8a2 2 0 002-2V7.414A2 2 0 0015.414 6L12 2.586A2 2 0 0010.586 2H6zm5 6a1 1 0 10-2 0v3.586l-1.293-1.293a1 1 0 10-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 11.586V8z" clip-rule="evenodd"></path>
                </svg>
                {{ registerButtonText }}
              </span>
            </button>

            <!-- Start Learning Button (for registered users) -->
            <button
              v-if="isRegistered"
              @click="startLearning"
              class="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center inline-flex items-center justify-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
            >
              <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clip-rule="evenodd"></path>
              </svg>
              {{ $t('Start Learning') }}
            </button>
          </div>

          <hr class="my-4 border-gray-200 dark:border-gray-700">

          <div class="space-y-2 text-sm text-gray-700 dark:text-gray-300">
            <div class="flex items-center justify-between">
              <span class="flex items-center">
                <svg class="w-4 h-4 mr-2 text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clip-rule="evenodd"></path>
                </svg>
                {{ $t('Total minutes') }}
              </span>
              <span class="font-medium">{{ formatDuration(course.totalMinutes) }}</span>
            </div>
            <div class="flex items-center justify-between">
              <span class="flex items-center">
                <svg class="w-4 h-4 mr-2 text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M9 2a1 1 0 000 2h2a1 1 0 100-2H9z"></path>
                  <path fill-rule="evenodd" d="M4 5a2 2 0 012-2 3 3 0 003 3h2a3 3 0 003-3 2 2 0 012 2v11a2 2 0 01-2 2H6a2 2 0 01-2-2V5zm9.707 5.707a1 1 0 00-1.414-1.414L9 12.586l-1.293-1.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"></path>
                </svg>
                {{ $t('Passing mark') }}
              </span>
              <span class="font-medium">{{ course.passingMark ?? '-' }}</span>
            </div>
          </div>
        </div>

        <!-- Resources Card -->
        <div class="p-6 bg-white border border-gray-200 rounded-lg shadow-sm dark:bg-gray-800 dark:border-gray-700">
          <h4 class="text-lg font-semibold text-gray-900 dark:text-white mb-4">{{ $t('Resources') }}</h4>
          <ul class="space-y-3">
            <li v-if="course.flyer">
              <a :href="course.flyer" target="_blank" rel="noopener" class="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-500 dark:hover:text-blue-400">
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clip-rule="evenodd"></path>
                </svg>
                {{ $t('Flyer') }}
              </a>
            </li>
            <li v-if="course.filePdf">
              <a :href="course.filePdf" target="_blank" rel="noopener" class="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-500 dark:hover:text-blue-400">
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4zm2 6a1 1 0 011-1h6a1 1 0 110 2H7a1 1 0 01-1-1zm1 3a1 1 0 100 2h6a1 1 0 100-2H7z" clip-rule="evenodd"></path>
                </svg>
                {{ $t('Course PDF') }}
              </a>
            </li>
            <li v-if="course.liveStreamLink">
              <a :href="course.liveStreamLink" target="_blank" rel="noopener" class="flex items-center text-blue-600 hover:text-blue-700 dark:text-blue-500 dark:hover:text-blue-400">
                <svg class="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
                </svg>
                {{ $t('Live Stream') }}
              </a>
            </li>
            <li v-if="!course.flyer && !course.filePdf && !course.liveStreamLink" class="text-gray-500 dark:text-gray-400 text-sm">
              {{ $t('No resources available') }}
            </li>
          </ul>
        </div>
      </aside>
    </div>


    <!-- Password modal for private courses -->
    <div v-if="showPasswordModal" class="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto overflow-x-hidden bg-gray-900 bg-opacity-50">
      <div class="relative p-4 w-full max-w-md">
        <!-- Modal content -->
        <div class="relative bg-white rounded-lg shadow dark:bg-gray-700">
          <!-- Modal header -->
          <div class="flex items-center justify-between p-4 md:p-5 border-b rounded-t dark:border-gray-600">
            <h3 class="text-xl font-semibold text-gray-900 dark:text-white">
              <svg class="w-6 h-6 inline mr-2" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                <path fill-rule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clip-rule="evenodd"></path>
              </svg>
              {{ $t('This course is private') }}
            </h3>
            <button
              @click="showPasswordModal=false"
              type="button"
              class="text-gray-400 bg-transparent hover:bg-gray-200 hover:text-gray-900 rounded-lg text-sm w-8 h-8 ms-auto inline-flex justify-center items-center dark:hover:bg-gray-600 dark:hover:text-white"
            >
              <svg class="w-3 h-3" fill="none" viewBox="0 0 14 14" xmlns="http://www.w3.org/2000/svg">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
              </svg>
              <span class="sr-only">{{ $t('Close') }}</span>
            </button>
          </div>
          <!-- Modal body -->
          <div class="p-4 md:p-5">
            <form @submit.prevent="submitPassword" class="space-y-4">
              <div>
                <label for="password" class="block mb-2 text-sm font-medium text-gray-900 dark:text-white">
                  {{ $t('Enter course password') }}
                </label>
                <input
                  v-model="passwordInput"
                  type="password"
                  id="password"
                  :placeholder="$t('Password')"
                  class="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-600 dark:border-gray-500 dark:placeholder-gray-400 dark:text-white"
                  required
                />
              </div>
              <div v-if="passwordError" class="flex items-center p-4 mb-4 text-sm text-red-800 rounded-lg bg-red-50 dark:bg-gray-800 dark:text-red-400">
                <svg class="flex-shrink-0 inline w-4 h-4 mr-3" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clip-rule="evenodd"></path>
                </svg>
                <span>{{ passwordError }}</span>
              </div>
              <div class="flex gap-3">
                <button
                  type="submit"
                  class="w-full text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
                >
                  {{ $t('Enter') }}
                </button>
                <button
                  @click="showPasswordModal=false"
                  type="button"
                  class="w-full text-gray-900 bg-white border border-gray-300 focus:outline-none hover:bg-gray-100 focus:ring-4 focus:ring-gray-100 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-gray-800 dark:text-white dark:border-gray-600 dark:hover:bg-gray-700 dark:hover:border-gray-600 dark:focus:ring-gray-700"
                >
                  {{ $t('Cancel') }}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>


// If you used CDN instead, comment the import above and uncomment the line below:
const DOMPurify = (typeof window !== 'undefined' && window.DOMPurify) ? window.DOMPurify : null;

import SkeletonLoader from '@/components/SkeletonLoader.vue';
import api from '@/services/api';
import { getImageUrl } from '@/utils/imageHelper';
import { isLoggedIn, getUserId } from '@/services/authService';
import { showToast } from '@/services/toastService';

export default {
  name: 'CourseDetailsEnhanced',
  components: { SkeletonLoader },
  data() {
    return {
      course: null,
      loading: true,
      actionLoading: false,
      showPasswordModal: false,
      passwordInput: '',
      passwordError: '',
      ldJsonEl: null, // keep reference for cleanup
      isRegistered: false,
      registrationId: null,
      registrationLoading: false,
    };
  },
  computed: {
    displayName() {
      if (!this.course) return '';
      // If your backend returns `language` as enum/object adjust accordingly
      return this.course.language === 'Arabic' ? (this.course.arName || this.course.enName) : (this.course.enName || this.course.arName);
    },
    sanitizedOverview() { return this.sanitize(this.course?.overview); },
    sanitizedIntroduction() { return this.sanitize(this.course?.introduction); },
    sanitizedRequirements() { return this.sanitize(this.course?.requirements); },
    sanitizedLearningOutcomes() { return this.sanitize(this.course?.learningOutcomes); },
    sanitizedTargetStudents() { return this.sanitize(this.course?.targetStudents); },
    tagList() {
      if (!this.course?.tags) return [];
      return this.course.tags.split(',').map(t => t.trim()).filter(Boolean);
    },
    structuredDataObject() {
      if (!this.course) return null;
      return {
        '@context': 'https://schema.org',
        '@type': 'Course',
        name: this.displayName,
        description: this.course.overview || this.course.introduction || '',
        provider: { '@type': 'Organization', name: 'Your Organization' },
        datePublished: this.course.dateOfRecord,
        startDate: this.course.startingDate,
        endDate: this.course.endingDate,
      };
    },
    isUserLoggedIn() {
      return isLoggedIn();
    },
    currentUserId() {
      return getUserId();
    },
    showRegisterButton() {
      // Show register button if course is active
      return this.course && this.course.isActive;
    },
    registerButtonText() {
      if (this.isRegistered) {
        return this.$t('Already Registered');
      }
      return this.isUserLoggedIn ? this.$t('Register for Course') : this.$t('Register / Login to Enroll');
    },
    priceLabel() {
      if (!this.course) return '';
      if (this.course.isPaid && this.course.courseFees) {
        return `$${this.course.courseFees}`;
      }
      return this.$t('Free');
    },
    feeHint() {
      if (!this.course) return '';
      if (this.course.isPaid) {
        return this.$t('One-time payment required');
      }
      return this.$t('No payment required');
    },
    introEmbedUrl() {
      // If course has an intro video URL, return it (you may need to adjust based on your backend field names)
      if (!this.course) return null;
      // Assuming you have a field like `introVideoUrl` or `trailerUrl` in the course model
      return this.course.introVideoUrl || this.course.trailerUrl || null;
    }
  },
  methods: {
    sanitize(html) {
      if (!html) return '';
      if (!DOMPurify) {
        // fallback: return textContent, but better to install DOMPurify
        return html;
      }
      return DOMPurify.sanitize(html);
    },
    formatDate(dt) {
      if (!dt) return '-';
      try {
        const d = new Date(dt);
        return new Intl.DateTimeFormat(this.$i18n?.locale || 'en-US', {
          year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
        }).format(d);
      } catch (e) { return dt; }
    },
    formatDuration(totalMinutes) {
      if (!totalMinutes && totalMinutes !== 0) return '-';
      const h = Math.floor(totalMinutes / 60);
      const m = totalMinutes % 60;
      if (h > 0) return `${h}h ${m}m`;
      return `${m}m`;
    },
    getImageUrl(imagePath) {
      return getImageUrl(imagePath);
    },
    async fetchCourseDetails() {
      this.loading = true;
      const id = this.$route.params.id;
      try {
        const res = await api.getCourse(id);
        this.course = res.data;
        // after we have course, we can inject structured data
        this.injectStructuredData();
        // Check if user is already registered
        await this.checkUserRegistration();
      } catch (err) {
        console.error('Failed to fetch course', err);
      } finally {
        this.loading = false;
      }
    },
    async checkUserRegistration() {
      if (!this.isUserLoggedIn || !this.course) return;

      try {
        const userId = this.currentUserId;
        const courseId = this.course.id;
        const res = await api.getUserCourseRegistration(userId, courseId);

        if (res.data) {
          this.isRegistered = true;
          this.registrationId = res.data.id;
        }
      } catch (err) {
        // If 404, user is not registered - that's fine
        if (err.response?.status === 404) {
          this.isRegistered = false;
        } else {
          console.error('Failed to check registration status', err);
        }
      }
    },
    async handleRegister() {
      // If user is not logged in, redirect to register page
      if (!this.isUserLoggedIn) {
        this.$router.push('/register');
        return;
      }

      // If user is already registered, do nothing
      if (this.isRegistered) {
        showToast.info(this.$t('You are already registered for this course'));
        return;
      }

      // Register the user for the course
      await this.registerForCourse();
    },
    async registerForCourse() {
      this.registrationLoading = true;

      try {
        const registration = {
          courseId: this.course.id,
          applicationUserId: this.currentUserId,
          joinDate: new Date().toISOString(),
          isPassedExam: false,
          isPassedTime: false,
          isPayed: this.course.isPaid ? false : true, // Free courses are automatically "paid"
          courseFees: this.course.courseFees || 0,
          userSpentTime: 0,
          passedDate: new Date().toISOString()
        };

        console.log('Registration Data:', registration);
        console.log('Calling API endpoint: /courseregistration');

        const res = await api.createCourseRegistration(registration);

        if (res.data) {
          this.isRegistered = true;
          this.registrationId = res.data.id;
          showToast.success(this.$t('Successfully registered for the course!'));
        }
      } catch (err) {
        console.error('Failed to register for course', err);
        console.error('Error response:', err.response);
        console.error('Error config:', err.config);
        const errorMsg = err.response?.data?.message || this.$t('Failed to register for the course. Please try again.');
        showToast.error(errorMsg);
      } finally {
        this.registrationLoading = false;
      }
    },
    injectStructuredData() {
      // Remove any previous injected element first
      if (this._ldJsonEl) {
        this._ldJsonEl.remove();
        this._ldJsonEl = null;
      }
      if (!this.structuredDataObject) return;
      try {
        const script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-vue-course-jsonld', this.course?.id || '');
        script.text = JSON.stringify(this.structuredDataObject);
        document.head.appendChild(script);
        this._ldJsonEl = script;
      } catch (e) {
        // non-fatal
        console.warn('Could not inject structured data', e);
      }
    },
    removeStructuredData() {
      if (this._ldJsonEl) {
        this._ldJsonEl.remove();
        this._ldJsonEl = null;
      } else {
        // fallback: remove any script with the marker attribute
        const el = document.querySelector('script[data-vue-course-jsonld]');
        if (el) el.remove();
      }
    },
    startLearning() {
      // Navigate to the course learning page
      this.$router.push(`/course/${this.course.id}/learn`);
    },
  },
  created() {
    this.fetchCourseDetails();
  },
  mounted() {
    // If you prefer to inject only after mount (safer), fetchCourseDetails calls injectStructuredData already.
  },
  beforeUnmount() {
    this.removeStructuredData();
  }
};
</script>
