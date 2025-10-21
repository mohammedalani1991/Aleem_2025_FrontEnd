<template>
    <section
        class="bg-white dark:bg-gray-900 bg-[url('https://flowbite.s3.amazonaws.com/docs/jumbotron/hero-pattern.svg')] dark:bg-[url('https://flowbite.s3.amazonaws.com/docs/jumbotron/hero-pattern-dark.svg')]">
        <div class="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16 z-10 relative">
            <router-link v-if="lastAddedCourse" :to="`/courses/${lastAddedCourse.id}`"
                class="inline-flex justify-between items-center py-1 px-1 pe-4 mb-7 text-sm text-blue-700 bg-blue-100 rounded-full dark:bg-blue-900 dark:text-blue-300 hover:bg-blue-200 dark:hover:bg-blue-800">
                <span class="text-xs bg-blue-600 rounded-full text-white px-4 py-1.5 me-3">{{ $t("New") }}</span>
                <span class="text-sm font-medium">{{ currentLocale === 'ar' ? lastAddedCourse.arName : lastAddedCourse.enName }}</span>
                <svg class="w-2.5 h-2.5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                    fill="none" viewBox="0 0 6 10">
                    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="m1 9 4-4-4-4" />
                </svg>
            </router-link>
            <h1
                class="mb-4 text-4xl
                font-extrabold tracking-tight leading-none text-gray-900 md:text-5xl lg:text-6xl dark:text-white">
                {{ platformName }}</h1>
            <p class="mb-8 text-lg font-normal text-gray-500 lg:text-xl sm:px-16 lg:px-48 dark:text-gray-200">{{
                $t("We invest in the people’s potential.") }}
            </p>
            <form class="w-full max-w-md mx-auto">
                <label for="default-email" class="mb-2 text-sm font-medium text-gray-900 sr-only dark:text-white">
                    {{ $t("Email sign-up") }}
                </label>
                <!-- <div class="relative">
                    <div class="absolute inset-y-0 rtl:inset-x-0 start-0 flex items-center ps-3.5 pointer-events-none">
                        <svg class="w-4 h-4 text-gray-500 dark:text-gray-400" aria-hidden="true"
                            xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 20 16">
                            <path
                                d="m10.036 8.278 9.258-7.79A1.979 1.979 0 0 0 18 0H2A1.987 1.987 0 0 0 .641.541l9.395 7.737Z" />
                            <path
                                d="M11.241 9.817c-.36.275-.801.425-1.255.427-.428 0-.845-.138-1.187-.395L0 2.6V14a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V2.5l-8.759 7.317Z" />
                        </svg>
                    </div>
                    <input type="email" id="default-email"
                        class="block w-full p-4 ps-10 text-sm text-gray-900 border border-gray-300 rounded-lg bg-white focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-800 dark:border-gray-700 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="Enter your email here..." required />
                    <button type="submit"
                        class="text-white absolute end-2.5 bottom-2.5 bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-4 py-2 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">
                        {{ $t("Sign up") }}
                    </button>
                </div> -->
            </form>
        </div>
        <div
            class="bg-gradient-to-b from-blue-50 to-transparent dark:from-blue-900 w-full h-full absolute top-0 left-0 z-0">
        </div>
    </section>


    <section v-if="featuredCourses.length > 0" class="relative z-0">
        <div id="default-carousel" class="relative w-full" data-carousel="static"
             @mouseenter="stopFeaturedCarousel"
             @mouseleave="startFeaturedCarousel">
            <!-- Carousel wrapper -->
            <div class="relative h-56 overflow-hidden rounded-lg md:h-96 bg-gray-200 dark:bg-gray-700">
                <!-- Dynamic carousel items from featured courses -->
                <div v-for="(course, index) in featuredCourses"
                     :key="course.id"
                     v-show="currentFeaturedSlide === index"
                     class="duration-700 ease-in-out transition-opacity">
                    <router-link :to="`/courses/${course.id}`" class="block w-full h-full">
                        <img :src="getImageUrl(course.flyer)"
                             :alt="currentLocale === 'ar' ? course.arName : course.enName"
                             class="absolute block w-full h-full object-cover">
                        <div class="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
                            <h3 class="text-white text-2xl font-bold mb-2">
                                {{ currentLocale === 'ar' ? course.arName : course.enName }}
                            </h3>
                            <p v-if="course.overview" class="text-white/90 text-sm line-clamp-2">
                                {{ stripTags(course.overview) }}
                            </p>
                        </div>
                    </router-link>
                </div>
            </div>
            <!-- Slider indicators -->
            <div class="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3 rtl:space-x-reverse">
                <button v-for="(course, index) in featuredCourses"
                        :key="`indicator-${course.id}`"
                        type="button"
                        @click="goToFeaturedSlide(index)"
                        :class="currentFeaturedSlide === index ? 'bg-white dark:bg-gray-800' : 'bg-white/50 dark:bg-gray-800/50'"
                        class="w-3 h-3 rounded-full hover:bg-white dark:hover:bg-gray-800 transition-colors"
                        :aria-current="currentFeaturedSlide === index ? 'true' : 'false'"
                        :aria-label="`Slide ${index + 1}`"></button>
            </div>
            <!-- Slider controls -->
            <button type="button"
                @click="prevFeaturedSlide"
                class="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none">
                <span
                    class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
                    <svg class="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="M5 1 1 5l4 4" />
                    </svg>
                    <span class="sr-only">Previous</span>
                </span>
            </button>
            <button type="button"
                @click="nextFeaturedSlide"
                class="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none">
                <span
                    class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70 group-focus:outline-none">
                    <svg class="w-4 h-4 text-white dark:text-gray-800 rtl:rotate-180" aria-hidden="true"
                        xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 6 10">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                            d="m1 9 4-4-4-4" />
                    </svg>
                    <span class="sr-only">Next</span>
                </span>
            </button>
        </div>
    </section>
    <section class="bg-gray-50 py-8 antialiased dark:bg-gray-900 md:py-12">
        <div class="mx-auto max-w-screen-xl px-4 2xl:px-0">
            <!-- Heading & Filters -->
            <div class="mb-4 items-end justify-between space-y-4 sm:flex sm:space-y-0 md:mb-8">
                <div>

                    <h2 class="mt-3 text-xl font-semibold text-gray-900 dark:text-white sm:text-2xl">{{ $t("Popular Courses") }}
                    </h2>
                </div>

            </div>
            <div class="mb-4 grid gap-4 sm:grid-cols-2 md:mb-8 lg:grid-cols-3 xl:grid-cols-4">
                <div v-for="course in firstFourCourses" :key="course.id" class="rounded-lg border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-gray-800">
    <div class="h-56 w-full">
        <a href="#">
            <img v-if="getImageUrl(course.image)"
                class="mx-auto h-full w-full object-cover rounded-t-lg"
                :src="getImageUrl(course.image)"
                :alt="course.arName || course.enName" />
            <div v-else class="mx-auto h-full w-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center rounded-t-lg">
                <svg class="w-16 h-16 text-gray-400 dark:text-gray-500" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fill-rule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clip-rule="evenodd"></path>
                </svg>
            </div>
        </a>
    </div>
    <div class="pt-6">
        <div class="mb-4 flex items-center justify-between gap-4">
            <span v-if="course.isPaid && course.courseFees > 0"
                class="me-2 rounded bg-primary-100 px-2.5 py-0.5 text-xs font-medium text-primary-800 dark:bg-primary-900 dark:text-primary-300">
                {{ currentLocale === 'ar' ? 'مدفوعة' : 'Paid' }}
            </span>
            <span v-else
                class="me-2 rounded bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900 dark:text-green-300">
                {{ currentLocale === 'ar' ? 'مجانية' : 'Free' }}
            </span>

            <!-- <div class="flex items-center justify-end gap-1">
                <button type="button" data-tooltip-target="tooltip-quick-look"
                    class="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">
                    <span class="sr-only"> Quick look </span>
                    <svg class="h-5 w-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                        width="24" height="24" fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" stroke-width="2"
                            d="M21 12c0 1.2-4.03 6-9 6s-9-4.8-9-6c0-1.2 4.03-6 9-6s9 4.8 9 6Z" />
                        <path stroke="currentColor" stroke-width="2"
                            d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
                    </svg>
                </button>

                <button type="button" data-tooltip-target="tooltip-add-to-favorites"
                    class="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white">
                    <span class="sr-only"> Add to Favorites </span>
                    <svg class="h-5 w-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
                        fill="none" viewBox="0 0 24 24">
                        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
                            stroke-width="2" d="M12 6C6.5 1 1 8 5.8 13l6.2 7 6.2-7C23 8 17.5 1 12 6Z" />
                    </svg>
                </button>
            </div> -->
        </div>

        <a href="#"
            class="text-lg font-semibold leading-tight text-gray-900 hover:underline dark:text-white">
            {{ currentLocale === 'ar' ? course.arName : course.enName }}
        </a>

        <div class="mt-2 flex items-center gap-2">
            <div class="flex items-center">
                <!-- Dynamic star rating -->
                <svg v-for="star in 5" :key="star"
                    class="h-4 w-4"
                    :class="star <= Math.floor(course.averageRating || 0) ? 'text-yellow-400' : 'text-gray-300'"
                    aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M13.8 4.2a2 2 0 0 0-3.6 0L8.4 8.4l-4.6.3a2 2 0 0 0-1.1 3.5l3.5 3-1 4.4c-.5 1.7 1.4 3 2.9 2.1l3.9-2.3 3.9 2.3c1.5 1 3.4-.4 3-2.1l-1-4.4 3.4-3a2 2 0 0 0-1.1-3.5l-4.6-.3-1.8-4.2Z" />
                </svg>
            </div>

            <p v-if="course.averageRating" class="text-sm font-medium text-gray-900 dark:text-white">
                {{ course.averageRating.toFixed(1) }}
            </p>
            <p v-else class="text-sm font-medium text-gray-500 dark:text-gray-400">
                {{ currentLocale === 'ar' ? 'جديد' : 'New' }}
            </p>
            <p v-if="course.totalEnrollments" class="text-sm font-medium text-gray-500 dark:text-gray-400">
                ({{ course.totalEnrollments }})
            </p>
        </div>

        <!-- Course details -->
        <div class="mt-2 text-sm text-gray-600 dark:text-gray-400">
            <p v-if="course.totalMinutes">
                <span class="font-medium">{{ currentLocale === 'ar' ? 'المدة:' : 'Duration:' }}</span>
                {{ Math.floor(course.totalMinutes / 60) }}h {{ course.totalMinutes % 60 }}m
            </p>
            <!-- <p v-if="course.effort">
                <span class="font-medium">{{ currentLocale === 'ar' ? 'الجهد المطلوب:' : 'Effort:' }}</span>
                {{ course.effort }}
            </p> -->
            <p v-if="course.certificate">
                <span class="font-medium">{{ currentLocale === 'ar' ? 'الشهادة:' : 'Certificate:' }}</span>
                {{ course.certificate }}
            </p>
        </div>

        <div class="mt-4 flex items-center justify-between gap-4">
            <div>
                <p v-if="course.isPaid && course.courseFees > 0" 
                   class="text-2xl font-extrabold leading-tight text-gray-900 dark:text-white">
                    ${{ course.courseFees }}
                </p>
                <p v-else class="text-2xl font-extrabold leading-tight text-green-600 dark:text-green-400">
                    {{ currentLocale === 'ar' ? 'مجاني' : 'Free' }}
                </p>
                <p v-if="course.isPaid && course.certificateCost > 0" 
                   class="text-sm text-gray-500 dark:text-gray-400">
                    {{ currentLocale === 'ar' ? 'رسوم الشهادة:' : 'Certificate:' }} ${{ course.certificateCost }}
                </p>
            </div>

            <router-link
  :to="`/courses/${course.id}`"
  class="inline-flex items-center rounded-lg px-5 py-2.5 text-sm font-medium focus:outline-none focus:ring-4"
  :class="[
    course.isActive && course.isAdminApproved 
      ? 'bg-primary-700 text-white hover:bg-primary-800 focus:ring-primary-300 dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800'
      : 'bg-gray-400 text-gray-700 cursor-not-allowed pointer-events-none'
  ]"
>
  <svg class="-ms-2 me-2 h-5 w-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"
    width="24" height="24" fill="none" viewBox="0 0 24 24">
    <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"
      stroke-width="2"
      d="M4 4h1.5L8 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm.75-3H7.5M11 7H6.312M17 4v6m-3-3h6" />
  </svg>
  {{ currentLocale === 'ar'
    ? (course.isPaid ? 'اشتراك الآن' : 'التسجيل الآن')
    : (course.isPaid ? 'Buy Now' : 'Enroll Now') }}
</router-link>
        </div>

        <!-- Additional course info -->
        <div class="mt-3 flex flex-wrap gap-2 text-xs">
            <span v-if="course.isFeatured" 
                class="rounded bg-yellow-100 px-2 py-1 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300">
                {{ currentLocale === 'ar' ? 'مميزة' : 'Featured' }}
            </span>
            <span v-if="course.isPrerecorded" 
                class="rounded bg-blue-100 px-2 py-1 text-blue-800 dark:bg-blue-900 dark:text-blue-300">
                {{ currentLocale === 'ar' ? 'مسجلة مسبقاً' : 'Pre-recorded' }}
            </span>
            <span v-else 
                class="rounded bg-red-100 px-2 py-1 text-red-800 dark:bg-red-900 dark:text-red-300">
                {{ currentLocale === 'ar' ? 'مباشرة' : 'Live' }}
            </span>
            <span class="rounded bg-gray-100 px-2 py-1 text-gray-800 dark:bg-gray-700 dark:text-gray-300">
                {{ course.language === 'Arabic' ? 'عربي' : 'English' }}
            </span>
        </div>
    </div>
</div>
                

            </div>
            <div class="w-full text-center">
                <button type="button"
                    class="rounded-lg border border-gray-200 bg-white px-5 py-2.5 text-sm font-medium text-gray-900 hover:bg-gray-100 hover:text-primary-700 focus:z-10 focus:outline-none focus:ring-4 focus:ring-gray-100 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-400 dark:hover:bg-gray-700 dark:hover:text-white dark:focus:ring-gray-700">Show
                    more</button>
            </div>
        </div>
    </section>

    <!-- Statistics Section -->
    <section class="bg-white dark:bg-gray-800 py-12 md:py-16">
        <div class="mx-auto max-w-screen-xl px-4">
            <div class="mb-8 text-center">
                <h2 class="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {{ $t("Platform Statistics") }}
                </h2>
                <p class="text-gray-600 dark:text-gray-400">
                    {{ $t("Join thousands of learners achieving their goals") }}
                </p>
            </div>
            <div class="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <div v-for="statistic in statistics" :key="statistic.id" class="text-center">
                    <div v-if="statistic.icon" class="flex justify-center items-center mb-4 w-16 h-16 mx-auto rounded-full bg-blue-100 lg:h-20 lg:w-20 dark:bg-blue-900">
                        <div v-html="statistic.icon" class="w-8 h-8 lg:w-10 lg:h-10 text-blue-600 dark:text-blue-300"></div>
                    </div>
                    <h3 class="mb-2 text-4xl font-extrabold text-gray-900 dark:text-white">
                        {{ statistic.value.toLocaleString() }}+
                    </h3>
                    <p class="text-gray-600 dark:text-gray-400 font-medium">
                        {{ currentLocale === 'ar' ? statistic.arLabel : statistic.enLabel }}
                    </p>
                </div>
            </div>
        </div>
    </section>

    <section class="bg-gray-50 py-8 dark:bg-gray-900 md:py-12">
        <div class="mx-auto max-w-screen-xl px-4">
            <div class="mb-4 text-center">
                <h2 class="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {{ $t("Explore by Category") }}
                </h2>
                <p class="text-gray-600 dark:text-gray-400">
                    {{ $t("Browse courses by subject area") }}
                </p>
            </div>
            <div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                <div v-for="category in firstThreeCategories"
     :key="category.id"
     class="p-6 bg-white rounded-lg border border-gray-200 shadow-sm dark:bg-gray-800 dark:border-gray-700">
    
    <!-- Category Image (if available) -->
    <div v-if="category.image" class="w-full h-32 mb-4">
        <img :src="getImageUrl(category.image)"
             :alt="category.name"
             class="w-full h-full object-cover rounded-lg">
    </div>
    
    <!-- Status Badge -->
    <span :class="[
        'text-xs font-medium inline-flex items-center px-2.5 py-0.5 rounded',
        category.isActive 
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300'
            : 'bg-gray-100 text-gray-900 dark:bg-gray-700 dark:text-gray-300'
    ]">
        {{ category.isActive ? (currentLocale === 'ar' ? 'نشط' : 'Active') : (currentLocale === 'ar' ? 'غير نشط' : 'Inactive') }}
    </span>
    
    <!-- Category Name -->
    <h3 class="text-2xl font-bold leading-tight text-gray-900 dark:text-white">
        {{ currentLocale === 'ar' ? category.name : category.enName }}
    </h3>
    
    <!-- Course Count (if courses are loaded) -->
    <div class="flex items-center gap-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
        <span v-if="category.courses && category.courses.length">
            {{ category.courses.length }} {{ currentLocale === 'ar' ? 'دورة' : 'courses' }}
        </span>
        <span v-if="!category.isActive" class="text-red-600 dark:text-red-400">
            {{ currentLocale === 'ar' ? 'غير متاح حالياً' : 'Currently Unavailable' }}
        </span>
    </div>

    <!-- Explore Button - only show if category is active -->
    <a v-if="category.isActive"
       :href="`/categories/${category.id}`"
       title=""
       class="mt-4 text-white bg-primary-700 justify-center hover:bg-primary-800 inline-flex items-center focus:ring-4 focus:outline-none focus:ring-primary-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-primary-600 dark:hover:bg-primary-700 dark:focus:ring-primary-800"
       role="button">
        {{ currentLocale === 'ar' ? 'استكشف الدورات' : 'Explore Courses' }}
        <svg aria-hidden="true"
             class="w-5 h-5 ml-2 -mr-1 rtl:mr-2 rtl:-ml-1"
             xmlns="http://www.w3.org/2000/svg"
             viewBox="0 0 20 20"
             fill="currentColor">
            <path fill-rule="evenodd"
                  d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                  clip-rule="evenodd" />
        </svg>
    </a>

    <!-- Disabled button for inactive categories -->
    <button v-else
            disabled
            class="mt-4 text-gray-500 bg-gray-300 cursor-not-allowed inline-flex items-center focus:outline-none font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-gray-600 dark:text-gray-400">
        {{ currentLocale === 'ar' ? 'غير متاح' : 'Unavailable' }}
    </button>
</div>

            </div>
        </div>
    </section>
    

<section class="bg-white dark:bg-gray-900">
    <div class="py-8 px-4 mx-auto max-w-screen-xl sm:py-16 lg:px-6">
        <div class="max-w-screen-md mb-8 lg:mb-16">
            <h2 class="mb-4 text-4xl tracking-tight font-extrabold text-gray-900 dark:text-white">
                {{ $t("Why Choose") }} {{ platformName || $t("Aleem Platform") }}
            </h2>
            <p class="text-gray-500 sm:text-xl dark:text-gray-400">
                {{ $t("Discover the features that make our platform the best choice for your learning journey") }}
            </p>
        </div>
        <div class="space-y-8 md:grid md:grid-cols-2 lg:grid-cols-3 md:gap-12 md:space-y-0">
                <div>
                    <div
                        class="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-primary-100 lg:h-12 lg:w-12 dark:bg-primary-900">
                        <svg class="w-5 h-5 text-primary-600 lg:w-6 lg:h-6 dark:text-primary-300" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path d="M2 6a2 2 0 012-2h6a2 2 0 012 2v8a2 2 0 01-2 2H4a2 2 0 01-2-2V6zM14.553 7.106A1 1 0 0014 8v4a1 1 0 00.553.894l2 1A1 1 0 0018 13V7a1 1 0 00-1.447-.894l-2 1z"></path>
                        </svg>
                    </div>
                    <h3 class="mb-2 text-xl font-bold dark:text-white">{{$t("Live & Pre-recorded Classes")}}</h3>
                    <p class="text-gray-500 dark:text-gray-400">{{$t("Access high-quality video content anytime. Join live sessions or watch pre-recorded lectures at your own pace.")}}</p>
                </div>
                <div>
                    <div
                        class="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-primary-100 lg:h-12 lg:w-12 dark:bg-primary-900">
                        <svg class="w-5 h-5 text-primary-600 lg:w-6 lg:h-6 dark:text-primary-300" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 11.788 1.838L7.667 9.088l1.94.831a1 1 0 00.787 0l7-3a1 1 0 000-1.838l-7-3zM3.31 9.397L5 10.12v4.102a8.969 8.969 0 00-1.05-.174 1 1 0 01-.89-.89 11.115 11.115 0 01.25-3.762zM9.3 16.573A9.026 9.026 0 007 14.935v-3.957l1.818.78a3 3 0 002.364 0l5.508-2.361a11.026 11.026 0 01.25 3.762 1 1 0 01-.89.89 8.968 8.968 0 00-5.35 2.524 1 1 0 01-1.4 0zM6 18a1 1 0 001-1v-2.065a8.935 8.935 0 00-2-.712V17a1 1 0 001 1z">
                            </path>
                        </svg>
                    </div>
                    <h3 class="mb-2 text-xl font-bold dark:text-white">{{$t("Expert Instructors")}}</h3>
                    <p class="text-gray-500 dark:text-gray-400">{{$t("Learn from industry experts and experienced educators who are passionate about sharing their knowledge.")}}</p>
                </div>
                <div>
                    <div
                        class="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-primary-100 lg:h-12 lg:w-12 dark:bg-primary-900">
                        <svg class="w-5 h-5 text-primary-600 lg:w-6 lg:h-6 dark:text-primary-300" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M6 6V5a3 3 0 013-3h2a3 3 0 013 3v1h2a2 2 0 012 2v3.57A22.952 22.952 0 0110 13a22.95 22.95 0 01-8-1.43V8a2 2 0 012-2h2zm2-1a1 1 0 011-1h2a1 1 0 011 1v1H8V5zm1 5a1 1 0 011-1h.01a1 1 0 110 2H10a1 1 0 01-1-1z"
                                clip-rule="evenodd"></path>
                            <path
                                d="M2 13.692V16a2 2 0 002 2h12a2 2 0 002-2v-2.308A24.974 24.974 0 0110 15c-2.796 0-5.487-.46-8-1.308z">
                            </path>
                        </svg>
                    </div>
                    <h3 class="mb-2 text-xl font-bold dark:text-white">{{$t("Verified Certificates")}}</h3>
                    <p class="text-gray-500 dark:text-gray-400">{{$t("Earn recognized certificates upon course completion to showcase your achievements and boost your career.")}}</p>
                </div>
                <div>
                    <div
                        class="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-primary-100 lg:h-12 lg:w-12 dark:bg-primary-900">
                        <svg class="w-5 h-5 text-primary-600 lg:w-6 lg:h-6 dark:text-primary-300" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path fill-rule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                clip-rule="evenodd"></path>
                        </svg>
                    </div>
                    <h3 class="mb-2 text-xl font-bold dark:text-white">{{$t("Flexible Schedule")}}</h3>
                    <p class="text-gray-500 dark:text-gray-400">{{$t("Study at your own pace with 24/7 access to course materials. Balance learning with your other commitments.")}}</p>
                </div>
                <div>
                    <div
                        class="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-primary-100 lg:h-12 lg:w-12 dark:bg-primary-900">
                        <svg class="w-5 h-5 text-primary-600 lg:w-6 lg:h-6 dark:text-primary-300" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3zM6 8a2 2 0 11-4 0 2 2 0 014 0zM16 18v-3a5.972 5.972 0 00-.75-2.906A3.005 3.005 0 0119 15v3h-3zM4.75 12.094A5.973 5.973 0 004 15v3H1v-3a3 3 0 013.75-2.906z"></path>
                        </svg>
                    </div>
                    <h3 class="mb-2 text-xl font-bold dark:text-white">{{$t("Community Support")}}</h3>
                    <p class="text-gray-500 dark:text-gray-400">{{$t("Connect with fellow learners, share insights, and get help from our supportive community and instructors.")}}</p>
                </div>
                <div>
                    <div
                        class="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-primary-100 lg:h-12 lg:w-12 dark:bg-primary-900">
                        <svg class="w-5 h-5 text-primary-600 lg:w-6 lg:h-6 dark:text-primary-300" fill="currentColor"
                            viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <path
                                d="M8.433 7.418c.155-.103.346-.196.567-.267v1.698a2.305 2.305 0 01-.567-.267C8.07 8.34 8 8.114 8 8c0-.114.07-.34.433-.582zM11 12.849v-1.698c.22.071.412.164.567.267.364.243.433.468.433.582 0 .114-.07.34-.433.582a2.305 2.305 0 01-.567.267z">
                            </path>
                            <path fill-rule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-13a1 1 0 10-2 0v.092a4.535 4.535 0 00-1.676.662C6.602 6.234 6 7.009 6 8c0 .99.602 1.765 1.324 2.246.48.32 1.054.545 1.676.662v1.941c-.391-.127-.68-.317-.843-.504a1 1 0 10-1.51 1.31c.562.649 1.413 1.076 2.353 1.253V15a1 1 0 102 0v-.092a4.535 4.535 0 001.676-.662C13.398 13.766 14 12.991 14 12c0-.99-.602-1.765-1.324-2.246A4.535 4.535 0 0011 9.092V7.151c.391.127.68.317.843.504a1 1 0 101.511-1.31c-.563-.649-1.413-1.076-2.354-1.253V5z"
                                clip-rule="evenodd"></path>
                        </svg>
                    </div>
                    <h3 class="mb-2 text-xl font-bold dark:text-white">{{$t("Affordable Pricing")}}</h3>
                    <p class="text-gray-500 dark:text-gray-400">{{$t("Access quality education at competitive prices. Many free courses available with optional paid certificates.")}}</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials Section -->
    <section v-if="testimonials.length > 0" class="bg-gray-50 dark:bg-gray-900 py-8 md:py-12">
        <div class="mx-auto max-w-screen-xl px-4">
            <div class="mb-8 text-center">
                <h2 class="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {{ $t("What Our Students Say") }}
                </h2>
                <p class="text-gray-600 dark:text-gray-400">
                    {{ $t("Success stories from our learning community") }}
                </p>
            </div>

            <div id="testimonials-carousel" class="relative" data-carousel="static"
                 @mouseenter="stopTestimonialCarousel"
                 @mouseleave="startTestimonialCarousel">
                <!-- Carousel wrapper -->
                <div class="relative h-auto overflow-hidden rounded-lg md:h-96">
                    <!-- Testimonial items -->
                    <div v-for="(testimonial, index) in testimonials"
                         :key="testimonial.id"
                         v-show="currentTestimonialSlide === index"
                         class="duration-700 ease-in-out transition-opacity">
                        <div class="flex items-center justify-center h-full p-6">
                            <div class="max-w-4xl bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                                <div class="flex flex-col md:flex-row items-center md:items-start gap-6">
                                    <!-- Avatar -->
                                    <div class="flex-shrink-0">
                                        <img class="w-24 h-24 rounded-full object-cover border-4 border-primary-500"
                                             :src="getImageUrl(testimonial.studentImage)"
                                             :alt="currentLocale === 'ar' ? testimonial.studentName : testimonial.enStudentName">
                                    </div>

                                    <!-- Content -->
                                    <div class="flex-1 text-center md:text-left">
                                        <!-- Rating -->
                                        <div class="flex items-center justify-center md:justify-start mb-4">
                                            <svg v-for="star in 5" :key="star"
                                                 class="w-5 h-5"
                                                 :class="star <= testimonial.rating ? 'text-yellow-400' : 'text-gray-300'"
                                                 fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
                                            </svg>
                                        </div>

                                        <!-- Review -->
                                        <p class="text-lg text-gray-700 dark:text-gray-300 mb-4 italic">
                                            "{{ currentLocale === 'ar' ? testimonial.review : testimonial.enReview }}"
                                        </p>

                                        <!-- Student info -->
                                        <div>
                                            <h3 class="text-xl font-bold text-gray-900 dark:text-white">
                                                {{ currentLocale === 'ar' ? testimonial.studentName : testimonial.enStudentName }}
                                            </h3>
                                            <p class="text-sm text-gray-600 dark:text-gray-400">
                                                {{ currentLocale === 'ar' ? testimonial.courseName : testimonial.enCourseName }}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Slider indicators -->
                <div class="absolute z-30 flex -translate-x-1/2 bottom-5 left-1/2 space-x-3 rtl:space-x-reverse">
                    <button v-for="(testimonial, index) in testimonials"
                            :key="`indicator-${testimonial.id}`"
                            type="button"
                            @click="goToTestimonialSlide(index)"
                            :class="currentTestimonialSlide === index ? 'bg-gray-800 dark:bg-white' : 'bg-gray-300 dark:bg-gray-600'"
                            class="w-3 h-3 rounded-full hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors"
                            :aria-current="currentTestimonialSlide === index ? 'true' : 'false'"
                            :aria-label="`Slide ${index + 1}`"></button>
                </div>

                <!-- Slider controls - only show if more than 1 testimonial -->
                <button v-if="testimonials.length > 1"
                    type="button"
                    @click="prevTestimonialSlide"
                    class="absolute top-0 start-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none">
                    <span class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70">
                        <svg class="w-4 h-4 text-gray-800 dark:text-white rtl:rotate-180" fill="none" viewBox="0 0 6 10">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 1 1 5l4 4"/>
                        </svg>
                        <span class="sr-only">Previous</span>
                    </span>
                </button>
                <button v-if="testimonials.length > 1"
                    type="button"
                    @click="nextTestimonialSlide"
                    class="absolute top-0 end-0 z-30 flex items-center justify-center h-full px-4 cursor-pointer group focus:outline-none">
                    <span class="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/30 dark:bg-gray-800/30 group-hover:bg-white/50 dark:group-hover:bg-gray-800/60 group-focus:ring-4 group-focus:ring-white dark:group-focus:ring-gray-800/70">
                        <svg class="w-4 h-4 text-gray-800 dark:text-white rtl:rotate-180" fill="none" viewBox="0 0 6 10">
                            <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m1 9 4-4-4-4"/>
                        </svg>
                        <span class="sr-only">Next</span>
                    </span>
                </button>
            </div>
        </div>
    </section>

    <!-- Partners Section -->
    <section class="bg-white dark:bg-gray-800 py-12 md:py-16">
        <div class="mx-auto max-w-screen-xl px-4">
            <div class="mb-8 text-center">
                <h2 class="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {{ $t("Our Partners & Collaborators") }}
                </h2>
                <p class="text-gray-600 dark:text-gray-400">
                    {{ $t("Trusted by leading universities and organizations") }}
                </p>
            </div>

            <div class="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
                <div v-for="partner in partners"
                     :key="partner.id"
                     class="flex items-center justify-center">
                    <a v-if="partner.websiteUrl"
                       :href="partner.websiteUrl"
                       target="_blank"
                       rel="noopener noreferrer"
                       :title="currentLocale === 'ar' ? partner.name : partner.enName"
                       class="grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100">
                        <img :src="getImageUrl(partner.logoUrl)"
                             :alt="currentLocale === 'ar' ? partner.name : partner.enName"
                             class="h-16 w-auto object-contain">
                    </a>
                    <div v-else
                         :title="currentLocale === 'ar' ? partner.name : partner.enName"
                         class="grayscale opacity-70">
                        <img :src="getImageUrl(partner.logoUrl)"
                             :alt="currentLocale === 'ar' ? partner.name : partner.enName"
                             class="h-16 w-auto object-contain">
                    </div>
                </div>
            </div>
        </div>
    </section>

    <footer class="bg-white rounded-lg shadow dark:bg-gray-900">
        <div class="w-full max-w-screen-xl mx-auto p-4 md:py-8">
            <div class="sm:flex sm:items-center sm:justify-between">
                <router-link to="/" class="flex items-center mb-4 sm:mb-0 space-x-3 rtl:space-x-reverse">
                    <img v-if="websiteSettings?.smallLogo" :src="getImageUrl(websiteSettings.smallLogo)" class="h-8" :alt="platformName + ' Logo'" />
                    <img v-else src="../assets/logo.png" class="h-8" :alt="$t('Aleem Platform Logo')" />
                    <span class="self-center text-2xl font-semibold whitespace-nowrap dark:text-white">{{ platformName || $t("Aleem") }}</span>
                </router-link>
                <ul
                    class="flex flex-wrap items-center mb-6 text-sm font-medium text-gray-500 sm:mb-0 dark:text-gray-400">
                    <li>
                        <router-link to="/about" class="hover:underline me-4 md:me-6">{{ $t("About") }}</router-link>
                    </li>
                    <li>
                        <router-link to="/privacy" class="hover:underline me-4 md:me-6">{{ $t("Privacy Policy") }}</router-link>
                    </li>
                    <li>
                        <router-link to="/courses" class="hover:underline me-4 md:me-6">{{ $t("Courses") }}</router-link>
                    </li>
                    <li>
                        <router-link to="/contact" class="hover:underline">{{ $t("Contact") }}</router-link>
                    </li>
                </ul>
            </div>
            <hr class="my-6 border-gray-200 sm:mx-auto dark:border-gray-700 lg:my-8" />
            <span class="block text-sm text-gray-500 sm:text-center dark:text-gray-400">
                © 2025 {{ platformName || $t("Aleem Platform") }}. {{ $t("All Rights Reserved.") }}
            </span>
        </div>
    </footer>


</template>


<script>
import api from '@/services/api'
import { getImageUrl } from '@/utils/imageHelper'

export default {
  name: 'HomeView',
  data() {
    return {
        currentLocale: '',
      courses: [],
      categories: [],
      loading: true,
      currentFeaturedSlide: 0,
      currentTestimonialSlide: 0,
      statistics: [],
      testimonials: [],
      partners: [],
      featuredCarouselInterval: null,
      testimonialCarouselInterval: null,
      websiteSettings: null
    }
  },
  computed: {
    firstFourCourses() {
      return this.courses.slice(0, 4)
    },
    firstThreeCategories() {
      return this.categories.slice(0, 3)
    },
    featuredCourses() {
      // Get featured courses, or fallback to first 5 courses if none are featured
      const featured = this.courses.filter(course => course.isFeatured)
      return featured.length > 0 ? featured.slice(0, 5) : this.courses.slice(0, 5)
    },
    activeTestimonials() {
      return this.testimonials.filter(t => t.isActive)
    },
    activePartners() {
      return this.partners.filter(p => p.isActive)
    },
    platformName() {
      if (!this.websiteSettings) return this.$t("Aleem Platform")
      return this.currentLocale === 'ar' ? this.websiteSettings.arName : this.websiteSettings.enName
    },
    lastAddedCourse() {
      // Get the most recently added course (assuming courses are sorted by creation date)
      if (this.courses.length === 0) return null
      // Sort by id descending to get the latest course
      const sortedCourses = [...this.courses].sort((a, b) => b.id - a.id)
      return sortedCourses[0]
    }
  },
  methods: {
    stripTags(text) {
      return text.replace(/<[^>]*>/g, '');
    },
    getImageUrl(imagePath) {
      return getImageUrl(imagePath)
    },
    formatDate(dateString) {
      const date = new Date(dateString)
      const options = { year: 'numeric', month: 'long', day: 'numeric' }
      return date.toLocaleDateString(this.currentLocale === 'ar' ? 'ar-EG' : 'en-US', options)
    },
    // Featured courses carousel methods
    nextFeaturedSlide() {
      this.currentFeaturedSlide = (this.currentFeaturedSlide + 1) % this.featuredCourses.length
    },
    prevFeaturedSlide() {
      this.currentFeaturedSlide = (this.currentFeaturedSlide - 1 + this.featuredCourses.length) % this.featuredCourses.length
    },
    goToFeaturedSlide(index) {
      this.currentFeaturedSlide = index
    },
    // Testimonials carousel methods
    nextTestimonialSlide() {
      if (this.testimonials.length === 0) return
      this.currentTestimonialSlide = (this.currentTestimonialSlide + 1) % this.testimonials.length
    },
    prevTestimonialSlide() {
      if (this.testimonials.length === 0) return
      this.currentTestimonialSlide = (this.currentTestimonialSlide - 1 + this.testimonials.length) % this.testimonials.length
    },
    goToTestimonialSlide(index) {
      if (index >= 0 && index < this.testimonials.length) {
        this.currentTestimonialSlide = index
      }
    },
    // Auto-play methods
    startFeaturedCarousel() {
      if (this.featuredCourses.length > 1) {
        this.featuredCarouselInterval = setInterval(() => {
          this.nextFeaturedSlide()
        }, 5000) // Change slide every 5 seconds
      }
    },
    stopFeaturedCarousel() {
      if (this.featuredCarouselInterval) {
        clearInterval(this.featuredCarouselInterval)
        this.featuredCarouselInterval = null
      }
    },
    startTestimonialCarousel() {
      if (this.testimonials.length > 1) {
        this.testimonialCarouselInterval = setInterval(() => {
          this.nextTestimonialSlide()
        }, 7000) // Change slide every 7 seconds
      }
    },
    stopTestimonialCarousel() {
      if (this.testimonialCarouselInterval) {
        clearInterval(this.testimonialCarouselInterval)
        this.testimonialCarouselInterval = null
      }
    }
  },
  async mounted() {
    this.currentLocale= localStorage.getItem('selectedLanguage') || 'en';

    try {
        // Fetch website settings
        try {
          const settingsResponse = await api.getWebsiteSettings()
          if (Array.isArray(settingsResponse.data) && settingsResponse.data.length > 0) {
            this.websiteSettings = settingsResponse.data[0]
          } else if (!Array.isArray(settingsResponse.data)) {
            this.websiteSettings = settingsResponse.data
          }
        } catch (error) {
          console.error('Error loading website settings:', error)
          this.websiteSettings = null
        }

        // Fetch courses and categories
        const response = await api.getCourses()
        const responseCategories = await api.getCategories()

        this.courses = response.data
        this.categories = responseCategories.data

        // Fetch statistics
        try {
          const statisticsResponse = await api.getPlatformStatistics()
          this.statistics = (statisticsResponse.data || [])
            .filter(stat => stat.isActive)
            .sort((a, b) => a.displayOrder - b.displayOrder)
        } catch (error) {
          console.error('Error loading statistics:', error)
          this.statistics = []
        }

        // Fetch testimonials
        try {
          const testimonialsResponse = await api.getTestimonials()
          this.testimonials = (testimonialsResponse.data || [])
            .filter(testimonial => testimonial.isActive)
        } catch (error) {
          console.error('Error loading testimonials:', error)
          this.testimonials = []
        }

        // Fetch partners
        try {
          const partnersResponse = await api.getPartners()
          this.partners = (partnersResponse.data || [])
            .filter(partner => partner.isActive)
            .sort((a, b) => a.displayOrder - b.displayOrder)
        } catch (error) {
          console.error('Error loading partners:', error)
          this.partners = []
        }

        // Carousels will be controlled by Vue methods instead of Flowbite JavaScript

        // Start auto-play for carousels after data is loaded
        this.$nextTick(() => {
          this.startFeaturedCarousel()
          this.startTestimonialCarousel()
        })
    } catch (error) {
      console.error('Error loading home page data:', error)
    } finally {
      this.loading = false
    }
  },
  beforeUnmount() {
    // Clean up intervals when component is destroyed
    this.stopFeaturedCarousel()
    this.stopTestimonialCarousel()
  }
}
</script>
