import React, { useState } from 'react'
import { Modal, Image, Button, Space, Typography } from 'antd'
import {
  ZoomInOutlined,
  ZoomOutOutlined,
  RotateLeftOutlined,
  RotateRightOutlined,
  DownloadOutlined,
  FullscreenOutlined,
  FullscreenExitOutlined,
} from '@ant-design/icons'

const { Text } = Typography

interface AssetImageModalProps {
  visible: boolean
  onClose: () => void
  imageSrc: string
  imageAlt: string
  fileName: string
  filePath: string
}

export const AssetImageModal: React.FC<AssetImageModalProps> = ({
  visible,
  onClose,
  imageSrc,
  imageAlt,
  fileName,
  filePath,
}) => {
  const [scale, setScale] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [isFullscreen, setIsFullscreen] = useState(false)

  const handleZoomIn = () => {
    setScale((prev) => Math.min(prev + 0.2, 3))
  }

  const handleZoomOut = () => {
    setScale((prev) => Math.max(prev - 0.2, 0.2))
  }

  const handleRotateLeft = () => {
    setRotation((prev) => prev - 90)
  }

  const handleRotateRight = () => {
    setRotation((prev) => prev + 90)
  }

  const handleReset = () => {
    setScale(1)
    setRotation(0)
  }

  const handleFullscreen = () => {
    setIsFullscreen(!isFullscreen)
  }

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = imageSrc
    link.download = fileName
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  const openInExplorer = () => {
    const fullPath = filePath.replace(/\//g, '\\')
    window.open(`file:///${fullPath}`, '_blank')
  }

  const imageTransform = `scale(${scale}) rotate(${rotation}deg)`

  return (
    <Modal
      open={visible}
      onCancel={onClose}
      footer={null}
      width={isFullscreen ? '95vw' : '80vw'}
      style={{
        top: isFullscreen ? 10 : 50,
        maxWidth: isFullscreen ? 'none' : '1200px',
      }}
      bodyStyle={{
        padding: '16px',
        height: isFullscreen ? '85vh' : '70vh',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
      title={
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <Text strong>{fileName}</Text>
          <Text type="secondary" style={{ fontSize: '12px' }}>
            Scale: {Math.round(scale * 100)}% | Rotation: {rotation}°
          </Text>
        </div>
      }
    >
      <div style={{ marginBottom: '16px' }}>
        <Space wrap>
          <Button
            icon={<ZoomInOutlined />}
            onClick={handleZoomIn}
            disabled={scale >= 3}
          >
            Zoom In
          </Button>
          <Button
            icon={<ZoomOutOutlined />}
            onClick={handleZoomOut}
            disabled={scale <= 0.2}
          >
            Zoom Out
          </Button>
          <Button icon={<RotateLeftOutlined />} onClick={handleRotateLeft}>
            Rotate Left
          </Button>
          <Button icon={<RotateRightOutlined />} onClick={handleRotateRight}>
            Rotate Right
          </Button>
          <Button onClick={handleReset}>Reset</Button>
          <Button
            icon={
              isFullscreen ? <FullscreenExitOutlined /> : <FullscreenOutlined />
            }
            onClick={handleFullscreen}
          >
            {isFullscreen ? 'Exit Fullscreen' : 'Fullscreen'}
          </Button>
          <Button icon={<DownloadOutlined />} onClick={handleDownload}>
            Download
          </Button>
          <Button onClick={openInExplorer}>Open in Explorer</Button>
        </Space>
      </div>

      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'auto',
          border: '1px solid #f0f0f0',
          borderRadius: '4px',
          backgroundColor: '#fafafa',
        }}
      >
        <div
          style={{
            transform: imageTransform,
            transition: 'transform 0.3s ease',
            transformOrigin: 'center center',
          }}
        >
          <Image
            src={imageSrc}
            alt={imageAlt}
            style={{
              maxWidth: 'none',
              maxHeight: 'none',
              display: 'block',
            }}
            preview={false}
            fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvc6UAAABRWlDQ1BJQ0MgUHJvZmlsZQAAKJFjYGASSSwoyGFhYGDIzSspCnJ3UoiIjFJgf8LAwSDCIMogwMCcmFxc4BgQ4ANUwgCjUcG3awyMIPqyLsis7PPOq3QdDFcvjV3jOD1boQVTPQrgSkktTgbSf4A4LbmgqISBgTEFyFYuLykAsTuAbJEioKOA7DkgdjqEvQHEToKwj4DVhAQ5A9k3gGyB5IxEoBmML4BsnSQk8XQkNtReEOBxcfXxUQg1Mjc0dyHgXNJBSWpFCYh2zi+oLMpMzyhRcASGUqqCZ16yno6CkYGRAQMDKMwhqj/fAIcloxgHQqxAjIHBEugw5sUIsSQpBobtQPdLciLEVJYzMPBHMDBsayhILEqEO4DxG0txmrERhM29nYGBddr//5/DGRjYNRkY/l7////39v///y4Dmn+LgeHANwDrkl1AuO+pmgAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAwqADAAQAAAABAAAAwwAAAAD9b/HnAAAHlklEQVR4Ae3dP3Ik1RnG4W+FgYxYQFgxhYJJAwZLT8AgkOA8eABagANPAAKBgwcAQeDAEAgEDhwBBIEDRyAQ+LEASUhOgSPHBiQZhBLX5P2ey5r3P/5EeQyBzKxOvvNtt7Z6vbbOzMwBkEAhZiB9tYDAfPNGN8AV4BfAH4EXwa+A04F9FfC7eQdBHwdwFXgJ+BXwF2AXOBU4zDgU/AVQfgH8HfgGOAV8CugJwPAJ4ATwBeA3wElAC94YpwgfdNOhBZ8FXgBeAHbBVYBvfT8AngY+B/wc+CdwBnjJfV+lPjWGY8B3gF8B/wA+B7zBGJ4GfgI8BVwBPgBeC1wPVAL9I+BgwO+A9wKHCu8+S8BLwA+B54CXGsPTwE+Be4CzwH8DlwElUEf/BjgSeOZg3BVdkQH4APBn4AtAA6NUgO8D3wW+AbwT2FdHHgRuAR4AnAu8FrwW6DPfAT4C3Am8AHgj0Ge+GNgRJ4EPAh8E7gN8CjwIeC0l0DswQQmaNF0HdKUQqIDPA68Hz7yt6q2An7ovAy7I3AxY5aeAD48D7wZeBXws/CmwKxjAteBvwGeBY8FdTg//BtwFPAG8FHgQLLr6Y2CrOgt8A3gLcClwl/t7gBfcOwDXAqeCLhSc/TnwceB24AzwJ+A8cClwkFEOIbdRCNol3wP8CjgP3AmcDhxmHEMdRRoI3gj0oPIisKIrJ4GPA78F/gtY5VeCsQ4gtdHx"
          />
        </div>
      </div>

      <div style={{ marginTop: '16px', textAlign: 'center' }}>
        <Text type="secondary" style={{ fontSize: '12px' }}>
          {filePath}
        </Text>
      </div>
    </Modal>
  )
}
