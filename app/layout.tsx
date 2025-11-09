import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Успешное и здоровое будущее',
  description: 'Ваш путь к успеху и здоровью',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  )
}
