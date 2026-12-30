'use client'

import { useEffect, useRef } from 'react'

/**
 * Progressive enhancement only: the document remains fully visible without JS
 * and the animation is applied once, when a section or visual reaches view.
 */
export default function MotionDirector() {
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const main = document.getElementById('main-content')
    if (!main || !('IntersectionObserver' in window)) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const nativeProgress = window.CSS?.supports('animation-timeline: scroll(root block)')
    let intersections: IntersectionObserver | undefined
    let mutations: MutationObserver | undefined
    let scanFrame = 0
    let scrollFrame = 0
    let seen = new WeakSet<HTMLElement>()
    const pending = new Set<HTMLElement>()

    const updateProgress = () => {
      scrollFrame = 0
      const root = document.documentElement
      const maximum = root.scrollHeight - window.innerHeight
      const value = maximum > 0 ? Math.max(0, Math.min(1, window.scrollY / maximum)) : 0
      progress.current?.style.setProperty('--afr-scroll-progress', String(value))
    }
    const scheduleProgress = () => {
      if (!nativeProgress && !scrollFrame) scrollFrame = requestAnimationFrame(updateProgress)
    }

    // Target individual visible blocks rather than animating long entire pages.
    const scan = () => {
      scanFrame = 0
      pending.forEach(element => {
        if (main.contains(element)) return
        intersections?.unobserve(element)
        pending.delete(element)
      })
      const observe = (element: HTMLElement, kind: 'hero' | 'visual' | 'scene' | 'reveal' | 'card', order = 0) => {
        if (seen.has(element) || element.closest('[hidden], [aria-hidden="true"], [role="dialog"]')) return
        seen.add(element)
        element.dataset.afrMotionKind = kind
        element.style.setProperty('--afr-motion-order', String(Math.min(order, 3)))
        pending.add(element)
        intersections?.observe(element)
      }
      // Observe standalone artwork too, before assigning generic card reveals.
      main.querySelectorAll<HTMLElement>('[data-afr-scene]').forEach(element => observe(element, 'scene'))
      main.querySelectorAll<HTMLElement>('section').forEach(section => {
        const hero = section.matches('.afr-page-hero,.afr-page-intro,.afr-training-hero,.afr-partners-hero,.afr-careers-hero,[class*="_hero__"]')
          && Boolean(section.querySelector('h1'))
        if (hero) {
          section.querySelectorAll<HTMLElement>('h1,.afr-lead,.afr-actions,[class*="_heroCopy__"],[class*="_actions__"]').forEach((element, index) => {
            // Nested action clusters should move as one, not compound transforms.
            if (!element.parentElement?.closest('[data-afr-motion-kind="hero"]')) observe(element, 'hero', index)
          })
          section.querySelectorAll<HTMLElement>('.afr-hero-image,.afr-img,.afr-about-photo,.afr-partners-photo,.afr-careers-photo,.afr-child-hero-photo,[class*="_heroVisual__"],[class*="_heroArt__"]').forEach(element => observe(element, 'visual', 2))

        }
        section.querySelectorAll<HTMLElement>(':scope > h2,:scope > header,:scope > .afr-section-heading,:scope > .afr-training-heading,:scope > [class*="_sectionHeading__"]').forEach(element => observe(element, 'reveal'))
      })

      main.querySelectorAll<HTMLElement>('.afr-card,.afr-band,.afr-photo-tile,.afr-workspace-gallery-card,.afr-child-photo,.afr-kids-photo-button,.afr-about-photo,.afr-split > .afr-img,[class*="_pathway__"],[class*="_proofItem__"],[class*="_listing__"],[class*="_sourceCard__"],[class*="_safetyCard__"],[class*="_communityPhoto__"],[class*="_communityContent__"]').forEach(element => {
        // Large cards may contain nested grids. Animate only the outer member.
        if (element.parentElement?.closest('[data-afr-motion-kind="card"]')) return
        const index = element.parentElement ? Array.prototype.indexOf.call(element.parentElement.children, element) % 4 : 0
        observe(element, element.matches('.afr-about-photo,.afr-split > .afr-img,[class*="_communityPhoto__"]') ? 'visual' : 'card', index)
      })
      scheduleProgress()
    }
    const scheduleScan = () => {
      if (!scanFrame) scanFrame = requestAnimationFrame(scan)
    }
    const stop = () => {
      intersections?.disconnect()
      mutations?.disconnect()
      cancelAnimationFrame(scanFrame)
      cancelAnimationFrame(scrollFrame)
      scanFrame = scrollFrame = 0
      window.removeEventListener('scroll', scheduleProgress)
      window.removeEventListener('resize', scheduleProgress)
      main.querySelectorAll<HTMLElement>('[data-afr-motion-kind]').forEach(element => {
        delete element.dataset.afrMotionKind
        delete element.dataset.afrMotionVisible
        element.style.removeProperty('--afr-motion-order')
      })
      seen = new WeakSet()
      pending.clear()
      progress.current?.removeAttribute('data-afr-scroll-ready')
      progress.current?.style.removeProperty('--afr-scroll-progress')
    }
    const start = () => {
      stop()
      if (reduced.matches) return
      intersections = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          if (!entry.isIntersecting) return
          const element = entry.target as HTMLElement
          // Never animate a control into place after keyboard focus has reached it.
          if (!element.matches(':focus-within')) element.dataset.afrMotionVisible = 'true'
          intersections?.unobserve(element)
          pending.delete(element)
        })
      }, { rootMargin: '0px 0px -5% 0px', threshold: 0.04 })
      // A rotating word changes neither the reveal targets nor the page structure.
      mutations = new MutationObserver(records => {
        if (records.some(({ target }) =>
          !(target instanceof Element && target.closest('.afr-rotator,dialog'))
        )) scheduleScan()
      })
      mutations.observe(main, { childList: true, subtree: true })
      if (!nativeProgress) {
        window.addEventListener('scroll', scheduleProgress, { passive: true })
        window.addEventListener('resize', scheduleProgress)
      }
      progress.current?.setAttribute('data-afr-scroll-ready', 'true')
      scan()
    }
    start()
    reduced.addEventListener('change', start)
    return () => {
      stop()
      reduced.removeEventListener('change', start)
    }
  }, [])

  return <div ref={progress} className="afr-scroll-progress" aria-hidden="true" />
}
