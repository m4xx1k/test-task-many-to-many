'use client'
import { useGetItemText } from '@/api/queries/get-item'
import { ErrorMessage } from '@/components/error-message'
import { HeaderItem } from '@/components/header'
import { ItemInfo } from '@/components/items/item-info'
import { Loader } from '@/components/loader'
import { useActiveItemStore } from '@/hooks/use-active-item'
import { useParams, useRouter } from 'next/navigation'
import { useEffect } from 'react'

export default function Home() {
	const router = useRouter()
	const { id } = useParams()
	const { activeItem } = useActiveItemStore()
	const { data, isPending, isFetching, isSuccess, error } = useGetItemText(
		id as string
	)
	const isLoading = isPending || isFetching
	useEffect(() => {
		if (!activeItem) router.push('/')
	}, [router])
	return (
		<div className='font-sans'>
			<HeaderItem />
			<main className='mt-8 px-4'>
				{isLoading && <Loader />}
				{!isLoading && isSuccess && activeItem && <ItemInfo text={data.text} />}
				{!isLoading && error && <ErrorMessage error={error} />}
			</main>
		</div>
	)
}
