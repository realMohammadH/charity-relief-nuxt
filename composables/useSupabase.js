import { createClient } from '@supabase/supabase-js'

export const useSupabase = () => {
  const config = useRuntimeConfig()
  
  const supabase = createClient(
    config.public.supabaseUrl,
    config.public.supabaseAnonKey
  )

  return supabase
}

// Get client IP address
export const getClientIP = async () => {
  try {
    const response = await fetch('https://api.ipify.org?format=json')
    const data = await response.json()
    return data.ip
  } catch (error) {
    console.error('Error getting IP:', error)
    return 'unknown'
  }
}

// Generate browser fingerprint
export const getBrowserFingerprint = () => {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')
  ctx.textBaseline = 'top'
  ctx.font = '14px Arial'
  ctx.fillText('Browser fingerprint', 2, 2)
  
  const fingerprint = [
    navigator.userAgent,
    navigator.language,
    screen.width + 'x' + screen.height,
    new Date().getTimezoneOffset(),
    canvas.toDataURL()
  ].join('|')
  
  return btoa(fingerprint).substring(0, 32)
}

// Application service
export const useApplicationService = () => {
  const supabase = useSupabase()

  const submitApplication = async (applicationData, ipAddress) => {
    try {
      // Check if IP has already submitted
      const { data: existingSubmissions, error: checkError } = await supabase
        .from('ip_submissions')
        .select('*')
        .eq('ip_address', ipAddress)

      if (checkError) {
        console.error('Error checking existing submissions:', checkError)
        return { success: false, error: 'DATABASE_ERROR', message: 'Database error occurred' }
      }

      // Check if multiple submissions are allowed
      const { data: settings } = await supabase
        .from('admin_settings')
        .select('*')
        .eq('key', 'allow_multiple_submissions')
        .single()

      const allowMultiple = settings?.value === 'true'

      if (!allowMultiple && existingSubmissions && existingSubmissions.length > 0) {
        return { 
          success: false, 
          error: 'ALREADY_SUBMITTED', 
          message: 'An application has already been submitted from this device.' 
        }
      }

      // Check capacity
      const { data: capacitySettings } = await supabase
        .from('admin_settings')
        .select('*')
        .eq('key', 'max_applications')
        .single()

      if (capacitySettings) {
        const { count } = await supabase
          .from('relief_applications')
          .select('*', { count: 'exact', head: true })

        if (count >= parseInt(capacitySettings.value)) {
          return {
            success: false,
            error: 'CAPACITY_REACHED',
            message: 'We have reached our current capacity for applications. Please check back later.'
          }
        }
      }

      // Submit application
      const { data: application, error: submitError } = await supabase
        .from('relief_applications')
        .insert([{
          ...applicationData,
          ip_address: ipAddress,
          browser_fingerprint: getBrowserFingerprint(),
          submitted_at: new Date().toISOString()
        }])
        .select()
        .single()

      if (submitError) {
        console.error('Error submitting application:', submitError)
        return { success: false, error: 'SUBMIT_ERROR', message: 'Failed to submit application' }
      }

      // Track IP submission
      await supabase
        .from('ip_submissions')
        .insert([{
          ip_address: ipAddress,
          browser_fingerprint: getBrowserFingerprint(),
          application_id: application.id,
          submitted_at: new Date().toISOString()
        }])

      return { 
        success: true, 
        message: 'Application submitted successfully!',
        applicationId: application.id
      }

    } catch (error) {
      console.error('Unexpected error:', error)
      return { success: false, error: 'UNEXPECTED_ERROR', message: 'An unexpected error occurred' }
    }
  }

  const getApplicationStats = async () => {
    try {
      const { count: totalApplications } = await supabase
        .from('relief_applications')
        .select('*', { count: 'exact', head: true })

      const { count: totalIPs } = await supabase
        .from('ip_submissions')
        .select('ip_address', { count: 'exact', head: true })

      const { data: maxApplicationsSettings } = await supabase
        .from('admin_settings')
        .select('*')
        .eq('key', 'max_applications')
        .single()

      const maxApplications = maxApplicationsSettings ? parseInt(maxApplicationsSettings.value) : 1000

      return {
        totalApplications: totalApplications || 0,
        totalIPs: totalIPs || 0,
        maxApplications,
        capacityPercentage: Math.round(((totalApplications || 0) / maxApplications) * 100)
      }
    } catch (error) {
      console.error('Error getting stats:', error)
      return {
        totalApplications: 0,
        totalIPs: 0,
        maxApplications: 1000,
        capacityPercentage: 0
      }
    }
  }

  const getAllApplications = async () => {
    try {
      const { data, error } = await supabase
        .from('relief_applications')
        .select('*')
        .order('submitted_at', { ascending: false })

      if (error) throw error
      return data || []
    } catch (error) {
      console.error('Error getting applications:', error)
      return []
    }
  }

  const updateAdminSetting = async (key, value) => {
    try {
      const { error } = await supabase
        .from('admin_settings')
        .upsert([{ key, value: value.toString() }])

      if (error) throw error
      return { success: true }
    } catch (error) {
      console.error('Error updating setting:', error)
      return { success: false, error }
    }
  }

  return {
    submitApplication,
    getApplicationStats,
    getAllApplications,
    updateAdminSetting
  }
}
