/**
 * Types for authentication service
 * These types will be used when connecting to real API and database
 */

export interface SendOTPRequest {
  phone: string // Format: +989XXXXXXXXX
}

export interface SendOTPResponse {
  success: boolean
  message?: string
  expiresIn?: number // seconds
}

export interface VerifyOTPRequest {
  phone: string
  code: string
}

export interface VerifyOTPResponse {
  success: boolean
  message?: string
  token?: string // For future use when backend is ready
}

export interface RegisterUserRequest {
  phone: string
  firstName: string
  lastName: string
  email: string
  age: number
  job: string
}

export interface RegisterUserResponse {
  success: boolean
  message?: string
  userId?: string // For future use when database is ready
  token?: string // For future use when backend is ready
}

export interface AuthError {
  code: string
  message: string
  field?: string // For field-specific errors
}

