import { Syne, Space_Mono } from 'next/font/google'
import './globals.css'

const syne = Syne({ subsets: ['latin'], variable: '--font-syne', weight: ['400', '600', '700', '800'] })
const mono = Space_Mono({ subsets: ['latin'], variable: '--font-mono', weight: ['400', '700'] })

export const metadata = {
  title: 'TradeMind',
  description: 'Autonomous Trading Agent Dashboard',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${syne.variable} ${mono.variable}`}>
        {children}
      </body>
    </html>
  )
}
