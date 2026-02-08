import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-space-grotesk',
  display: 'swap',
});

export const metadata = {
  title: {
    default: 'UrbanPulse — Smart City Intelligence Platform',
    template: '%s | UrbanPulse',
  },
  description:
    'UrbanPulse transforms cities into responsive, efficient ecosystems using IoT sensors, AI analytics, and real-time data. Built by Mohan using AI-assisted development.',
  keywords: [
    'smart city',
    'urban infrastructure',
    'IoT',
    'AI analytics',
    'city dashboard',
    'urban planning',
    'sustainable city',
    'intelligent infrastructure',
  ],
  authors: [
    {
      name: 'Mohan',
      url: 'https://github.com/mohanprasath-dev',
    },
  ],
  creator: 'Mohan',
  publisher: 'Mohan',
  metadataBase: new URL('https://urbanpulse.vercel.app'),
  openGraph: {
    title: 'UrbanPulse — Smart City Intelligence Platform',
    description:
      'Transforming cities into responsive, efficient ecosystems using IoT, AI, and real-time data visualization.',
    type: 'website',
    locale: 'en_US',
    siteName: 'UrbanPulse',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'UrbanPulse — Smart City Intelligence Platform',
    description:
      'Transforming cities into responsive ecosystems with AI analytics and real-time data.',
    creator: '@mohan',
  },
  robots: {
    index: true,
    follow: true,
  },
  other: {
    'developed-by': 'Mohan — AI-Assisted Development',
    'developer-github': 'https://github.com/mohanprasath-dev',
    'developer-linkedin': 'https://www.linkedin.com/in/mohanprasath21/',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <meta name="theme-color" content="#0A2463" />
      </head>
      <body className="min-h-screen bg-dark-950 overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
