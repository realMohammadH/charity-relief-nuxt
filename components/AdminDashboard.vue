<template>
  <div class="container-responsive py-8">
    <div class="mb-8">
      <h1 class="text-3xl font-bold text-charity-green-700 mb-2">Admin Dashboard</h1>
      <p class="text-gray-600">Manage relief program applications and system settings</p>
    </div>

    <!-- Statistics Cards -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <UCard class="card-charity">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Total Applications</p>
            <p class="text-2xl font-bold text-charity-green-700">{{ stats.totalApplications }}</p>
          </div>
          <div class="text-3xl">📝</div>
        </div>
      </UCard>

      <UCard class="card-charity">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Unique Devices</p>
            <p class="text-2xl font-bold text-blue-600">{{ stats.totalIPs }}</p>
          </div>
          <div class="text-3xl">📱</div>
        </div>
      </UCard>

      <UCard class="card-charity">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Capacity Used</p>
            <p class="text-2xl font-bold text-orange-600">{{ stats.capacityPercentage }}%</p>
          </div>
          <div class="text-3xl">📊</div>
        </div>
      </UCard>

      <UCard class="card-charity">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-gray-600">Max Applications</p>
            <p class="text-2xl font-bold text-purple-600">{{ stats.maxApplications }}</p>
          </div>
          <div class="text-3xl">🎯</div>
        </div>
      </UCard>
    </div>

    <!-- Capacity Progress Bar -->
    <UCard class="mb-8">
      <template #header>
        <h3 class="text-lg font-semibold text-gray-800">Program Capacity</h3>
      </template>
      <div class="space-y-4">
        <div class="flex justify-between text-sm text-gray-600">
          <span>{{ stats.totalApplications }} of {{ stats.maxApplications }} applications</span>
          <span>{{ stats.capacityPercentage }}% full</span>
        </div>
        <div class="w-full bg-gray-200 rounded-full h-3">
          <div 
            class="h-3 rounded-full transition-all duration-500"
            :class="stats.capacityPercentage >= 90 ? 'bg-red-500' : stats.capacityPercentage >= 70 ? 'bg-orange-500' : 'bg-charity-green-500'"
            :style="{ width: `${Math.min(stats.capacityPercentage, 100)}%` }"
          ></div>
        </div>
        <div class="flex justify-between text-xs text-gray-500">
          <span>0</span>
          <span>{{ Math.floor(stats.maxApplications * 0.5) }}</span>
          <span>{{ stats.maxApplications }}</span>
        </div>
      </div>
    </UCard>

    <!-- Admin Controls -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
      <!-- Settings -->
      <UCard>
        <template #header>
          <h3 class="text-lg font-semibold text-gray-800">System Settings</h3>
        </template>
        <div class="space-y-6">
          <!-- Max Applications -->
          <UFormGroup label="Maximum Applications">
            <div class="flex space-x-2">
              <UInput
                v-model="maxApplications"
                type="number"
                min="1"
                max="10000"
                class="flex-1"
              />
              <UButton
                @click="updateMaxApplications"
                :loading="updatingSettings"
                class="btn-charity-primary"
              >
                Update
              </UButton>
            </div>
          </UFormGroup>

          <!-- Multiple Submissions Toggle -->
          <UFormGroup label="Allow Multiple Submissions">
            <div class="flex items-center justify-between">
              <span class="text-sm text-gray-600">
                Allow users to submit multiple applications from the same device
              </span>
              <UToggle
                v-model="allowMultipleSubmissions"
                @change="updateMultipleSubmissions"
              />
            </div>
          </UFormGroup>
        </div>
      </UCard>

      <!-- Quick Actions -->
      <UCard>
        <template #header>
          <h3 class="text-lg font-semibold text-gray-800">Quick Actions</h3>
        </template>
        <div class="space-y-4">
          <UButton
            @click="exportApplications"
            :loading="exporting"
            variant="outline"
            class="w-full"
          >
            <div class="mr-2">📥</div>
            Export Applications (CSV)
          </UButton>
          
          <UButton
            @click="refreshStats"
            :loading="refreshing"
            variant="outline"
            class="w-full"
          >
            <div class="mr-2">🔄</div>
            Refresh Statistics
          </UButton>
        </div>
      </UCard>
    </div>

    <!-- Recent Applications -->
    <UCard>
      <template #header>
        <div class="flex justify-between items-center">
          <h3 class="text-lg font-semibold text-gray-800">Recent Applications</h3>
          <UButton
            @click="loadApplications"
            :loading="loadingApplications"
            variant="ghost"
            size="sm"
          >
            🔄 Refresh
          </UButton>
        </div>
      </template>
      
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                ID Number
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Displaced From
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Submitted
              </th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                IP Address
              </th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="application in applications" :key="application.id" class="hover:bg-gray-50">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="text-sm font-medium text-gray-900">
                  {{ application.first_name }} {{ application.middle_name }} {{ application.last_name }}
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ application.id_number }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ application.displaced_place }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ formatDate(application.submitted_at) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                {{ application.ip_address }}
              </td>
            </tr>
          </tbody>
        </table>
        
        <div v-if="applications.length === 0" class="text-center py-8 text-gray-500">
          No applications found
        </div>
      </div>
    </UCard>
  </div>
</template>

<script setup>
import { toast } from 'vue3-toastify'

// Composables
const { getApplicationStats, getAllApplications, updateAdminSetting } = useApplicationService()

// Reactive data
const stats = ref({
  totalApplications: 0,
  totalIPs: 0,
  maxApplications: 1000,
  capacityPercentage: 0
})

const applications = ref([])
const maxApplications = ref(1000)
const allowMultipleSubmissions = ref(false)

const refreshing = ref(false)
const loadingApplications = ref(false)
const updatingSettings = ref(false)
const exporting = ref(false)

// Methods
const loadStats = async () => {
  try {
    const data = await getApplicationStats()
    stats.value = data
    maxApplications.value = data.maxApplications
  } catch (error) {
    console.error('Error loading stats:', error)
    toast.error('Failed to load statistics')
  }
}

const loadApplications = async () => {
  loadingApplications.value = true
  try {
    const data = await getAllApplications()
    applications.value = data.slice(0, 20) // Show only recent 20
  } catch (error) {
    console.error('Error loading applications:', error)
    toast.error('Failed to load applications')
  } finally {
    loadingApplications.value = false
  }
}

const refreshStats = async () => {
  refreshing.value = true
  try {
    await loadStats()
    toast.success('Statistics refreshed')
  } catch (error) {
    toast.error('Failed to refresh statistics')
  } finally {
    refreshing.value = false
  }
}

const updateMaxApplications = async () => {
  updatingSettings.value = true
  try {
    const result = await updateAdminSetting('max_applications', maxApplications.value)
    if (result.success) {
      await loadStats()
      toast.success('Maximum applications updated')
    } else {
      toast.error('Failed to update setting')
    }
  } catch (error) {
    console.error('Error updating max applications:', error)
    toast.error('Failed to update setting')
  } finally {
    updatingSettings.value = false
  }
}

const updateMultipleSubmissions = async () => {
  try {
    const result = await updateAdminSetting('allow_multiple_submissions', allowMultipleSubmissions.value)
    if (result.success) {
      toast.success('Multiple submissions setting updated')
    } else {
      toast.error('Failed to update setting')
    }
  } catch (error) {
    console.error('Error updating multiple submissions:', error)
    toast.error('Failed to update setting')
  }
}

const exportApplications = async () => {
  exporting.value = true
  try {
    const allApplications = await getAllApplications()
    
    // Create CSV content
    const headers = ['Name', 'ID Number', 'Displaced From', 'Current Situation', 'Submitted At', 'IP Address']
    const csvContent = [
      headers.join(','),
      ...allApplications.map(app => [
        `"${app.first_name} ${app.middle_name} ${app.last_name}".trim()`,
        `"${app.id_number}"`,
        `"${app.displaced_place}"`,
        `"${app.situation.replace(/"/g, '""')}"`,
        `"${formatDate(app.submitted_at)}"`,
        `"${app.ip_address}"`
      ].join(','))
    ].join('\n')

    // Download CSV
    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `relief-applications-${new Date().toISOString().split('T')[0]}.csv`
    link.click()
    window.URL.revokeObjectURL(url)
    
    toast.success('Applications exported successfully')
  } catch (error) {
    console.error('Error exporting applications:', error)
    toast.error('Failed to export applications')
  } finally {
    exporting.value = false
  }
}

const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Load data on component mount
onMounted(async () => {
  await loadStats()
  await loadApplications()
})
</script>
