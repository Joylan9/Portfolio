import type { MetadataRoute } from 'next'

export const dynamic = 'force-static'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Joylan Dsouza — Full-Stack Software Engineer',
    short_name: 'Joylan Dsouza',
    description: 'Portfolio of Joylan Dsouza, full-stack software engineer in Udupi & Mangalore, India.',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
    icons: [
      { src: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { src: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
  }
}
