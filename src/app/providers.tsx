'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { PropsWithChildren, Suspense, useState } from 'react'
import { Toaster } from 'react-hot-toast'

const AppProviders = ({ children }: PropsWithChildren) => {
	const [queryClient] = useState(new QueryClient())
	return (
		<Suspense>
			<QueryClientProvider client={queryClient}>
				{children}
				<Toaster reverseOrder={false} position='top-right' />
			</QueryClientProvider>
		</Suspense>
	)
}

export default AppProviders
