import React, { useState, useEffect } from 'react'
import { Spin, Card } from 'antd'
import '@google/model-viewer'
import { getMediaInfo } from './media-detector'

// Extend JSX types for model-viewer
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': any
    }
  }
}

interface Inline3DViewerProps {
  src: string
  filename: string
  width?: number
  height?: number
  className?: string
  onClick?: () => void
  isModalOpen?: boolean
  onCopy?: () => void
}

interface LoadingState {
  isLoading: boolean
  error: string | null
}

const Inline3DViewer: React.FC<Inline3DViewerProps> = ({
  src,
  filename,
  width = 200,
  height = 200,
  className,
  onClick,
  isModalOpen = false,
  onCopy,
}) => {
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: true,
    error: null,
  })

  // Generate a random starting rotation offset for staggered animations
  const randomOffset = useState(() => Math.random() * 360)[0]

  // Set a timeout to hide loading spinner if onLoad doesn't fire
  useEffect(() => {
    const timer = setTimeout(() => {
      if (loadingState.isLoading) {
        console.log('[3D THUMB] Timeout reached, assuming model loaded:', src)
        setLoadingState({ isLoading: false, error: null })
      }
    }, 3000) // 3 second timeout

    return () => clearTimeout(timer)
  }, [src, loadingState.isLoading])

  const mediaInfo = getMediaInfo(filename)
  const extension = mediaInfo.extension

  // Format priority order: GLB/GLTF → OBJ → FBX → STL
  const getFormatPriority = (ext: string): number => {
    switch (ext) {
      case 'glb':
      case 'gltf':
        return 1
      case 'obj':
        return 2
      case 'fbx':
        return 3
      case 'stl':
        return 4
      default:
        return 5
    }
  }

  const formatPriority = getFormatPriority(extension)
  const isHighPriority = formatPriority <= 2 // GLB/GLTF/OBJ

  return (
    <Card
      className={`inline-3d-viewer ${className || ''}`}
      bodyStyle={{ padding: 8 }}
      onClick={onClick}
      style={{ 
        cursor: onClick ? 'pointer' : 'default',
        width: width + 16, // Account for card padding
        height: height + 48, // Account for card header/footer
      }}
      size="small"
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span>🎮</span>
          <span style={{ fontSize: '12px', color: '#666' }}>
            {extension.toUpperCase()}
          </span>
          {isHighPriority && (
            <span style={{ 
              fontSize: '10px', 
              backgroundColor: '#228B22', 
              color: 'white', 
              padding: '2px 6px', 
              borderRadius: '4px' 
            }}>
              PREVIEW
            </span>
          )}
        </div>
      }
      extra={
        onCopy && (
          <div
            style={{
              cursor: 'pointer',
              padding: '2px',
              fontSize: '12px',
              color: '#cc6600',
            }}
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              console.log('[COPY] Copy button clicked in Inline3DViewer')
              if (onCopy) {
                console.log('[COPY] Calling onCopy function')
                onCopy()
              } else {
                console.warn('[COPY] No onCopy function provided')
              }
            }}
            onMouseDown={(e) => {
              e.stopPropagation()
            }}
            onMouseUp={(e) => {
              e.stopPropagation()
            }}
            title="Copy file path to clipboard"
          >
            ⧉
          </div>
        )
      }
    >
      <div 
        style={{ 
          width, 
          height, 
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '4px',
          background: 'linear-gradient(135deg, #6c757d 0%, #495057 50%, #343a40 100%)'
        }}
      >
        {loadingState.isLoading && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            zIndex: 10
          }}>
            <Spin size="small" />
          </div>
        )}
        
        {loadingState.error && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            textAlign: 'center',
            fontSize: '12px',
            color: '#ff4d4f',
            padding: '8px',
            maxWidth: '90%',
            zIndex: 10
          }}>
            <div>⚠️</div>
            <div style={{ marginTop: '4px' }}>
              {loadingState.error}
            </div>
          </div>
        )}

        {/* 
        SAVED LIGHTING PRESET: black-models-gray
        'shadow-intensity': '1', // Strong shadows for dramatic contrast
        'exposure': '2.5', // Very high exposure for maximum vibrancy
        'environment-image': 'studio', // Studio lighting for dramatic effect
        */}
        
        {/* Use model-viewer with better lighting */}
        {React.createElement('model-viewer' as any, {
          src,
          'camera-controls': false, // Disable for thumbnails
          'auto-rotate': !isModalOpen, // Disable rotation when modal is open
          'auto-rotate-delay': '0',
          'rotation-per-second': '34deg', // 25% slower than 45deg
          'camera-orbit': `${randomOffset}deg 75deg 4m`, // Random starting rotation for staggered effect
          loading: 'eager',
          'shadow-intensity': '0.5', // Medium shadows for depth
          'exposure': '1.8', // Higher exposure for vibrant colors
          // Remove environment-image entirely for pure model colors
          style: {
            width: '100%',
            height: '100%',
          },
          // Use addEventListener approach for more reliable events
          ref: (el: any) => {
            if (el) {
              el.addEventListener('load', () => {
                console.log('[3D THUMB] Model loaded via addEventListener:', src)
                setLoadingState({ isLoading: false, error: null })
              })
              el.addEventListener('error', (e: Event) => {
                console.error('[3D THUMB] Model error via addEventListener:', src, e)
                setLoadingState({ 
                  isLoading: false, 
                  error: 'Failed to load 3D model'
                })
              })
            }
          },
        })}
      </div>
    </Card>
  )
}

export default Inline3DViewer