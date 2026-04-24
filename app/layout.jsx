import { DM_Sans } from 'next/font/google'
import './globals.css'

const dmSans = DM_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-dm-sans',
})

export const metadata = {
  title: 'Accredian Enterprise | Upskill Your Workforce',
  description: 'Transform your workforce with Accredian\'s enterprise learning solutions. Partner with top universities, deliver cutting-edge programs, and drive measurable business outcomes.',
  keywords: 'enterprise learning, corporate training, upskilling, workforce development, Accredian',
  openGraph: {
    title: 'Accredian Enterprise | Upskill Your Workforce',
    description: 'Transform your workforce with Accredian\'s enterprise learning solutions.',
    type: 'website',
  },
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${dmSans.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
