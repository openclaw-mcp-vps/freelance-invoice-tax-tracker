import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'InvoiceTax — Track Tax Deductions from Freelance Invoices',
  description: 'Automatically scan invoices for tax-deductible expenses and categorize them for quarterly filing. Built for freelance developers, designers, and consultants.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="513b536c-3bb8-47a2-8ffc-2d9ce9b0ecc0"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  )
}
