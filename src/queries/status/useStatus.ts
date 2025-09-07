import { statusServices } from '@/services/status'
import { useQuery } from '@tanstack/react-query'
import { StatusResponse } from '@/types/status'

const QUERY_KEY = 'STATUS'

export const useGetStatus = () => {
  return useQuery({
    queryKey: [QUERY_KEY],
    queryFn: async (): Promise<StatusResponse> => {
      try {
        const response = await statusServices.getStatus()
        return response
      } catch (error) {
        throw error
      }
    },
    staleTime: 30 * 1000, // 30 seconds - status data can be fresh for longer
    gcTime: 5 * 60 * 1000 // 5 minutes
  })
}
