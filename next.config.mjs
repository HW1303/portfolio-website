/** @type {import('next').NextConfig} */
const nextConfig = {
  // Erlaubt das Testen von npm run dev auf dem Handy im selben WLAN (z. B. http://192.168.x.x:3000)
  allowedDevOrigins: ['192.168.*.*', '10.*.*.*'],
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
}

export default nextConfig
