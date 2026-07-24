import { useRef } from 'react'
import { gsap } from 'gsap'
import { SplitText as GSAPSplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(GSAPSplitText, useGSAP)

export default function SplitText({
  text,
  tag = 'span',
  className = '',
  delay = 38,
  duration = .8,
  ease = 'power3.out',
  splitType = 'chars',
  from = { opacity: 0, y: 28 },
  to = { opacity: 1, y: 0 },
  threshold = .15,
}) {
  const ref = useRef(null)

  useGSAP(() => {
    const element = ref.current
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    let split
    let tween
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || tween) return
      split = new GSAPSplitText(element, { type: splitType, charsClass: 'split-char', wordsClass: 'split-word' })
      const targets = splitType.includes('chars') ? split.chars : split.words
      tween = gsap.fromTo(targets, from, { ...to, duration, ease, stagger: delay / 1000, overwrite: 'auto' })
      observer.disconnect()
    }, { threshold })
    observer.observe(element)
    return () => { observer.disconnect(); tween?.kill(); split?.revert() }
  }, { scope: ref, dependencies: [text, delay, duration, ease, splitType, threshold] })

  const Tag = tag
  return <Tag ref={ref} className={`split-parent ${className}`}>{text}</Tag>
}
