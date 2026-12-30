'use client'
import { useModalContext } from '@/contexts/ModalProvider'
import { PROJECT_ENQUIRY, PARTNERSHIP_ENQUIRY } from '@/lib/siteContent'
export default function ContactEnquiryButton({ kind, children }: {kind: typeof PROJECT_ENQUIRY | typeof PARTNERSHIP_ENQUIRY; children: React.ReactNode}) {
  const { setCourseHandler, toggleModal } = useModalContext()
  return <button type="button" className="afr-button" onClick={() => { setCourseHandler(kind); toggleModal() }}>{children}</button>
}
