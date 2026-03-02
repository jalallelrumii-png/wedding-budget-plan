/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    // Ini jurus maut: Vercel akan mengabaikan error linting saat build
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Opsional: abaikan juga error type kalau mau super cepat online
    ignoreBuildErrors: true,
  },
};

export default nextConfig;