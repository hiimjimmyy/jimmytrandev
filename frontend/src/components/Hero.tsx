import { useEffect, useState } from 'react'

const phrases = ['hi', 'my name is', 'jimmy tran']

export function Hero() {
  const headingId = 'hero-heading'
  const summaryId = 'hero-summary'
  const [phraseIndex, setPhraseIndex] = useState(0)
  const [displayText, setDisplayText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [cursorVisible, setCursorVisible] = useState(true)

  useEffect(() => {
    const current = phrases[phraseIndex]
    const typingSpeed = isDeleting ? 80 : 140
    let timeout: number | undefined

    if (!isDeleting && displayText.length < current.length) {
      timeout = window.setTimeout(() => {
        setDisplayText(current.slice(0, displayText.length + 1))
      }, typingSpeed)
    } else if (!isDeleting && displayText.length === current.length) {
      if (phraseIndex === phrases.length - 1) {
        // final phrase stays on screen
        setIsDeleting(false)
      } else {
        timeout = window.setTimeout(() => setIsDeleting(true), 1000)
      }
    } else if (isDeleting && displayText.length > 0) {
      timeout = window.setTimeout(() => {
        setDisplayText(current.slice(0, displayText.length - 1))
      }, typingSpeed)
    } else if (isDeleting && displayText.length === 0) {
      timeout = window.setTimeout(() => {
        setIsDeleting(false)
        setPhraseIndex((prev) => Math.min(prev + 1, phrases.length - 1))
      }, 400)
    }

    return () => {
      if (timeout) window.clearTimeout(timeout)
    }
  }, [displayText, isDeleting, phraseIndex])

  useEffect(() => {
    const interval = window.setInterval(() => {
      setCursorVisible((prev) => !prev)
    }, 500)
    return () => window.clearInterval(interval)
  }, [])

  return (
    <section className="hero" id="top" aria-labelledby={headingId} aria-describedby={summaryId}>
      <div className="hero-name-line" aria-live="polite">
        {displayText}
        <span className={`hero-cursor ${cursorVisible ? 'visible' : ''}`} aria-hidden="true">
          |
        </span>
      </div>
      <p className="eyebrow">Software Engineer</p>
      <h1 id={headingId}>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.
      </h1>
      <p className="lede" id={summaryId}>
        Curabitur pharetra, lorem vel fermentum congue, sapien ligula gravida mauris, eu consequat nisl elit id neque.
        Integer sagittis, urna a porttitor eleifend, nisl lectus euismod odio, sed gravida lorem purus sit amet ante.
      </p>
      <div className="hero-cta" role="group" aria-label="Primary calls to action">
        <a className="btn primary" href="#projects">
          Lorem projects
        </a>
        <a className="btn ghost" href="#contact">
          Ipsum contact
        </a>
      </div>
      <dl className="metrics">
        <div>
          <dt>24 lorem</dt>
          <dd>dolor sit amet consectetur adipiscing elit</dd>
        </div>
        <div>
          <dt>18 ipsum</dt>
          <dd>sed do eiusmod tempor incididunt ut labore</dd>
        </div>
        <div>
          <dt>100% dolor</dt>
          <dd>magna aliqua ut enim ad minim veniam quis</dd>
        </div>
      </dl>
    </section>
  )
}
