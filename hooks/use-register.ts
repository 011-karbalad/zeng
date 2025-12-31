/**
 * Custom hook for registration flow
 * Manages state and business logic for 3-step registration process
 * 
 * This hook abstracts the registration logic from UI components,
 * making it easy to test and maintain.
 */

import { useState, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { sendOTP, verifyOTP, registerUser } from '@/lib/services/auth/auth.service'
import type { Locale } from '@/lib/i18n-config'

export type RegisterStep = 1 | 2 | 3

export interface RegisterFormData {
  phone: string // Format: +989XXXXXXXXX
  otpCode: string
  firstName: string
  lastName: string
  email: string
  age: string
  job: string
}

export interface RegisterErrors {
  phone?: string
  otpCode?: string
  firstName?: string
  lastName?: string
  email?: string
  age?: string
  job?: string
}

export function useRegister(lang: Locale) {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState<RegisterStep>(1)
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<RegisterErrors>({})
  const [formData, setFormData] = useState<RegisterFormData>({
    phone: '',
    otpCode: '',
    firstName: '',
    lastName: '',
    email: '',
    age: '',
    job: '',
  })

  /**
   * Step 1: Validate and send OTP
   */
  const handleSendOTP = useCallback(async () => {
    // Validate phone
    const phoneError = validatePhone(formData.phone)
    if (phoneError) {
      setErrors({ phone: phoneError })
      return false
    }

    setIsLoading(true)
    setErrors({})

    try {
      const response = await sendOTP({ phone: formData.phone })
      
      if (response.success) {
        setCurrentStep(2)
        return true
      } else {
        setErrors({ phone: response.message || 'Failed to send code' })
        return false
      }
    } catch (error) {
      setErrors({ phone: 'An error occurred. Please try again.' })
      return false
    } finally {
      setIsLoading(false)
    }
  }, [formData.phone])

  /**
   * Step 2: Verify OTP code
   */
  const handleVerifyOTP = useCallback(async () => {
    // Validate OTP code
    const codeError = validateOTPCode(formData.otpCode)
    if (codeError) {
      setErrors({ otpCode: codeError })
      return false
    }

    setIsLoading(true)
    setErrors({})

    try {
      const response = await verifyOTP({
        phone: formData.phone,
        code: formData.otpCode,
      })

      if (response.success) {
        setCurrentStep(3)
        return true
      } else {
        setErrors({ otpCode: response.message || 'Invalid code' })
        return false
      }
    } catch (error) {
      setErrors({ otpCode: 'An error occurred. Please try again.' })
      return false
    } finally {
      setIsLoading(false)
    }
  }, [formData.phone, formData.otpCode])

  /**
   * Step 3: Complete registration
   */
  const handleCompleteRegistration = useCallback(async () => {
    // Validate all fields
    const validationErrors = validateUserInfo(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return false
    }

    setIsLoading(true)
    setErrors({})

    try {
      const response = await registerUser({
        phone: formData.phone,
        firstName: formData.firstName.trim(),
        lastName: formData.lastName.trim(),
        email: formData.email.trim(),
        age: parseInt(formData.age, 10),
        job: formData.job.trim(),
      })

      if (response.success) {
        // TODO: Store token in localStorage/cookies when backend is ready
        // localStorage.setItem('authToken', response.token || '')
        
        // Redirect to dashboard
        router.push(`/${lang}/dashboard`)
        return true
      } else {
        // Handle field-specific errors if backend returns them
        setErrors({ 
          email: response.message || 'Registration failed',
        })
        return false
      }
    } catch (error) {
      setErrors({ email: 'An error occurred. Please try again.' })
      return false
    } finally {
      setIsLoading(false)
    }
  }, [formData, lang, router])

  /**
   * Go back to previous step
   */
  const goToPreviousStep = useCallback(() => {
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as RegisterStep)
      setErrors({})
    }
  }, [currentStep])

  /**
   * Update form field
   */
  const updateField = useCallback((field: keyof RegisterFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[field]
        return newErrors
      })
    }
  }, [errors])

  /**
   * Reset form (useful for testing or logout)
   */
  const resetForm = useCallback(() => {
    setCurrentStep(1)
    setFormData({
      phone: '',
      otpCode: '',
      firstName: '',
      lastName: '',
      email: '',
      age: '',
      job: '',
    })
    setErrors({})
  }, [])

  return {
    currentStep,
    formData,
    errors,
    isLoading,
    updateField,
    handleSendOTP,
    handleVerifyOTP,
    handleCompleteRegistration,
    goToPreviousStep,
    resetForm,
  }
}

/**
 * Validation helpers
 */
function validatePhone(phone: string): string | null {
  if (!phone.trim()) {
    return 'Phone number is required'
  }
  if (!/^\+989\d{9}$/.test(phone)) {
    return 'Invalid phone number format'
  }
  return null
}

function validateOTPCode(code: string): string | null {
  if (!code.trim()) {
    return 'Verification code is required'
  }
  if (!/^\d{4,6}$/.test(code)) {
    return 'Code must be 4-6 digits'
  }
  return null
}

function validateUserInfo(data: RegisterFormData): RegisterErrors {
  const errors: RegisterErrors = {}

  if (!data.firstName.trim()) {
    errors.firstName = 'First name is required'
  }

  if (!data.lastName.trim()) {
    errors.lastName = 'Last name is required'
  }

  if (!data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Invalid email format'
  }

  if (!data.age.trim()) {
    errors.age = 'Age is required'
  } else {
    const ageNum = parseInt(data.age, 10)
    if (isNaN(ageNum) || ageNum < 1 || ageNum > 120) {
      errors.age = 'Please enter a valid age'
    }
  }

  if (!data.job.trim()) {
    errors.job = 'Job is required'
  }

  return errors
}

