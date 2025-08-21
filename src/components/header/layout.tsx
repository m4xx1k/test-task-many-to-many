import { PropsWithChildren } from 'react'

export const HeaderLayout = ({ children }: PropsWithChildren) => {
	return (
		<header className='bg-[#f84c8c] w-full h-16 px-10 grid grid-cols-[24px_1fr_24px] justify-between items-center'>
			{children}
		</header>
	)
}
