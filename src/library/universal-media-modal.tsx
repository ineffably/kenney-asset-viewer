import React, { useEffect } from 'react'
import { Modal, notification } from 'antd'
import '@google/model-viewer'
import { getMediaInfo, MediaInfo } from './media-detector'
import { getThemeColors } from './theme-utils'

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
          'auto-rotate-delay'?: string
          'rotation-per-second'?: string
          'camera-orbit'?: string
          loading?: 'auto' | 'lazy' | 'eager'
          'shadow-intensity'?: string
          'exposure'?: string
          'tone-mapping'?: string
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
  // Collection context for enhanced navigation
  collectionName?: string
  onViewAssets?: () => void
}

const ImageViewer: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [zoom, setZoom] = React.useState(100)
  const [isActualSize, setIsActualSize] = React.useState(false)
  const themeColors = getThemeColors()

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
        backgroundColor: themeColors.neutralBackground,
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
        background: 'linear-gradient(135deg, #6c757d 0%, #495057 50%, #343a40 100%)',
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
        'auto-rotate-delay': '3000', // 3 seconds delay after user interaction before auto-rotate resumes
        'rotation-per-second': '30deg', // Half speed of thumbnails (60deg / 2)
        loading: 'eager',
        'shadow-intensity': '0.3', // Reduced shadow intensity
        'exposure': '1', // Normal exposure
        'tone-mapping': 'neutral', // Better tone mapping
        // Removed environment-image to reduce over-saturation
        style: {
          width: '100%',
          height: '100%',
        },
        // Use addEventListener approach for more reliable events
        ref: (el: any) => {
          if (el) {
            el.addEventListener('load', () => {
              console.log('[3D VIEWER] Model loaded via addEventListener:', src)
              setIsLoading(false)
            })
            el.addEventListener('error', (e: Event) => {
              console.error('[3D VIEWER] Model error via addEventListener:', src, e)
              setIsLoading(false)
              setHasError(true)
            })
          }
        },
      })}
    </div>
  )
}

const AudioViewer: React.FC<{ src: string }> = ({ src }) => {
  const themeColors = getThemeColors()

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '50vh',
        backgroundColor: themeColors.neutralBackground,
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
  const themeColors = getThemeColors()

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: themeColors.neutralBackground,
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
  const themeColors = getThemeColors()

  return (
    <div
      style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        minHeight: '50vh',
        backgroundColor: themeColors.bgPrimary,
        borderRadius: '8px',
        flexDirection: 'column',
        gap: '16px',
      }}
    >
      <div style={{ fontSize: '60px' }}>📄</div>
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontSize: '20px', fontWeight: 'bold' }}>{fileName}</div>
        <div style={{ fontSize: '18px', color: themeColors.textSecondary }}>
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
  collectionName,
  onViewAssets,
}) => {
  const mediaInfo: MediaInfo = getMediaInfo(mediaName)
  const themeColors = getThemeColors()
  
  // Initialize notification API
  const [api, contextHolder] = notification.useNotification()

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
    <>
      {contextHolder}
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
            borderBottom: `1px solid ${themeColors.borderColor}`,
          }}
        >
          <div>
            <div style={{ fontWeight: 'bold', fontSize: '20px' }}>
              {mediaName}
            </div>
            <div style={{ fontSize: '14px', color: themeColors.textSecondary }}>
              {mediaInfo.type === '3d' ? (
                getMediaTypeLabel()
              ) : (
                `${getMediaTypeLabel()} • ${mediaPath}`
              )}
            </div>
            {collectionName && (
              <div
                style={{
                  fontSize: '13px',
                  color: themeColors.accentColor,
                  marginTop: '4px',
                }}
              >
                From: {collectionName}
              </div>
            )}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            {onViewAssets && collectionName && (
              <button
                onClick={onViewAssets}
                style={{
                  padding: '8px 16px',
                  border: '1px solid #228B22',
                  borderRadius: '6px',
                  backgroundColor: '#228B22',
                  cursor: 'pointer',
                  color: 'white',
                  fontSize: '14px',
                }}
              >
                View Assets for {collectionName}
              </button>
            )}
            <button
              onClick={() => {
                if (navigator.clipboard) {
                  navigator.clipboard.writeText(mediaPath).then(() => {
                    console.log(`[MODAL COPY] Copied to clipboard: ${mediaPath}`)
                    // Show notification
                    api.success({
                      message: 'File path copied!',
                      description: `${mediaPath}`,
                      placement: 'bottomRight',
                      duration: 3,
                    })
                  }).catch(() => {
                    console.warn(`[MODAL COPY] Failed to copy: ${mediaPath}`)
                    api.error({
                      message: 'Copy failed!',
                      description: 'Could not copy file path to clipboard',
                      placement: 'bottomRight',
                      duration: 3,
                    })
                  })
                }
              }}
              style={{
                padding: '8px 16px',
                border: '1px solid #cc6600',
                borderRadius: '6px',
                backgroundColor: '#cc6600',
                cursor: 'pointer',
                color: 'white',
                fontSize: '14px',
              }}
              title="Copy file path to clipboard"
            >
              Copy Path
            </button>
            <button
              onClick={onPrevious}
              disabled={currentIndex === 0}
              style={{
                padding: '8px 16px',
                border: `1px solid ${themeColors.borderColor}`,
                borderRadius: '6px',
                backgroundColor:
                  currentIndex === 0
                    ? themeColors.bgPrimary
                    : themeColors.bgSecondary,
                cursor: currentIndex === 0 ? 'not-allowed' : 'pointer',
                color: themeColors.textPrimary,
              }}
            >
              ← Previous
            </button>
            <span
              style={{ fontSize: '14px', color: themeColors.textSecondary }}
            >
              {currentIndex + 1} of {totalCount}
            </span>
            <button
              onClick={onNext}
              disabled={currentIndex === totalCount - 1}
              style={{
                padding: '8px 16px',
                border: `1px solid ${themeColors.borderColor}`,
                borderRadius: '6px',
                backgroundColor:
                  currentIndex === totalCount - 1
                    ? themeColors.bgPrimary
                    : themeColors.bgSecondary,
                cursor:
                  currentIndex === totalCount - 1 ? 'not-allowed' : 'pointer',
                color: themeColors.textPrimary,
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
            color: themeColors.textSecondary,
          }}
        >
          Use arrow keys to navigate • Press ESC to close
        </div>
      </div>
    </Modal>
    </>
  )
}
