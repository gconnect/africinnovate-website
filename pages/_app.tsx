import { AppProps } from 'next/app'
import AppHeader from '@/components/ui/AppHeader'
import AppFooter from '@/components/ui/AppFooter'
import { ModalProvider } from '@/contexts/ModalProvider'
import '../app/globals.css'
import FormModal from '@/components/FormModal'
import MotionDirector from '@/components/ui/MotionDirector'
export default function PageApp({ Component, pageProps }: AppProps) {
  return (
    <ModalProvider>
      <AppHeader initialNow={typeof pageProps.now === 'number' ? pageProps.now : undefined} />
      <main id="main-content" tabIndex={-1}>
        <Component {...pageProps} />
      </main>
      <AppFooter />
      <FormModal />
      <MotionDirector />
    </ModalProvider>
  )
}
