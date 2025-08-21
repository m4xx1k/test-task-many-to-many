'use client'
import { useActiveItemStore } from '@/hooks/use-active-item'
import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { HeaderLayout } from './layout'

export const HeaderItem = () => {
	const router = useRouter()
	const { activeItem } = useActiveItemStore()
	return (
		<HeaderLayout>
			<button
				className='justify-self-end cursor-pointer size-12'
				onClick={() => router.back()}
			>
				<Image
					src='/assets/back.svg'
					alt='refresh'
					width={48}
					height={48}
					className=''
				/>
			</button>
			<h3 className='text-white text-xl font-semibold text-center'>
				{activeItem?.name}
			</h3>
			<div></div>
		</HeaderLayout>
	)
}
