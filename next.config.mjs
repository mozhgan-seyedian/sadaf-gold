/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'dibashabani.ir',
        pathname: '/gold-shop/api/media/files/**',
      },
    ],
  },
};

export default nextConfig;
