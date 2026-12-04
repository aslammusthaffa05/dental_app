import { useEffect, useRef, useState } from 'react'

/** Image that is "unveiled" by a sliding mask when it scrolls into view. Fills its parent. */
export default function ImageReveal({ src, alt, className = '', delay = 0, eager = false }) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 },
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative h-full w-full overflow-hidden">
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        className={`absolute inset-0 h-full w-full ${className}`}
      />
      <div
        className="absolute inset-0 bg-background"
        style={{
          transform: isVisible ? 'translateY(-100%)' : 'translateY(0)',
          transition: `transform 1.2s cubic-bezier(0.77, 0, 0.175, 1) ${delay}ms`,
          zIndex: 10,
        }}
      />
      <div
        className="absolute inset-0 bg-secondary/50"
        style={{
          transform: isVisible ? 'translateY(-100%)' : 'translateY(0)',
          transition: `transform 1s cubic-bezier(0.77, 0, 0.175, 1) ${delay + 100}ms`,
          zIndex: 9,
        }}
      />
    </div>
  )
}
