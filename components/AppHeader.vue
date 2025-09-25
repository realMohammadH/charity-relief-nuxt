<template>
  <header class="bg-white shadow-sm border-b border-charity-green-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
    <div class="container-responsive py-4">
      <div class="flex items-center justify-between">
        <!-- Logo and Title -->
        <div class="flex items-center space-x-4">
          <div class="flex-shrink-0">
            <img 
              src="/logo.png" 
              alt="Hand of Giving Logo" 
              class="h-12 w-12 object-contain"
            />
          </div>
          <div class="min-w-0 flex-1">
            <h1 class="text-xl font-bold text-charity-green-700 truncate">
              Hand of Giving
            </h1>
            <p class="text-sm text-gray-600 hidden sm:block truncate">
              {{ isAdminView ? 'Admin Dashboard' : 'Relief Program Application' }}
            </p>
          </div>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center space-x-4">
          <UButton 
            v-if="isAdminView"
            @click="$emit('back-click')"
            variant="outline"
            class="btn-charity-secondary"
          >
            Back to Form
          </UButton>
          <div v-else class="flex items-center space-x-4">
            <UButton 
              v-if="showAdminButton"
              @click="$emit('admin-click')"
              variant="outline"
              class="btn-charity-secondary"
            >
              Admin Dashboard
            </UButton>
            <div class="flex items-center space-x-2 text-sm text-gray-600 bg-gray-50 px-4 py-2 rounded-full">
              <div class="w-4 h-4 text-red-500">❤️</div>
              <span class="font-medium">Making a difference together</span>
            </div>
          </div>
        </div>

        <!-- Mobile Menu Button -->
        <UButton
          variant="ghost"
          size="sm"
          class="md:hidden p-2 hover:bg-charity-green-50 transition-colors duration-200"
          @click="mobileMenuOpen = !mobileMenuOpen"
        >
          <div class="h-5 w-5 text-charity-green-600">
            {{ mobileMenuOpen ? '✕' : '☰' }}
          </div>
        </UButton>
      </div>

      <!-- Mobile Menu -->
      <div v-if="mobileMenuOpen" class="md:hidden mt-4 pt-4 border-t border-charity-green-100 animate-slide-up">
        <div class="space-y-3">
          <UButton 
            v-if="isAdminView"
            @click="handleMobileAction('back')"
            variant="outline"
            class="w-full btn-charity-secondary"
          >
            Back to Form
          </UButton>
          <div v-else class="space-y-3">
            <UButton 
              v-if="showAdminButton"
              @click="handleMobileAction('admin')"
              variant="outline"
              class="w-full btn-charity-secondary"
            >
              Admin Dashboard
            </UButton>
            <div class="flex items-center justify-center space-x-2 text-sm text-gray-600 bg-gray-50 px-4 py-3 rounded-lg">
              <div class="w-4 h-4 text-red-500">❤️</div>
              <span class="font-medium">Making a difference together</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup>
// Props
defineProps({
  showAdminButton: {
    type: Boolean,
    default: false
  },
  isAdminView: {
    type: Boolean,
    default: false
  }
})

// Emits
defineEmits(['admin-click', 'back-click'])

// Reactive data
const mobileMenuOpen = ref(false)

// Methods
const handleMobileAction = (action) => {
  if (action === 'admin') {
    $emit('admin-click')
  } else if (action === 'back') {
    $emit('back-click')
  }
  mobileMenuOpen.value = false
}
</script>
