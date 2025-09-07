// Status API Response Types
export interface StatusResponse {
  message: string
  status: 'success' | 'error'
  timestamp: string
}
