import { useQuery, useQueryClient } from '@tanstack/react-query'
import { api } from '../instance'
import { GET_RANDOM_ITEMS_KEY } from './get-random-items'

export const GET_ITEM_KEY = 'get_item'

export function useGetItemText(id: string) {
	const queryClient = useQueryClient()
	const query = useQuery({
		queryKey: [GET_ITEM_KEY],
		queryFn: () =>
			api.get<{ text: string }>('/texts/' + id).then(response => response.data),
	})
	const invalidate = () => {
		queryClient.invalidateQueries({ queryKey: [GET_RANDOM_ITEMS_KEY] })
	}

	return { ...query, invalidate }
}
