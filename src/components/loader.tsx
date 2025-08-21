import Image from 'next/image'

export const Loader = () => {
	return (
		<div className='w-full grid place-items-center animate-spin'>
			<Image src='/assets/loader.png' alt='Loading...' width={48} height={48} />
		</div>
	)
}
