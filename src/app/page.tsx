'use client'
import { useGetRandomItems } from '@/api/queries/get-random-items'
import { ErrorMessage } from '@/components/error-message'
import { HeaderMain } from '@/components/header'
import { ItemsList } from '@/components/items/list'
import { Loader } from '@/components/loader'

export default function Home() {
	const { data, isLoading, isSuccess, error } = useGetRandomItems()
	return (
		<div className='font-sans'>
			<HeaderMain />
			<main className='mt-8'>
				{isLoading && <Loader />}
				{!isLoading && isSuccess && <ItemsList items={data.items} />}
				{!isLoading && error && <ErrorMessage error={error} />}
			</main>
		</div>
	)
}
