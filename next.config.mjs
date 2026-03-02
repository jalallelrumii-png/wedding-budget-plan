import withPWAInit from "@ducanh2912/next-pwa";

const withPWA = withPWAInit({
  dest: "public",
  disable: process.env.NODE_ENV === "development",
});

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Jangan tambahkan opsi khusus webpack di sini jika tidak perlu
  reactStrictMode: true,
};

export default withPWA(nextConfig);