import { ItemsRandomResponse } from '@/shared/types'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../instance'

export const GET_RANDOM_ITEMS_KEY = 'get_random_items'

export function useGetRandomItems() {
	const queryClient = useQueryClient()
	const query = useQuery({
		queryKey: [GET_RANDOM_ITEMS_KEY],
		queryFn: () =>
			api
				.get<ItemsRandomResponse>('/items/random')
				.then(response => response.data),
	})
	const invalidate = () => {
		queryClient.invalidateQueries({ queryKey: [GET_RANDOM_ITEMS_KEY] })
	}
	const isLoading = query.isFetching || query.isPending

	return { ...query, invalidate, isLoading }
}
