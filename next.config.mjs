/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { formats: ['image/avif', 'image/webp'], qualities: [75, 90], deviceSizes: [640, 828, 1080, 1280, 1600, 1920, 2560] },
};
export default nextConfig;
