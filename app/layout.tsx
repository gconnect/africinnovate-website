import type { Metadata } from 'next'
import AppHeader from '@/components/ui/AppHeader'
import AppFooter from '@/components/ui/AppFooter'
import FormModal from '@/components/FormModal'
import MotionDirector from '@/components/ui/MotionDirector'
import './globals.css'
import { ModalProvider } from '@/contexts/ModalProvider'
export const metadata: Metadata = {
  title: 'AfricInnovate | Learn, Build, Innovate',
  description:
    'Practical technology education, solutions and workspace in Eket, Nigeria.',
  icons: '/favicon.ico',
  robots: { index: true, follow: true },
  metadataBase: new URL('https://www.africinnovate.com'),
}
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <ModalProvider>
          <AppHeader initialNow={Date.now()} />
          <main id="main-content" tabIndex={-1}>{children}</main>
          <AppFooter />
          <FormModal />
          <MotionDirector />
        </ModalProvider>
      </body>
    </html>
  )
}
