'use client'
import Link from 'next/link'
import Image from 'next/image'
import { useState, useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { FiExternalLink } from 'react-icons/fi'
import { useModalContext } from '@/contexts/ModalProvider'
import { BootcampAnnouncement } from './BootcampAnnouncement'
import { activeNavigationRoute, normalizedRoute, headerCta } from '@/lib/navRoutes'
import { CHILDREN_BOOTCAMP, WORKSPACE_BOOKING } from '@/lib/siteContent'

const groups = [
  { id: 'learn', label: 'Learn', links: [
    ['Training', '/training'],
    ['Children & Teens Bootcamp', '/training/children-bootcamp'],
    ['Blockchain', '/blockchain'],
  ] },
  { id: 'work', label: 'Company', links: [
    ['Services', '/services'],
    ['Workspace', '/workspace'],
    ['Partners', '/partnerships'],
    ['Careers', '/careers'],
  ] },
  { id: 'community', label: 'Community', links: [
    ['Events', '/events'],
    ['Past events', '/past-events'],
    ['Blog', '/blog'],
  ] },
]

export default function AppHeader({ initialNow }: { initialNow?: number }) {
  const [open, setOpen] = useState(false)
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const [currentPath, setCurrentPath] = useState(pathname || '')
  const activeRoute = currentPath ? activeNavigationRoute(currentPath) : null
  const normalizedPath = normalizedRoute(currentPath)
  const cta = headerCta(activeRoute)
  const navRef = useRef<HTMLElement>(null)
  const menuRef = useRef<HTMLButtonElement>(null)
  const groupButtons = useRef<Record<string, HTMLButtonElement | null>>({})
  const { toggleModal, setCourseHandler } = useModalContext()
  const close = () => { setOpen(false); setOpenGroup(null) }
  useEffect(() => {
    setCurrentPath(window.location.pathname)
    close()
  }, [pathname])
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      if (openGroup) {
        setOpenGroup(null)
        groupButtons.current[openGroup]?.focus()
      } else if (open) {
        setOpen(false)
        menuRef.current?.focus()
      }
    }
    const outside = (e: PointerEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) close()
    }
    window.addEventListener('keydown', key)
    document.addEventListener('pointerdown', outside)
    return () => {
      window.removeEventListener('keydown', key)
      document.removeEventListener('pointerdown', outside)
    }
  }, [open, openGroup])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const contact = () => {
    close()
    setCourseHandler(undefined)
    toggleModal()
  }
  const current = (href: string) => activeRoute === href ? (normalizedPath === href ? 'page' : 'location') : undefined
  return (
    <>
      <a className="afr-skip" href="#main-content">Skip to content</a>
      <BootcampAnnouncement initialNow={initialNow} />
      <header className={scrolled ? 'afr-header afr-header-scrolled' : 'afr-header'} ref={navRef}
        onBlur={event => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close()
        }}>
        <div className="afr-shell afr-nav">
          <Link href="/" className="afr-logo" aria-label="AfricInnovate home" aria-current={current('/')} onClick={close}>
            <Image src="/svg-icons/Africinnovate.svg" alt="" width={42} height={25} />
            AfricInnovate
          </Link>
          <button className="afr-menu" type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-controls="afr-navlinks" aria-expanded={open}
            ref={menuRef}
            onClick={() => { if (open) close(); else setOpen(true) }}>
            {open ? '✕' : '☰'}
          </button>
          <nav id="afr-navlinks" aria-label="Main navigation"
            className={open ? 'afr-navlinks afr-open' : 'afr-navlinks'}>
            <Link href="/about" aria-current={current('/about')} onClick={close}>About</Link>
            {groups.map(group => {
              const expanded = openGroup === group.id
              const active = group.links.some(([, href]) => activeRoute === href)
              return (
                <div key={group.id} className="afr-navgroup"
                  onBlur={event => {
                    if (expanded && event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpenGroup(null)
                  }}>
                  <button type="button"
                    className={active ? 'afr-navgroup-trigger afr-navgroup-active' : 'afr-navgroup-trigger'}
                    aria-expanded={expanded}
                    aria-controls={'afr-navgroup-' + group.id}
                    ref={node => { groupButtons.current[group.id] = node }}
                    onClick={() => setOpenGroup(expanded ? null : group.id)}>
                    {group.label}<svg className="afr-nav-chevron" aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none"><path d="M5 8L10 13L15 8" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    {active && <span className="sr-only">Current section</span>}
                  </button>
                  <div className="afr-navgroup-panel" id={'afr-navgroup-' + group.id} hidden={!expanded}>
                    {group.links.map(([label, href]) => (
                      <Link key={href} href={href} aria-current={current(href)} onClick={close}>{label}</Link>
                    ))}
                    {group.id === 'work' && <button className="afr-navgroup-contact" type="button" onClick={contact}>Contact us</button>}
                  </div>
                </div>
              )
            })}
            <Link href="/opportunities" aria-current={current('/opportunities')} onClick={close}>Jobs &amp; Opportunities</Link>
            <a className="afr-student-portal" href="https://portal.africinnovate.com/login" target="_blank" rel="noopener noreferrer" onClick={close}>Student Portal <FiExternalLink aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
            {'childrenInterest' in cta ? (
              <button type="button" className="afr-button afr-small afr-nav-cta" onClick={() => {
                close(); setCourseHandler(CHILDREN_BOOTCAMP); toggleModal()
              }}>{cta.label}</button>
            ) : 'workspaceBooking' in cta ? (
              <button type="button" className="afr-button afr-small afr-nav-cta" onClick={() => {
                close(); setCourseHandler(WORKSPACE_BOOKING); toggleModal()
              }}>{cta.label}</button>
            ) : 'contactEnquiry' in cta ? (
              <button type="button" className="afr-button afr-small afr-nav-cta" onClick={() => {
                close(); setCourseHandler(cta.contactEnquiry); toggleModal()
              }}>{cta.label}</button>
            ) : cta.href.startsWith('/') ? (
              <Link className="afr-button afr-small afr-nav-cta" href={cta.href} onClick={close}>{cta.label}</Link>
            ) : (
              <a className="afr-button afr-small afr-nav-cta" href={cta.href} target={cta.newTab ? "_blank" : undefined} rel={cta.newTab ? "noopener noreferrer" : undefined} onClick={close}>{cta.label}</a>
            )}
          </nav>
        </div>
      </header>
    </>
  )
}
