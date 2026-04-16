'use client';

import { Inter } from 'next/font/google'
import './globals.css'
import ClientNavbar from './ClientNavbar'
import Footer from './signup/components/Footer'

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ClientNavbar />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  )
}
