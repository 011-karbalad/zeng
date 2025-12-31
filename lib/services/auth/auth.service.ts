/**
 * Authentication Service
 * 
 * This is the main service interface that abstracts the implementation.
 * Currently uses mock service, but can be easily switched to real API.
 * 
 * To migrate to real API:
 * 1. Import from './api-auth.service' instead of './mock-auth.service'
 * 2. Update environment variables for API endpoints
 * 3. No changes needed in components/hooks using this service
 */

import {
  mockSendOTP,
  mockVerifyOTP,
  mockRegisterUser,
} from './mock-auth.service'

// TODO: When backend is ready, switch to:
// import { apiSendOTP, apiVerifyOTP, apiRegisterUser } from './api-auth.service'

import type {
  SendOTPRequest,
  SendOTPResponse,
  VerifyOTPRequest,
  VerifyOTPResponse,
  RegisterUserRequest,
  RegisterUserResponse,
} from './types'

/**
 * Send OTP code to phone number
 */
export async function sendOTP(
  request: SendOTPRequest
): Promise<SendOTPResponse> {
  // Currently using mock, switch to real API when ready:
  // return apiSendOTP(request)
  return mockSendOTP(request)
}

/**
 * Verify OTP code
 */
export async function verifyOTP(
  request: VerifyOTPRequest
): Promise<VerifyOTPResponse> {
  // Currently using mock, switch to real API when ready:
  // return apiVerifyOTP(request)
  return mockVerifyOTP(request)
}

/**
 * Register new user
 */
export async function registerUser(
  request: RegisterUserRequest
): Promise<RegisterUserResponse> {
  // Currently using mock, switch to real API when ready:
  // return apiRegisterUser(request)
  return mockRegisterUser(request)
}

