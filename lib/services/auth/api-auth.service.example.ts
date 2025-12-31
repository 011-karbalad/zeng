/**
 * Example: Real API Authentication Service
 * 
 * This is a template for when you're ready to connect to real backend.
 * Copy this file to api-auth.service.ts and implement the real API calls.
 * 
 * Steps to migrate:
 * 1. Copy this file: cp api-auth.service.example.ts api-auth.service.ts
 * 2. Update API_BASE_URL in your .env file
 * 3. Implement fetch/axios calls
 * 4. Update auth.service.ts to import from './api-auth.service'
 */

import type {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  VerifyOTPResponse,
  RegisterUserRequest,
  RegisterUserResponse,
} from './types'

// Get from environment variables
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'https://api.zenix.ir'

/**
 * Send OTP code to phone number
 */
export async function apiSendOTP(
  request: SendOTPRequest
): Promise<SendOTPResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/send-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    })

    if (!response.ok) {
      const error = await response.json()
      return {
        success: false,
        message: error.message || 'Failed to send OTP',
      }
    }

    const data = await response.json()
    return {
      success: true,
      message: data.message,
      expiresIn: data.expiresIn,
    }
  } catch (error) {
    return {
      success: false,
      message: 'Network error. Please try again.',
    }
  }
}

/**
 * Verify OTP code
 */
export async function apiVerifyOTP(
  request: VerifyOTPRequest
): Promise<VerifyOTPResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    })

    if (!response.ok) {
      const error = await response.json()
      return {
        success: false,
        message: error.message || 'Invalid verification code',
      }
    }

    const data = await response.json()
    return {
      success: true,
      message: data.message,
      token: data.token,
    }
  } catch (error) {
    return {
      success: false,
      message: 'Network error. Please try again.',
    }
  }
}

/**
 * Register new user
 */
export async function apiRegisterUser(
  request: RegisterUserRequest
): Promise<RegisterUserResponse> {
  try {
    const response = await fetch(`${API_BASE_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    })

    if (!response.ok) {
      const error = await response.json()
      return {
        success: false,
        message: error.message || 'Registration failed',
      }
    }

    const data = await response.json()
    return {
      success: true,
      message: data.message,
      userId: data.userId,
      token: data.token,
    }
  } catch (error) {
    return {
      success: false,
      message: 'Network error. Please try again.',
    }
  }
}

