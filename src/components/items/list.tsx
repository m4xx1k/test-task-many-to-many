'use client'

import { useActiveItemStore } from '@/hooks/use-active-item'
import { Item } from '@/shared/types'
import Link from 'next/link'
import { ItemImage } from './item-image'

export const ItemsList = ({ items }: { items: Item[] }) => {
	const { setActiveItem } = useActiveItemStore()
	return (
		<div className='flex flex-col w-full gap-4 px-10 md:flex-row md:flex-wrap md:justify-center'>
			{items.map(item => (
				<Link
					href={`/${item.id}`}
					key={item.id}
					className='w-full px-6 h-20 flex justify-between items-center rounded-lg animate-wiggle duration-500 md:max-w-96 '
					style={{
						backgroundColor: item.color ? '#' + item.color : '#f0f0f0',
					}}
					onClick={() => setActiveItem(item)}
				>
					<h4 className='text-lg font-semibold text-white'>{item.name}</h4>
					<ItemImage item={item} />
				</Link>
			))}
		</div>
	)
}
