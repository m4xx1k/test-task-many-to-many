import { AxiosError, isAxiosError } from 'axios'

export const ErrorMessage = ({ error }: { error: Error }) => {
	const axiosError = isAxiosError(error) ? (error as AxiosError) : null

	return (
		<div className='flex flex-col w-full p-4 rounded-xl bg-red-400 text-white max-w-md shadow items-center mx-auto'>
			<h3 className='text-xl font-bold'>Oops! Error happened=(</h3>
			{axiosError?.message && <p className='italic'>{axiosError.message}</p>}
		</div>
	)
}
