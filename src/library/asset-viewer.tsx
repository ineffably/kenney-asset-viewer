import React, { useState, useEffect } from 'react'
import {
  Card,
  List,
  Input,
  Button,
  Space,
  Typography,
  Tag,
  Row,
  Col,
  Spin,
  Alert,
  Breadcrumb,
  Image,
  Empty,
  Pagination,
} from 'antd'
import {
  ArrowLeftOutlined,
  SearchOutlined,
  FileImageOutlined,
  SoundOutlined,
  FileOutlined,
} from '@ant-design/icons'
import { AssetLoader, AssetCollection, AssetFile } from './asset-loader'
import { AssetImageModal } from './asset-image-modal'
import { usePaginatedSearch } from './virtual-list-hook'

const { Title, Text } = Typography
const { Search } = Input

interface AssetViewerProps {
  jsonFile: string
  onBack: () => void
}

export const AssetViewer: React.FC<AssetViewerProps> = ({
  jsonFile,
  onBack,
}) => {
  const [collection, setCollection] = useState<AssetCollection | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedImage, setSelectedImage] = useState<AssetFile | null>(null)
  const [isModalVisible, setIsModalVisible] = useState(false)

  const assetLoader = AssetLoader.getInstance()

  // Use paginated search for better performance
  const {
    currentItems: filteredAssets,
    currentPage,
    totalPages,
    totalItems,
    hasNext,
    hasPrev,
    goToPage,
    nextPage,
    prevPage,
  } = usePaginatedSearch(
    collection?.files || [],
    searchQuery,
    ['name', 'path'],
    24 // Show 24 items per page (4 rows of 6 items)
  )

  useEffect(() => {
    loadCollection()
  }, [jsonFile])

  const loadCollection = async () => {
    console.log(`[VIEWER] 🎬 Starting to load collection: ${jsonFile}`)
    const startTime = Date.now()

    try {
      setLoading(true)
      const data = await assetLoader.loadAssetCollection(jsonFile)
      const loadTime = Date.now() - startTime
      console.log(`[VIEWER] ✅ Collection loaded in ${loadTime}ms: ${data.name} (${data.files.length} files)`)
      
      setCollection(data)
      setError(null)
    } catch (err) {
      const loadTime = Date.now() - startTime
      console.error(`[VIEWER] ❌ Failed to load collection after ${loadTime}ms:`, err)
      setError(err instanceof Error ? err.message : 'Failed to load collection')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearchQuery(value)
  }

  const getFileIcon = (fileName: string) => {
    const ext = fileName.split('.').pop()?.toLowerCase()
    if (['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp'].includes(ext || '')) {
      return <FileImageOutlined />
    }
    if (['mp3', 'wav', 'ogg', 'flac'].includes(ext || '')) {
      return <SoundOutlined />
    }
    return <FileOutlined />
  }

  const getFilePreview = (file: AssetFile) => {
    const ext = file.name.split('.').pop()?.toLowerCase()
    const isImage = ['png', 'jpg', 'jpeg', 'gif', 'svg', 'webp'].includes(
      ext || ''
    )

    if (isImage) {
      // Convert file path to URL path for serving
      const imageUrl = `/assets/${file.path}`
      
      return (
        <div
          style={{ cursor: 'pointer', position: 'relative' }}
          onClick={(e) => {
            e.stopPropagation()
            setSelectedImage(file)
            setIsModalVisible(true)
          }}
        >
          <Image
            src={imageUrl}
            alt={file.name}
            width={120}
            height={80}
            style={{ objectFit: 'cover' }}
            preview={false}
            fallback="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMIAAADDCAYAAADQvc6UAAABRWlDQ1BJQ0MgUHJvZmlsZQAAKJFjYGASSSwoyGFhYGDIzSspCnJ3UoiIjFJgf8LAwSDCIMogwMCcmFxc4BgQ4ANUwgCjUcG3awyMIPqyLsis7PPOq3QdDFcvjV3jOD1boQVTPQrgSkktTgbSf4A4LbmgqISBgTEFyFYuLykAsTuAbJEioKOA7DkgdjqEvQHEToKwj4DVhAQ5A9k3gGyB5IxEoBmML4BsnSQk8XQkNtReEOBxcfXxUQg1Mjc0dyHgXNJBSWpFCYh2zi+oLMpMzyhRcASGUqqCZ16yno6CkYGRAQMDKMwhqj/fAIcloxgHQqxAjIHBEugw5sUIsSQpBobtQPdLciLEVJYzMPBHMDBsayhILEqEO4DxG0txmrERhM29nYGBddr//5/DGRjYNRkY/l7////39v///y4Dmn+LgeHANwDrkl1AuO+pmgAAADhlWElmTU0AKgAAAAgAAYdpAAQAAAABAAAAGgAAAAAAAqACAAQAAAABAAAAwqADAAQAAAABAAAAwwAAAAD9b/HnAAAHlklEQVR4Ae3dP3Ik1RnG4W+FgYxYQFgxhYJJAwZLT8AgkOA8eABagANPAAKBgwcAQeDAEAgEDhwBBIEDRyAQ+LEASUhOgSPHBiQZhBLX5P2ey5r3P/5EeQyBzKxOvvNtt7Z6vbbOzMwBkEAhZiB9tYDAfPNGN8AV4BfAH4EXwa+A04F9FfC7eQdBHwdwFXgJ+BXwF2AXOBU4zDgU/AVQfgH8HfgGOAV8CugJwPAJ4ATwBeA3wElAC94YpwgfdNOhBZ8FXgBeAHbBVYBvfT8AngY+B/wc+CdwBnjJfV+lPjWGY8B3gF8B/wA+B7zBGJ4GfgI8BVwBPgBeC1wPVAL9I+BgwO+A9wKHCu8+S8BLwA+B54CXGsPTwE+Be4CzwH8DlwElUEf/BjgSeOZg3BVdkQH4APBn4AtAA6NUgO8D3wW+AbwT2FdHHgRuAR4AnAu8FrwW6DPfAT4C3Am8AHgj0Ge+GNgRJ4EPAh8E7gN8CjwIeC0l0DswQQmaNF0HdKUQqIDPA68Hz7yt6q2An7ovAy7I3AxY5aeAD48D7wZeBXws/CmwKxjAteBvwGeBY8FdTg//BtwFPAG8FHgQLLr6Y2CrOgt8A3gLcClwl/t7gBfcOwDXAqeCLhSc/TnwceB24AzwJ+A8cClwkFEOIbdRCNol3wP8CjgP3AmcDhxmHEMdRRoI3gj0oPIisKIrJ4GPA78F/gtY5VeCsQ4gtdHx"
          />
          <div
            style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              background: 'rgba(0, 0, 0, 0.6)',
              color: 'white',
              padding: '2px 4px',
              borderRadius: '2px',
              fontSize: '10px',
            }}
          >
            🔍
          </div>
        </div>
      )
    }

    return (
      <div
        style={{
          width: 120,
          height: 80,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#f5f5f5',
          border: '1px solid #d9d9d9',
        }}
      >
        {getFileIcon(file.name)}
      </div>
    )
  }

  const openInExplorer = (filePath: string) => {
    const fullPath = filePath.replace(/\//g, '\\')
    window.open(`file:///${fullPath}`, '_blank')
  }

  const handleCloseModal = () => {
    setIsModalVisible(false)
    setSelectedImage(null)
  }

  if (loading) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '400px',
        }}
      >
        <Spin size="large" />
      </div>
    )
  }

  if (error) {
    return (
      <Alert
        message="Error Loading Collection"
        description={error}
        type="error"
        showIcon
        action={
          <Button onClick={loadCollection} style={{ marginLeft: '8px' }}>
            Retry
          </Button>
        }
      />
    )
  }

  if (!collection) {
    return <Empty description="No collection data available" />
  }

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <Space direction="vertical" size="small" style={{ width: '100%' }}>
            <Breadcrumb>
              <Breadcrumb.Item>
                <Button
                  type="link"
                  icon={<ArrowLeftOutlined />}
                  onClick={onBack}
                  style={{ padding: 0 }}
                >
                  Back to Collections
                </Button>
              </Breadcrumb.Item>
              <Breadcrumb.Item>{collection.category}</Breadcrumb.Item>
              <Breadcrumb.Item>{collection.name}</Breadcrumb.Item>
            </Breadcrumb>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Title level={2} style={{ margin: 0 }}>
                {collection.name}
              </Title>
              <Tag color="blue">{collection.category}</Tag>
            </div>
          </Space>
        </Col>
      </Row>

      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={18}>
          <Search
            placeholder="Search files in this collection..."
            allowClear
            size="large"
            prefix={<SearchOutlined />}
            onSearch={handleSearch}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </Col>
        <Col xs={24} sm={6}>
          <div style={{ textAlign: 'right' }}>
            <Text type="secondary">
              {totalItems} of {collection.files.length} files
            </Text>
          </div>
        </Col>
      </Row>

      <List
        grid={{
          gutter: 16,
          xs: 1,
          sm: 2,
          md: 3,
          lg: 4,
          xl: 6,
          xxl: 6,
        }}
        dataSource={filteredAssets}
        renderItem={(file) => (
          <List.Item>
            <Card
              hoverable
              size="small"
              style={{ height: '180px' }}
              onClick={() => openInExplorer(file.path)}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  gap: '8px',
                }}
              >
                {getFilePreview(file)}
                <div style={{ flex: 1, minHeight: 0 }}>
                  <Text
                    style={{
                      fontSize: '12px',
                      wordBreak: 'break-word',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                    }}
                    title={file.name}
                  >
                    {file.name}
                  </Text>
                </div>
              </div>
            </Card>
          </List.Item>
        )}
      />

      {totalPages > 1 && (
        <Row justify="center" style={{ marginTop: '24px' }}>
          <Col>
            <Pagination
              current={currentPage}
              total={totalItems}
              pageSize={24}
              showSizeChanger={false}
              showQuickJumper
              showTotal={(total, range) =>
                `${range[0]}-${range[1]} of ${total} files`
              }
              onChange={goToPage}
            />
          </Col>
        </Row>
      )}

      {selectedImage && (
        <AssetImageModal
          visible={isModalVisible}
          onClose={handleCloseModal}
          imageSrc={`/assets/${selectedImage.path}`}
          imageAlt={selectedImage.name}
          fileName={selectedImage.name}
          filePath={selectedImage.path}
        />
      )}
    </div>
  )
}
