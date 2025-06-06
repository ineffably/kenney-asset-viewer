import React, { useEffect } from 'react'
import { Modal } from 'antd'
import '@google/model-viewer'
import { getMediaInfo, MediaInfo } from './media-detector'

// Extend the JSX types to include model-viewer
/* eslint-disable @typescript-eslint/no-namespace */
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement> & {
          src?: string
          'camera-controls'?: boolean
          'auto-rotate'?: boolean
          loading?: 'auto' | 'lazy' | 'eager'
          style?: React.CSSProperties
        },
        HTMLElement
      >
    }
  }
}
/* eslint-enable @typescript-eslint/no-namespace */

interface UniversalMediaModalProps {
  open: boolean
  onClose: () => void
  mediaUrl: string
  mediaName: string
  mediaPath: string
  currentIndex: number
  totalCount: number
  onPrevious: () => void
  onNext: () => void
}

const ImageViewer: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [zoom, setZoom] = React.useState(100)
  const [isActualSize, setIsActualSize] = React.useState(false)

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -10 : 10
    setZoom((prev) => Math.max(10, Math.min(1000, prev + delta)))
    setIsActualSize(false)
  }

  const toggleActualSize = () => {
    setIsActualSize(!isActualSize)
    if (!isActualSize) {
      setZoom(100)
    }
  }

  const resetView = () => {
    setZoom(100)
    setIsActualSize(false)
  }

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '70vh',
        backgroundColor: 'var(--bg-primary)',
        borderRadius: '8px',
        position: 'relative',
        overflow: 'hidden',
      }}
      onWheel={handleWheel}
    >
      <img
        src={src}
        alt={alt}
        style={{
          maxWidth: isActualSize ? 'none' : '100%',
          maxHeight: isActualSize ? 'none' : '70vh',
          width: isActualSize ? 'auto' : '100%',
          height: isActualSize ? 'auto' : '70vh',
          objectFit: 'contain',
          transform: `scale(${zoom / 100})`,
          transformOrigin: 'center center',
          transition: 'transform 0.1s ease',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: '16px',
          right: '16px',
          display: 'flex',
          gap: '8px',
          backgroundColor: 'rgba(0,0,0,0.7)',
          borderRadius: '4px',
          padding: '8px',
        }}
      >
        <button
          onClick={toggleActualSize}
          style={{
            color: 'white',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: '15px',
          }}
        >
          {isActualSize ? 'Fit' : 'Actual'}
        </button>
        <button
          onClick={resetView}
          style={{
            color: 'white',
            backgroundColor: 'transparent',
            border: 'none',
            cursor: 'pointer',
            fontSize: '15px',
          }}
        >
          Reset
        </button>
        <span style={{ color: 'white', fontSize: '15px' }}>{zoom}%</span>
      </div>
    </div>
  )
}

const ModelViewer: React.FC<{ src: string }> = ({ src }) => {
  const [isLoading, setIsLoading] = React.useState(true)
  const [hasError, setHasError] = React.useState(false)

  React.useEffect(() => {
    console.log('[3D VIEWER] Loading model:', src)
    // Reset states when src changes
    setIsLoading(true)
    setHasError(false)
  }, [src])

  return (
    <div
      style={{
        width: '100%',
        height: '70vh',
        backgroundColor: 'var(--bg-primary)',
        borderRadius: '8px',
        overflow: 'hidden',
        position: 'relative',
      }}
    >
      {isLoading && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'white',
            fontSize: '20px',
            zIndex: 1,
          }}
        >
          Loading 3D Model...
        </div>
      )}
      {hasError && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            color: 'white',
            fontSize: '20px',
            textAlign: 'center',
            zIndex: 1,
          }}
        >
          <div>⚠️ Error loading 3D model</div>
          <div style={{ fontSize: '15px', marginTop: '8px' }}>
            Check console for details
          </div>
        </div>
      )}
      {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
      {React.createElement('model-viewer' as any, {
        src,
        'camera-controls': true,
        'auto-rotate': true,
        loading: 'eager',
        'shadow-intensity': '1',
        'environment-image': 'neutral',
        style: {
          width: '100%',
          height: '100%',
        },
        onLoad: () => {
          console.log('[3D VIEWER] Model loaded successfully:', src)
          setIsLoading(false)
        },
        onError: (e: Event) => {
          console.error('[3D VIEWER] Model failed to load:', src, e)
          setIsLoading(false)
          setHasError(true)
        },
      })}
    </div>
  )
}

const AudioViewer: React.FC<{ src: string }> = ({ src }) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '50vh',
        backgroundColor: 'var(--bg-primary)',
        borderRadius: '8px',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <div style={{ fontSize: '60px' }}>🎵</div>
      <audio controls style={{ width: '100%', maxWidth: '400px' }}>
        <source src={src} />
        Your browser does not support the audio element.
      </audio>
    </div>
  )
}

const VideoViewer: React.FC<{ src: string }> = ({ src }) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#000',
        borderRadius: '8px',
        minHeight: '70vh',
      }}
    >
      <video controls style={{ maxWidth: '100%', maxHeight: '70vh' }}>
        <source src={src} />
        Your browser does not support the video element.
      </video>
    </div>
  )
}

const UnknownViewer: React.FC<{ fileName: string; extension: string }> = ({
  fileName,
  extension,
}) => {
  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '50vh',
        backgroundColor: 'var(--bg-primary)',
        borderRadius: '8px',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <div style={{ fontSize: '60px' }}>📄</div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{fileName}</div>
        <div style={{ fontSize: '18px', color: 'var(--text-secondary)' }}>
          {extension.toUpperCase()} file - Preview not available
        </div>
      </div>
    </div>
  )
}

export const UniversalMediaModal: React.FC<UniversalMediaModalProps> = ({
  open,
  onClose,
  mediaUrl,
  mediaName,
  mediaPath,
  currentIndex,
  totalCount,
  onPrevious,
  onNext,
}) => {
  const mediaInfo: MediaInfo = getMediaInfo(mediaName)

  // Keyboard navigation
  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault()
          onPrevious()
          break
        case 'ArrowRight':
          e.preventDefault()
          onNext()
          break
        case 'Escape':
          e.preventDefault()
          onClose()
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [open, onPrevious, onNext, onClose])

  const renderMediaViewer = () => {
    switch (mediaInfo.type) {
      case 'image':
        return <ImageViewer src={mediaUrl} alt={mediaName} />
      case '3d':
        return <ModelViewer src={mediaUrl} />
      case 'audio':
        return <AudioViewer src={mediaUrl} />
      case 'video':
        return <VideoViewer src={mediaUrl} />
      default:
        return (
          <UnknownViewer fileName={mediaName} extension={mediaInfo.extension} />
        )
    }
  }

  const getMediaTypeLabel = () => {
    switch (mediaInfo.type) {
      case 'image':
        return 'Image'
      case '3d':
        return '3D Model'
      case 'audio':
        return 'Audio'
      case 'video':
        return 'Video'
      default:
        return 'File'
    }
  }

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      width="95vw"
      style={{ maxWidth: 'none', maxHeight: '95vh' }}
      styles={{
        body: { padding: '0', maxHeight: '85vh', overflow: 'auto' },
      }}
      title={
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '16px 24px',
            borderBottom: '1px solid var(--border-color)',
          }}
        >
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '20px' }}>
              {mediaName}
            </div>
            <div style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              {getMediaTypeLabel()} • {mediaPath}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <button
              onClick={onPrevious}
              disabled={currentIndex === 0}
              style={{
                padding: '8px 16px',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                backgroundColor:
                  currentIndex === 0
                    ? 'var(--bg-primary)'
                    : 'var(--bg-secondary)',
                cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
                color: 'var(--text-primary)',
              }}
            >
              ← Previous
            </button>
            <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
              {currentIndex + 1} of {totalCount}
            </span>
            <button
              onClick={onNext}
              disabled={currentIndex === totalCount - 1}
              style={{
                padding: '8px 16px',
                border: '1px solid var(--border-color)',
                borderRadius: '6px',
                backgroundColor:
                  currentIndex === totalCount - 1
                    ? 'var(--bg-primary)'
                    : 'var(--bg-secondary)',
                cursor:
                  currentIndex === totalCount - 1 ? 'not-allowed' : 'pointer',
                color: 'var(--text-primary)',
              }}
            >
              Next →
            </button>
          </div>
        </div>
      }
    >
      <div style={{ padding: '24px' }}>
        {renderMediaViewer()}
        <div
          style={{
            marginTop: '16px',
            textAlign: 'center',
            fontSize: '12px',
            color: 'var(--text-secondary)',
          }}
        >
          Use arrow keys to navigate • Press ESC to close
        </div>
      </div>
    </Modal>
  )
}
