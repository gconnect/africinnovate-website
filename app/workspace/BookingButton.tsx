'use client'
import { useModalContext } from '@/contexts/ModalProvider'
import { WORKSPACE_BOOKING } from '@/lib/siteContent'

export default function BookingButton() {
  const { setCourseHandler, toggleModal } = useModalContext()
  return <button id="afr-workspace-booking" type="button" className="afr-button" onClick={() => {
    setCourseHandler(WORKSPACE_BOOKING); toggleModal()
  }}>Enquire about a booking</button>
}
