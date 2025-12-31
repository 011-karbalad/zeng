/**
 * Mock Authentication Service
 * This will be replaced with real API calls when backend is ready
 * 
 * To migrate to real API:
 * 1. Create lib/services/auth/api-auth.service.ts
 * 2. Replace mock functions with fetch/axios calls
 * 3. Update lib/services/auth/auth.service.ts to use api-auth.service
 */

import type {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  VerifyOTPResponse,
  RegisterUserRequest,
  RegisterUserResponse,
} from './types'

// Simulate network delay
const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

/**
 * Mock: Send OTP code to phone number
 * TODO: Replace with real SMS API call
 */
export async function mockSendOTP(
  request: SendOTPRequest
): Promise<SendOTPResponse> {
  await delay(1000) // Simulate API call delay

  // Validate phone format
  if (!/^\+989\d{9}$/.test(request.phone)) {
    return {
      success: false,
      message: 'Invalid phone number format',
    }
  }

  // In real implementation, this would call SMS API
  // For now, we just simulate success
  console.log(`[MOCK] SMS sent to ${request.phone}`)
  
  return {
    success: true,
    message: 'Verification code sent',
    expiresIn: 120, // 2 minutes
  }
}

/**
 * Mock: Verify OTP code
 * TODO: Replace with real verification API call
 */
export async function mockVerifyOTP(
  request: VerifyOTPRequest
): Promise<VerifyOTPResponse> {
  await delay(800) // Simulate API call delay

  // In demo mode, accept any 4-6 digit code
  // In real implementation, verify against database/cache
  if (!/^\d{4,6}$/.test(request.code)) {
    return {
      success: false,
      message: 'Invalid code format',
    }
  }

  console.log(`[MOCK] OTP verified for ${request.phone}`)
  
  return {
    success: true,
    message: 'Code verified successfully',
    token: 'mock-token-' + Date.now(), // Mock token
  }
}

/**
 * Mock: Register new user
 * TODO: Replace with real registration API call
 */
export async function mockRegisterUser(
  request: RegisterUserRequest
): Promise<RegisterUserResponse> {
  await delay(1000) // Simulate API call delay

  // Validate data
  if (!request.firstName || !request.lastName) {
    return {
      success: false,
      message: 'First name and last name are required',
    }
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(request.email)) {
    return {
      success: false,
      message: 'Invalid email format',
    }
  }

  if (request.age < 1 || request.age > 120) {
    return {
      success: false,
      message: 'Invalid age',
    }
  }

  // In real implementation, this would:
  // 1. Check if phone/email already exists
  // 2. Create user in database
  // 3. Return user ID and auth token
  
  console.log(`[MOCK] User registered:`, {
    phone: request.phone,
    name: `${request.firstName} ${request.lastName}`,
    email: request.email,
  })

  return {
    success: true,
    message: 'Registration successful',
    userId: 'user-' + Date.now(), // Mock user ID
    token: 'auth-token-' + Date.now(), // Mock auth token
  }
}

