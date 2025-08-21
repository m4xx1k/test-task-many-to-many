import { useActiveItemStore } from '@/hooks/use-active-item'
import { ItemImage } from './item-image'

export const ItemInfo = ({ text }: { text: string }) => {
	const { activeItem } = useActiveItemStore()
	return (
		<div
			className='flex flex-col max-w-md mx-auto items-center gap-6 p-4 rounded-xl animate-wiggle duration-500'
			style={{
				backgroundColor: activeItem?.color
					? '#' + activeItem?.color
					: '#f0f0f0',
			}}
		>
			<ItemImage item={activeItem!} />
			<p className='text-white'>{text}</p>
		</div>
	)
}
