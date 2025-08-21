import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
	/* config options here */
	images: {
		remotePatterns: [
			{
				protocol: 'https',
				hostname: 'test-task-server.mediolanum.f17y.com',
				port: '',
				pathname: '/**',
			},
		],
	},
}

export default nextConfig
