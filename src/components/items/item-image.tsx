import { Item } from '@/shared/types'
import { itemImage } from '@/shared/utils'
import Image from 'next/image'

export const ItemImage = ({ item }: { item: Item }) => {
	return (
		<Image
			src={item.image ? itemImage(item.image) : '/assets/not-found.png'}
			alt={item.name}
			className='size-16'
			width={48}
			height={48}
			onError={e => {
				e.currentTarget.src = '/assets/not-found.png' // Fallback image
			}}
		/>
	)
}
