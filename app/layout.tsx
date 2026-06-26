import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import AIAssistant from '@/app/components/interactive/AIAssistant';
import PremiumBackground from '@/app/components/PremiumBackground';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin'],
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'DataFlow AI — AI-Powered Data Automation Platform',
  description:
    'Transform raw data into actionable intelligence. Build, deploy, and monitor AI-powered automation pipelines at enterprise scale. Trusted by 1,200+ companies.',
  keywords: [
    'data automation',
    'AI platform',
    'workflow automation',
    'data analytics',
    'machine learning',
    'enterprise automation',
    'API integrations',
  ],
  authors: [{ name: 'DataFlow AI' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://dataflow.ai',
    siteName: 'DataFlow AI',
    title: 'DataFlow AI — AI-Powered Data Automation Platform',
    description:
      'Transform raw data into actionable intelligence. Build, deploy, and monitor AI-powered automation pipelines at enterprise scale.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'DataFlow AI — AI-Powered Data Automation Platform',
    description:
      'Transform raw data into actionable intelligence. Build, deploy, and monitor AI-powered automation pipelines at enterprise scale.',
  },
  alternates: {
    canonical: 'https://dataflow.ai',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-transparent text-expedition font-body">
        <PremiumBackground />
        {children}
        <AIAssistant />
      </body>
    </html>
  );
}
