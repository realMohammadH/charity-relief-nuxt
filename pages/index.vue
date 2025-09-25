<template>
  <div class="min-h-screen flex flex-col bg-gradient-to-br from-charity-green-50 via-white to-charity-green-50">
    <!-- Header -->
    <AppHeader 
      :show-admin-button="currentView === 'form'"
      @admin-click="currentView = 'admin'"
      :is-admin-view="currentView === 'admin'"
      @back-click="currentView = 'form'"
    />
    
    <!-- Main Content -->
    <main class="flex-1">
      <div v-if="currentView === 'form'" class="container-responsive py-8 lg:py-12">
        <!-- Hero Section -->
        <div class="text-center space-y-6 mb-12 lg:mb-16 animate-fade-in">
          <div class="space-y-4">
            <h2 class="heading-responsive font-bold text-charity-green-700 leading-tight">
              Relief Program Application
            </h2>
            <p class="text-responsive text-gray-600 max-w-3xl mx-auto leading-relaxed">
              We're here to help those in need during difficult times. 
              Please fill out this application form to apply for our relief program. 
              All information will be kept confidential and used solely for program evaluation.
            </p>
          </div>
          
          <!-- Trust Indicators -->
          <div class="flex flex-wrap items-center justify-center gap-4 sm:gap-6 lg:gap-8 mt-8">
            <div class="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-charity-green-100">
              <div class="w-3 h-3 bg-charity-green-500 rounded-full animate-pulse"></div>
              <span class="text-sm font-medium text-gray-700">Secure & Confidential</span>
            </div>
            <div class="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-charity-green-100">
              <div class="w-3 h-3 bg-charity-green-500 rounded-full animate-pulse"></div>
              <span class="text-sm font-medium text-gray-700">Fast Processing</span>
            </div>
            <div class="flex items-center space-x-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm border border-charity-green-100">
              <div class="w-3 h-3 bg-charity-green-500 rounded-full animate-pulse"></div>
              <span class="text-sm font-medium text-gray-700">Free Support</span>
            </div>
          </div>
        </div>

        <!-- Application Form -->
        <div class="animate-slide-up">
          <ReliefApplicationForm />
        </div>

        <!-- Process Steps -->
        <div class="mt-16 lg:mt-20">
          <div class="text-center mb-12">
            <h3 class="text-2xl sm:text-3xl lg:text-4xl font-bold text-charity-green-700 mb-4">
              How It Works
            </h3>
            <p class="text-responsive text-gray-600 max-w-2xl mx-auto">
              Our simple three-step process ensures your application is handled efficiently and with care.
            </p>
          </div>
          
          <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div 
              v-for="(step, index) in processSteps" 
              :key="index"
              class="card-charity-hover p-8 text-center group"
              :style="{ animationDelay: `${index * 0.1}s` }"
            >
              <div class="text-5xl mb-4 group-hover:scale-110 transition-transform duration-200">
                {{ step.icon }}
              </div>
              <div class="w-14 h-14 bg-charity-green-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-charity-green-200 transition-colors duration-200">
                <span class="text-charity-green-700 font-bold text-xl">{{ step.step }}</span>
              </div>
              <h4 class="text-xl font-semibold text-charity-green-700 mb-3">
                {{ step.title }}
              </h4>
              <p class="text-gray-600 leading-relaxed">
                {{ step.description }}
              </p>
            </div>
          </div>
        </div>

        <!-- Important Notice -->
        <div class="mt-16 lg:mt-20">
          <div class="card-charity p-8 bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
            <div class="flex items-start space-x-4">
              <div class="flex-shrink-0">
                <div class="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span class="text-blue-600 text-xl">ℹ️</span>
                </div>
              </div>
              <div class="flex-1 min-w-0">
                <h3 class="text-xl font-semibold text-blue-800 mb-4">
                  Important Information
                </h3>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-blue-700">
                  <div v-for="info in importantInfo" :key="info" class="flex items-start space-x-2">
                    <span class="text-blue-500 mt-1">•</span>
                    <span>{{ info }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Admin Dashboard -->
      <div v-else class="animate-fade-in">
        <AdminDashboard />
      </div>
    </main>
    
    <!-- Footer -->
    <AppFooter />
  </div>
</template>

<script setup>
// Page metadata
useHead({
  title: 'Hand of Giving - Relief Program Application',
  meta: [
    { name: 'description', content: 'Apply for charity relief assistance through our secure and confidential application form. Hand of Giving is dedicated to helping those in need.' }
  ]
})

// Reactive data
const currentView = ref('form')

// Process steps data
const processSteps = [
  {
    step: "1",
    title: "Submit Application",
    description: "Fill out the form with your accurate information and upload required documents.",
    icon: "📝"
  },
  {
    step: "2", 
    title: "Review Process",
    description: "Our team will carefully review your application and verify the provided information.",
    icon: "🔍"
  },
  {
    step: "3",
    title: "Receive Support", 
    description: "If approved, you'll be contacted with details about the relief assistance available.",
    icon: "🤝"
  }
]

// Important information
const importantInfo = [
  "Applications are processed in the order they are received",
  "All information provided must be accurate and truthful",
  "Supporting documents are required for verification",
  "You will be contacted within 5-7 business days",
  "Only one application per household/device is allowed"
]
</script>
