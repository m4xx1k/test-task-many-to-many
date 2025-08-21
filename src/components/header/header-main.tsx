'use client'
import { useGetRandomItems } from '@/api/queries/get-random-items'
import Image from 'next/image'
import { HeaderLayout } from './layout'

export const HeaderMain = () => {
	const { data, invalidate, isLoading } = useGetRandomItems()
	return (
		<HeaderLayout>
			<div />

			<h3 className='text-white text-xl font-semibold text-center'>
				{data?.title}
			</h3>

			<button
				className='justify-self-end cursor-pointer active:rotate-90 transition-transform duration-150'
				disabled={isLoading}
				onClick={invalidate}
			>
				<Image
					src='/assets/refresh_button.svg'
					alt='refresh'
					width={24}
					height={24}
				/>
			</button>
		</HeaderLayout>
	)
}
