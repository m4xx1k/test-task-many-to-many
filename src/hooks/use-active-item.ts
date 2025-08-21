import { Item } from '@/shared/types'
import { create } from 'zustand'
type Store = {
	activeItem: Item | null
	setActiveItem: (item: Item | null) => void
}
export const useActiveItemStore = create<Store>(set => ({
	activeItem: null,
	setActiveItem: activeItem => set({ activeItem }),
}))
