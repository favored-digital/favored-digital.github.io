import type { Metadata } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ 
  subsets: ["latin"],
  variable: '--font-inter'
});

const playfair = Playfair_Display({ 
  subsets: ["latin"],
  variable: '--font-playfair'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://favored.digital'),
  title: 'Favored Digital | Custom Web Development for Ambitious Brands',
  description: 'Favored Digital designs, engineers and looks after custom websites for coaches, executives, physicians, event studios and software builders. Remote, worldwide.',
  openGraph: {
    type: 'website',
    siteName: 'Favored Digital',
    url: '/',
    title: 'Favored Digital | Custom Web Development for Ambitious Brands',
    description: 'Custom websites, designed, engineered and looked after from the first sketch to launch, and long after.',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Favored Digital: client project posters taped to a wall' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Favored Digital | Custom Web Development for Ambitious Brands',
    description: 'Custom websites, designed, engineered and looked after from the first sketch to launch, and long after.',
    images: ['/og.jpg'],
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        media: '(prefers-color-scheme: light)',
      },
      {
        url: '/favicon.ico',
        media: '(prefers-color-scheme: dark)',
      },
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
    ],
    apple: '/apple-touch-icon.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
      <link rel="shortcut icon" href="/favicon.ico" />
      <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
      <link rel="manifest" href="/site.webmanifest" />
      <body className={`${inter.variable} ${playfair.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
