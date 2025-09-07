import { StatusResponse } from '@/types/status'
import { instance } from '@/services/instance'

export const statusServices = {
  getStatus: async (): Promise<StatusResponse> => {
    const result = await instance.get('/api/status')
    return result.data
  }
}
