<template>
  <div class="w-full max-w-4xl mx-auto">
    <UCard class="card-charity shadow-charity">
      <template #header>
        <div class="text-center pb-8">
          <h2 class="text-3xl font-bold text-charity-green-700 mb-2">
            Relief Program Application
          </h2>
          <p class="text-gray-600 max-w-2xl mx-auto">
            Please fill out all required fields to apply for our charity relief program. 
            All information will be kept confidential and secure.
          </p>
        </div>
      </template>

      <div class="px-8">
        <!-- Status Alerts -->
        <UAlert
          v-if="submitStatus === 'success'"
          color="green"
          variant="soft"
          class="mb-8 animate-bounce-gentle"
          :ui="{ wrapper: 'alert-success' }"
        >
          <template #title>Success!</template>
          <template #description>
            Your application has been submitted successfully! We will review your application and contact you soon.
          </template>
        </UAlert>

        <UAlert
          v-if="submitStatus === 'capacity_reached'"
          color="orange"
          variant="soft"
          class="mb-8"
          :ui="{ wrapper: 'alert-warning' }"
        >
          <template #title>Program Capacity Reached</template>
          <template #description>
            We sincerely appreciate your interest in our relief program. Unfortunately, we have reached our current capacity for applications. 
            Please stay connected with us through our social media channels for updates on future opportunities. 
            Thank you for your understanding.
          </template>
        </UAlert>

        <UAlert
          v-if="submitStatus === 'already_submitted'"
          color="blue"
          variant="soft"
          class="mb-8"
          :ui="{ wrapper: 'alert-info' }"
        >
          <template #title>Application Already Submitted</template>
          <template #description>
            Our records show that an application has already been submitted from this device. 
            If you believe this is an error, please contact our support team.
          </template>
        </UAlert>

        <UAlert
          v-if="submitStatus === 'error'"
          color="red"
          variant="soft"
          class="mb-8"
          :ui="{ wrapper: 'alert-error' }"
        >
          <template #title>Submission Error</template>
          <template #description>
            There was an error submitting your application. Please check your information and try again.
          </template>
        </UAlert>

        <!-- Form -->
        <form @submit.prevent="handleSubmit" class="space-y-8">
          <!-- Personal Information Section -->
          <div class="space-y-6">
            <div class="flex items-center space-x-2 pb-2 border-b border-gray-200">
              <div class="text-charity-green-600">👤</div>
              <h3 class="text-xl font-semibold text-gray-800">Personal Information</h3>
            </div>

            <!-- Name Fields -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <UFormGroup label="First Name" required :error="errors.firstName?.[0]">
                <UInput
                  v-model="formData.firstName"
                  placeholder="Enter first name"
                  :disabled="isSubmitting"
                  class="form-input"
                  :ui="{ wrapper: errors.firstName ? 'border-red-500 focus:ring-red-500' : '' }"
                />
              </UFormGroup>

              <UFormGroup label="Middle Name" :error="errors.middleName?.[0]">
                <UInput
                  v-model="formData.middleName"
                  placeholder="Enter middle name"
                  :disabled="isSubmitting"
                  class="form-input"
                  :ui="{ wrapper: errors.middleName ? 'border-red-500 focus:ring-red-500' : '' }"
                />
              </UFormGroup>

              <UFormGroup label="Last Name" required :error="errors.lastName?.[0]" class="sm:col-span-2 lg:col-span-1">
                <UInput
                  v-model="formData.lastName"
                  placeholder="Enter last name"
                  :disabled="isSubmitting"
                  class="form-input"
                  :ui="{ wrapper: errors.lastName ? 'border-red-500 focus:ring-red-500' : '' }"
                />
              </UFormGroup>
            </div>

            <!-- ID Number -->
            <UFormGroup label="ID Number" required :error="errors.idNumber?.[0]">
              <template #label>
                <div class="flex items-center space-x-2">
                  <div class="text-charity-green-600">🆔</div>
                  <span>ID Number <span class="text-red-500">*</span></span>
                </div>
              </template>
              <UInput
                v-model="formData.idNumber"
                placeholder="Enter your government-issued ID number"
                :disabled="isSubmitting"
                class="form-input"
                :ui="{ wrapper: errors.idNumber ? 'border-red-500 focus:ring-red-500' : '' }"
              />
            </UFormGroup>
          </div>

          <!-- Location Information Section -->
          <div class="space-y-6">
            <div class="flex items-center space-x-2 pb-2 border-b border-gray-200">
              <div class="text-charity-green-600">📍</div>
              <h3 class="text-xl font-semibold text-gray-800">Location Information</h3>
            </div>

            <!-- Displaced Place -->
            <UFormGroup label="Displaced From" required :error="errors.displacedPlace?.[0]">
              <UInput
                v-model="formData.displacedPlace"
                placeholder="Enter the place you were displaced from"
                :disabled="isSubmitting"
                class="form-input"
                :ui="{ wrapper: errors.displacedPlace ? 'border-red-500 focus:ring-red-500' : '' }"
              />
            </UFormGroup>

            <!-- Situation -->
            <UFormGroup label="Current Situation" required :error="errors.situation?.[0]">
              <UTextarea
                v-model="formData.situation"
                placeholder="Please describe your current situation and why you need assistance. Be as detailed as possible to help us understand your needs."
                :disabled="isSubmitting"
                class="form-textarea"
                :ui="{ wrapper: errors.situation ? 'border-red-500 focus:ring-red-500' : '' }"
                :rows="5"
              />
              <div class="flex justify-between items-center mt-1">
                <p v-if="errors.situation" class="text-sm text-red-600">{{ errors.situation[0] }}</p>
                <p class="text-xs text-gray-500 ml-auto">
                  {{ formData.situation.length }}/1000 characters
                </p>
              </div>
            </UFormGroup>
          </div>

          <!-- Documents Section -->
          <div class="space-y-6">
            <div class="flex items-center space-x-2 pb-2 border-b border-gray-200">
              <div class="text-charity-green-600">📎</div>
              <h3 class="text-xl font-semibold text-gray-800">Supporting Documents</h3>
            </div>

            <UFormGroup label="Upload Documents" required :error="errors.documents?.[0]">
              <div class="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-charity-green-400 transition-colors duration-200">
                <div class="text-6xl text-gray-400 mb-4">📤</div>
                <div class="space-y-3">
                  <p class="text-gray-600 font-medium">
                    Click to upload or drag and drop
                  </p>
                  <p class="text-sm text-gray-500">
                    PDF, PNG, JPG up to 5MB each (maximum 5 files)
                  </p>
                  <UButton
                    type="button"
                    variant="outline"
                    @click="$refs.fileInput?.click()"
                    :disabled="isSubmitting"
                    class="mt-4"
                  >
                    Choose Files
                  </UButton>
                </div>
                <input
                  ref="fileInput"
                  type="file"
                  multiple
                  accept=".pdf,.png,.jpg,.jpeg"
                  @change="handleFileUpload"
                  class="hidden"
                />
              </div>
              
              <!-- Display uploaded files -->
              <div v-if="formData.documents.length > 0" class="space-y-3 mt-4">
                <p class="text-sm font-medium text-gray-700">Uploaded Files:</p>
                <div
                  v-for="(file, index) in formData.documents"
                  :key="index"
                  class="flex items-center justify-between p-4 bg-gray-50 rounded-lg border"
                >
                  <div class="flex items-center space-x-3 min-w-0 flex-1">
                    <div class="text-gray-500 flex-shrink-0">📄</div>
                    <div class="min-w-0 flex-1">
                      <p class="text-gray-700 truncate">{{ file.name }}</p>
                      <p class="text-sm text-gray-500">{{ formatFileSize(file.size) }}</p>
                    </div>
                  </div>
                  <UButton
                    type="button"
                    variant="ghost"
                    size="sm"
                    @click="removeDocument(index)"
                    :disabled="isSubmitting"
                    class="flex-shrink-0 ml-2 text-red-500 hover:text-red-700 hover:bg-red-50"
                  >
                    ✕
                  </UButton>
                </div>
              </div>
            </UFormGroup>
          </div>

          <!-- Submit Button -->
          <div class="pt-8">
            <UButton
              type="submit"
              class="w-full btn-charity-primary h-14 text-lg font-semibold"
              :disabled="isSubmitting"
              :loading="isSubmitting"
            >
              <template v-if="isSubmitting">
                Submitting Application...
              </template>
              <template v-else>
                Submit Application
              </template>
            </UButton>
            <p class="text-sm text-gray-500 text-center mt-3">
              By submitting this form, you agree to our terms and conditions and privacy policy.
            </p>
          </div>
        </form>
      </div>
    </UCard>
  </div>
</template>

<script setup>
import { toast } from 'vue3-toastify'
import 'vue3-toastify/dist/index.css'

// Composables
const { validateForm, sanitizeFormData, formatErrorMessages } = useValidation()
const { submitApplication } = useApplicationService()

// Reactive data
const formData = ref({
  firstName: '',
  middleName: '',
  lastName: '',
  idNumber: '',
  displacedPlace: '',
  situation: '',
  documents: []
})

const errors = ref({})
const isSubmitting = ref(false)
const submitStatus = ref(null)

// Methods
const handleInputChange = (field, value) => {
  formData.value[field] = value
  
  if (errors.value[field]) {
    errors.value[field] = null
  }
}

const handleFileUpload = (event) => {
  const files = Array.from(event.target.files)
  const newDocuments = [...formData.value.documents, ...files]
  
  if (newDocuments.length > 5) {
    toast.error('Maximum 5 files allowed')
    return
  }

  formData.value.documents = newDocuments

  if (errors.value.documents) {
    errors.value.documents = null
  }
}

const removeDocument = (index) => {
  formData.value.documents = formData.value.documents.filter((_, i) => i !== index)
}

const formatFileSize = (bytes) => {
  if (bytes === 0) return '0 Bytes'
  const k = 1024
  const sizes = ['Bytes', 'KB', 'MB', 'GB']
  const i = Math.floor(Math.log(bytes) / Math.log(k))
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
}

const handleSubmit = async () => {
  isSubmitting.value = true
  submitStatus.value = null

  try {
    const cleanedData = sanitizeFormData(formData.value)
    const validation = validateForm({ ...cleanedData, documents: formData.value.documents })

    if (!validation.isValid) {
      errors.value = validation.errors
      const errorMessages = formatErrorMessages(validation.errors)
      toast.error(`Please fix the following errors: ${errorMessages.join(', ')}`)
      isSubmitting.value = false
      return
    }

    const ipAddress = await getClientIP()

    const applicationData = {
      first_name: cleanedData.firstName,
      middle_name: cleanedData.middleName,
      last_name: cleanedData.lastName,
      id_number: cleanedData.idNumber,
      displaced_place: cleanedData.displacedPlace,
      situation: cleanedData.situation,
      documents: formData.value.documents.map(file => ({
        name: file.name,
        size: file.size,
        type: file.type
      }))
    }

    const result = await submitApplication(applicationData, ipAddress)

    if (result.success) {
      submitStatus.value = 'success'
      toast.success(result.message)
      // Reset form
      formData.value = {
        firstName: '',
        middleName: '',
        lastName: '',
        idNumber: '',
        displacedPlace: '',
        situation: '',
        documents: []
      }
      errors.value = {}
    } else {
      if (result.error === 'CAPACITY_REACHED') {
        submitStatus.value = 'capacity_reached'
      } else if (result.error === 'ALREADY_SUBMITTED') {
        submitStatus.value = 'already_submitted'
      } else {
        submitStatus.value = 'error'
      }
      toast.error(result.message)
    }

  } catch (error) {
    console.error('Form submission error:', error)
    submitStatus.value = 'error'
    toast.error('An unexpected error occurred. Please try again.')
  } finally {
    isSubmitting.value = false
  }
}
</script>
