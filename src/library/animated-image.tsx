import React, { useState, useRef, useEffect } from 'react'
import { useLocalAssets } from './local-assets-context'
import '../styles/components/animated-image.css'

interface AnimatedImageProps {
  src: string
  alt: string
  style?: React.CSSProperties
  className?: string
  placeholder?: React.ReactNode
  onLoad?: () => void
  onError?: () => void
  lazy?: boolean
  testId?: string
}

// Random easing functions for variety
const easingFunctions = [
  'ease-out',
  'ease-in-out',
  'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // easeOutQuad
  'cubic-bezier(0.55, 0.085, 0.68, 0.53)', // easeInQuart
  'cubic-bezier(0.25, 0.46, 0.45, 0.94)', // easeOutQuad
  'cubic-bezier(0.165, 0.84, 0.44, 1)', // easeOutQuart
  'cubic-bezier(0.23, 1, 0.32, 1)', // easeOutExpo
  'cubic-bezier(0.175, 0.885, 0.32, 1.275)', // easeOutBack
]

// Random durations for more natural feel
const durations = [300, 400, 500, 600, 700]

export const AnimatedImage: React.FC<AnimatedImageProps> = ({
  src,
  alt,
  style,
  className,
  placeholder,
  onLoad,
  onError,
  lazy = false,
  testId = "animated-image",
}) => {
  const [isLoaded, setIsLoaded] = useState(false)
  const [isInView, setIsInView] = useState(!lazy)
  const [hasError, setHasError] = useState(false)
  const [animationStyle, setAnimationStyle] = useState<React.CSSProperties>({})
  const [actualSrc, setActualSrc] = useState(src)
  const imgRef = useRef<HTMLImageElement | null>(null)
  const containerRef = useRef<HTMLDivElement | null>(null)
  const { loadFile, isConnected } = useLocalAssets()

  // Load from local assets when connected
  useEffect(() => {
    if (!isConnected || !src) {
      setActualSrc(src)
      return
    }

    // Only attempt local loading when the image is in view
    if (!isInView) {
      return
    }

    let cancelled = false

    loadFile(src)
      .then((localSrc) => {
        if (!cancelled) {
          setActualSrc(localSrc)
        }
      })
      .catch(() => {
        // Fallback to remote on error
        if (!cancelled) {
          setActualSrc(src)
        }
      })

    return () => {
      cancelled = true
    }
  }, [src, isConnected, loadFile, isInView])

  // Intersection observer for lazy loading
  useEffect(() => {
    if (!lazy) return

    const currentContainer = containerRef.current
    if (!currentContainer) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.target === currentContainer && entry.isIntersecting) {
            setIsInView(true)
            observer.unobserve(currentContainer)
          }
        })
      },
      {
        threshold: 0.1,
        rootMargin: '50px',
      }
    )

    observer.observe(currentContainer)

    return () => {
      if (currentContainer) {
        observer.unobserve(currentContainer)
      }
      observer.disconnect()
    }
  }, [lazy])

  const handleLoad = () => {
    // Pick random easing and duration
    const randomEasing =
      easingFunctions[Math.floor(Math.random() * easingFunctions.length)]
    const randomDuration =
      durations[Math.floor(Math.random() * durations.length)]

    setAnimationStyle({
      transition: `opacity ${randomDuration}ms ${randomEasing}`,
      opacity: 1,
    })

    setIsLoaded(true)
    onLoad?.()
  }

  const handleError = () => {
    setHasError(true)
    onError?.()
  }

  const defaultPlaceholder = (
    <div className="animated-image__placeholder" style={style}>
      {hasError ? 'Failed to load' : lazy && !isInView ? '' : 'Loading...'}
    </div>
  )

  return (
    <div
      ref={containerRef}
      className={`animated-image-container ${className || ''}`}
      style={style}
    >
      {/* Show placeholder while loading or if not in view */}
      {(!isInView || !isLoaded) && (placeholder || defaultPlaceholder)}

      {/* Show image when in view */}
      {isInView && (
        <img
          ref={imgRef}
          src={actualSrc}
          alt={alt}
          data-testid={testId}
          style={{
            ...style,
            opacity: 0,
            position: !isLoaded ? 'absolute' : 'static',
            top: !isLoaded ? 0 : 'auto',
            left: !isLoaded ? 0 : 'auto',
            ...animationStyle,
          }}
          onLoad={handleLoad}
          onError={handleError}
        />
      )}
    </div>
  )
}

// Simpler version for non-lazy images that just want the fade-in effect
export const FadeInImage: React.FC<Omit<AnimatedImageProps, 'lazy'>> = (
  props
) => {
  return <AnimatedImage {...props} lazy={false} />
}
