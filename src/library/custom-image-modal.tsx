import React, { useState, useRef, useEffect } from 'react'
import { Modal, Button, Space, Typography } from 'antd'
import {
  FullscreenOutlined,
  ReloadOutlined,
  CloseOutlined,
  LeftOutlined,
  RightOutlined,
} from '@ant-design/icons'

const { Text } = Typography

interface CustomImageModalProps {
  visible: boolean
  onClose: () => void
  imageSrc: string
  imageAlt: string
  fileName: string
  filePath: string
  currentIndex: number
  totalImages: number
  onNavigate: (direction: 'prev' | 'next') => void
}

export const CustomImageModal: React.FC<CustomImageModalProps> = ({
  visible,
  onClose,
  imageSrc,
  imageAlt,
  fileName,
  filePath,
  currentIndex,
  totalImages,
  onNavigate,
}) => {
  const [isActualSize, setIsActualSize] = useState(false)
  const [scale, setScale] = useState(1)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageNaturalSize, setImageNaturalSize] = useState({
    width: 0,
    height: 0,
  })
  const imageRef = useRef<any>(null)
  const containerRef = useRef<any>(null)

  // Reset state when modal opens/closes
  useEffect(() => {
    if (visible) {
      setIsActualSize(false)
      setScale(1)
      setImageLoaded(false)
    }
  }, [visible])

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!visible) return

      switch (e.key) {
        case 'ArrowLeft':
          e.preventDefault()
          handlePrevious()
          break
        case 'ArrowRight':
          e.preventDefault()
          handleNext()
          break
        case 'Escape':
          e.preventDefault()
          onClose()
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [visible, currentIndex])

  // Navigation functions
  const handlePrevious = () => {
    if (currentIndex > 0) {
      onNavigate('prev')
    }
  }

  const handleNext = () => {
    if (currentIndex < totalImages - 1) {
      onNavigate('next')
    }
  }

  // Handle image load to get natural dimensions
  const handleImageLoad = () => {
    if (imageRef.current) {
      setImageNaturalSize({
        width: imageRef.current.naturalWidth,
        height: imageRef.current.naturalHeight,
      })
      setImageLoaded(true)
    }
  }

  // Handle mouse wheel zoom
  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault()
    const delta = e.deltaY > 0 ? -0.1 : 0.1
    setScale((prevScale) => Math.max(0.1, Math.min(10, prevScale + delta)))
  }

  // Toggle between stretched and actual size
  const toggleActualSize = () => {
    setIsActualSize(!isActualSize)
    if (!isActualSize) {
      setScale(1) // Reset scale when switching to actual size
    }
  }

  // Reset to stretched view
  const resetView = () => {
    setIsActualSize(false)
    setScale(1)
  }

  // Calculate image dimensions based on mode
  const getImageStyle = () => {
    if (!imageLoaded) return {}

    if (isActualSize) {
      return {
        width: `${imageNaturalSize.width * scale}px`,
        height: `${imageNaturalSize.height * scale}px`,
        maxWidth: 'none',
        maxHeight: 'none',
      }
    } else {
      // Stretched mode - fill to widest edge while maintaining aspect ratio
      return {
        width: '100%',
        height: '100%',
        objectFit: 'contain' as const,
        transform: `scale(${scale})`,
        transformOrigin: 'center center',
      }
    }
  }

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      width="90vw"
      style={{ top: 20 }}
      bodyStyle={{
        padding: 0,
        height: '85vh',
        backgroundColor: '#8c8c8c',
        display: 'flex',
        flexDirection: 'column',
      }}
      title={null}
      closeIcon={null}
    >
      {/* Header with controls */}
      <div
        style={{
          padding: '12px 16px',
          backgroundColor: '#595959',
          borderBottom: '1px solid #434343',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexShrink: 0,
        }}
      >
        <div style={{ flex: 1, minWidth: 0 }}>
          <Text strong style={{ color: 'white', fontSize: '16px' }}>
            {fileName}
          </Text>
          <br />
          <Text style={{ color: '#d9d9d9', fontSize: '12px' }}>{filePath}</Text>
          {imageLoaded && (
            <>
              <br />
              <Text style={{ color: '#bfbfbf', fontSize: '11px' }}>
                {imageNaturalSize.width} × {imageNaturalSize.height} pixels
                {isActualSize
                  ? ` • Actual size ${Math.round(scale * 100)}%`
                  : ` • Stretched ${Math.round(scale * 100)}%`}
              </Text>
              <br />
              <Text style={{ color: '#bfbfbf', fontSize: '11px' }}>
                {currentIndex + 1} of {totalImages} images
              </Text>
            </>
          )}
        </div>

        <Space>
          <Button
            type="primary"
            ghost
            icon={<LeftOutlined />}
            onClick={handlePrevious}
            disabled={currentIndex === 0}
            style={{ color: 'white', borderColor: 'white' }}
          >
            Previous
          </Button>
          <Button
            type="primary"
            ghost
            icon={<RightOutlined />}
            onClick={handleNext}
            disabled={currentIndex === totalImages - 1}
            style={{ color: 'white', borderColor: 'white' }}
          >
            Next
          </Button>
          <Button
            type="primary"
            ghost
            icon={<FullscreenOutlined />}
            onClick={toggleActualSize}
            style={{ color: 'white', borderColor: 'white' }}
          >
            {isActualSize ? 'Stretch' : 'Actual Size'}
          </Button>
          <Button
            type="primary"
            ghost
            icon={<ReloadOutlined />}
            onClick={resetView}
            style={{ color: 'white', borderColor: 'white' }}
          >
            Reset
          </Button>
          <Button
            type="primary"
            ghost
            icon={<CloseOutlined />}
            onClick={onClose}
            style={{ color: 'white', borderColor: 'white' }}
          >
            Close
          </Button>
        </Space>
      </div>

      {/* Image container */}
      <div
        ref={containerRef}
        style={{
          flex: 1,
          backgroundColor: '#8c8c8c',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: isActualSize ? 'auto' : 'hidden',
          position: 'relative',
        }}
        onWheel={handleWheel}
      >
        <img
          ref={imageRef}
          src={imageSrc}
          alt={imageAlt}
          onLoad={handleImageLoad}
          style={{
            ...getImageStyle(),
            transition: isActualSize ? 'none' : 'transform 0.1s ease-out',
            cursor: isActualSize ? 'grab' : 'zoom-in',
          }}
          draggable={false}
        />
      </div>

      {/* Footer with instructions */}
      <div
        style={{
          padding: '8px 16px',
          backgroundColor: '#595959',
          borderTop: '1px solid #434343',
          flexShrink: 0,
        }}
      >
        <Text style={{ color: '#bfbfbf', fontSize: '11px' }}>
          Use mouse wheel to zoom • Left/Right arrow keys or buttons to navigate
          • Toggle between stretched and actual size • Reset to return to
          stretched view
        </Text>
      </div>
    </Modal>
  )
}
