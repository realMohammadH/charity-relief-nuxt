export const useValidation = () => {
  // Validation rules
  const validateName = (name, fieldName) => {
    const errors = []
    
    if (!name || name.trim().length === 0) {
      errors.push(`${fieldName} is required`)
    } else if (name.trim().length < 2) {
      errors.push(`${fieldName} must be at least 2 characters`)
    } else if (name.trim().length > 50) {
      errors.push(`${fieldName} must be less than 50 characters`)
    } else if (!/^[a-zA-Z\s'-]+$/.test(name.trim())) {
      errors.push(`${fieldName} can only contain letters, spaces, hyphens, and apostrophes`)
    }
    
    return errors
  }

  const validateIdNumber = (idNumber) => {
    const errors = []
    
    if (!idNumber || idNumber.trim().length === 0) {
      errors.push('ID Number is required')
    } else if (idNumber.trim().length < 8) {
      errors.push('ID Number must be at least 8 characters')
    } else if (idNumber.trim().length > 20) {
      errors.push('ID Number must be less than 20 characters')
    } else if (!/^[a-zA-Z0-9]+$/.test(idNumber.trim())) {
      errors.push('ID Number can only contain letters and numbers')
    }
    
    return errors
  }

  const validateDisplacedPlace = (place) => {
    const errors = []
    
    if (!place || place.trim().length === 0) {
      errors.push('Displaced place is required')
    } else if (place.trim().length < 2) {
      errors.push('Displaced place must be at least 2 characters')
    } else if (place.trim().length > 200) {
      errors.push('Displaced place must be less than 200 characters')
    }
    
    return errors
  }

  const validateSituation = (situation) => {
    const errors = []
    
    if (!situation || situation.trim().length === 0) {
      errors.push('Current situation is required')
    } else if (situation.trim().length < 10) {
      errors.push('Current situation must be at least 10 characters')
    } else if (situation.trim().length > 1000) {
      errors.push('Current situation must be less than 1000 characters')
    }
    
    return errors
  }

  const validateDocuments = (documents) => {
    const errors = []
    
    if (!documents || documents.length === 0) {
      errors.push('At least one document is required')
    } else if (documents.length > 5) {
      errors.push('Maximum 5 documents allowed')
    } else {
      documents.forEach((file, index) => {
        // Check file type
        const allowedTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg']
        if (!allowedTypes.includes(file.type)) {
          errors.push(`File ${index + 1}: Only PDF, PNG, and JPG files are allowed`)
        }
        
        // Check file size (5MB = 5 * 1024 * 1024 bytes)
        const maxSize = 5 * 1024 * 1024
        if (file.size > maxSize) {
          errors.push(`File ${index + 1}: File size must be less than 5MB`)
        }
      })
    }
    
    return errors
  }

  // Main validation function
  const validateForm = (formData) => {
    const errors = {}
    let isValid = true

    // Validate first name
    const firstNameErrors = validateName(formData.firstName, 'First name')
    if (firstNameErrors.length > 0) {
      errors.firstName = firstNameErrors
      isValid = false
    }

    // Validate middle name (optional)
    if (formData.middleName && formData.middleName.trim().length > 0) {
      const middleNameErrors = validateName(formData.middleName, 'Middle name')
      if (middleNameErrors.length > 0) {
        errors.middleName = middleNameErrors
        isValid = false
      }
    }

    // Validate last name
    const lastNameErrors = validateName(formData.lastName, 'Last name')
    if (lastNameErrors.length > 0) {
      errors.lastName = lastNameErrors
      isValid = false
    }

    // Validate ID number
    const idNumberErrors = validateIdNumber(formData.idNumber)
    if (idNumberErrors.length > 0) {
      errors.idNumber = idNumberErrors
      isValid = false
    }

    // Validate displaced place
    const displacedPlaceErrors = validateDisplacedPlace(formData.displacedPlace)
    if (displacedPlaceErrors.length > 0) {
      errors.displacedPlace = displacedPlaceErrors
      isValid = false
    }

    // Validate situation
    const situationErrors = validateSituation(formData.situation)
    if (situationErrors.length > 0) {
      errors.situation = situationErrors
      isValid = false
    }

    // Validate documents
    const documentErrors = validateDocuments(formData.documents)
    if (documentErrors.length > 0) {
      errors.documents = documentErrors
      isValid = false
    }

    return { isValid, errors }
  }

  // Sanitize form data
  const sanitizeFormData = (formData) => {
    return {
      firstName: formData.firstName?.trim() || '',
      middleName: formData.middleName?.trim() || '',
      lastName: formData.lastName?.trim() || '',
      idNumber: formData.idNumber?.trim() || '',
      displacedPlace: formData.displacedPlace?.trim() || '',
      situation: formData.situation?.trim() || ''
    }
  }

  // Format error messages for display
  const formatErrorMessages = (errors) => {
    const messages = []
    Object.values(errors).forEach(errorArray => {
      if (Array.isArray(errorArray)) {
        messages.push(...errorArray)
      }
    })
    return messages
  }

  return {
    validateForm,
    sanitizeFormData,
    formatErrorMessages,
    validateName,
    validateIdNumber,
    validateDisplacedPlace,
    validateSituation,
    validateDocuments
  }
}
