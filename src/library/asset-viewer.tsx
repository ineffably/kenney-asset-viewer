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
  Empty,
  Pagination,
  Select,
} from 'antd'
import { ArrowLeftOutlined, SearchOutlined } from '@ant-design/icons'
import { AssetLoader, AssetCollection, AssetFile } from './asset-loader'
import { UniversalMediaModal } from './universal-media-modal'
import {
  canPreviewInModal,
  getMediaInfo,
  getPreviewIcon,
} from './media-detector'
import { usePaginatedSearch } from './virtual-list-hook'
import { getAssetUrl } from './asset-path-utils'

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
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [pageSize, setPageSize] = useState(48) // Default to 48 items per page

  const assetLoader = AssetLoader.getInstance()

  // Use paginated search for better performance
  const {
    currentItems: filteredAssets,
    currentPage,
    totalPages,
    totalItems,
    goToPage,
  } = usePaginatedSearch(
    collection?.files || [],
    searchQuery,
    ['name', 'path'],
    pageSize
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
      console.log(
        `[VIEWER] ✅ Collection loaded in ${loadTime}ms: ${data.name} (${data.files.length} files)`
      )

      setCollection(data)
      setError(null)
    } catch (err) {
      const loadTime = Date.now() - startTime
      if (typeof process === 'undefined' || process.env.NODE_ENV !== 'test') {
        console.error(
          `[VIEWER] ❌ Failed to load collection after ${loadTime}ms:`,
          err
        )
      }
      setError(err instanceof Error ? err.message : 'Failed to load collection')
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (value: string) => {
    setSearchQuery(value)
  }

  const getFilePreview = (file: AssetFile) => {
    const mediaInfo = getMediaInfo(file.name)
    const canPreview = canPreviewInModal(file.name)
    const mediaUrl = getAssetUrl(file.path)

    if (mediaInfo.type === 'image') {
      return (
        <div
          style={{
            width: 180,
            height: 140,
            backgroundColor: '#8c8c8c',
            border: '1px solid #d9d9d9',
            borderRadius: '4px',
            overflow: 'hidden',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
          onClick={(e) => {
            e.stopPropagation()
            const allPreviewableFiles = getAllPreviewableFiles()
            const fileIndex = allPreviewableFiles.findIndex(
              (f) => f.name === file.name
            )
            setSelectedImage(file)
            setSelectedImageIndex(fileIndex)
            setIsModalVisible(true)
          }}
        >
          <img
            src={mediaUrl}
            alt={file.name}
            width={180}
            height={140}
            style={{
              objectFit: 'contain',
              backgroundColor: '#8c8c8c',
              borderRadius: '4px',
            }}
          />
        </div>
      )
    }

    return (
      <div
        style={{
          width: 180,
          height: 140,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--bg-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: '4px',
          cursor: canPreview ? 'pointer' : 'default',
          position: 'relative',
        }}
        onClick={
          canPreview
            ? (e) => {
                e.stopPropagation()
                const allPreviewableFiles = getAllPreviewableFiles()
                const fileIndex = allPreviewableFiles.findIndex(
                  (f) => f.name === file.name
                )
                setSelectedImage(file)
                setSelectedImageIndex(fileIndex)
                setIsModalVisible(true)
              }
            : undefined
        }
      >
        <div style={{ fontSize: '60px', opacity: 0.7 }}>
          {getPreviewIcon(mediaInfo)}
        </div>
        {canPreview && (
          <div
            style={{
              position: 'absolute',
              bottom: '4px',
              right: '4px',
              backgroundColor: 'rgba(0,0,0,0.6)',
              color: 'white',
              fontSize: '13px',
              padding: '2px 4px',
              borderRadius: '2px',
            }}
          >
            Preview
          </div>
        )}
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
    setSelectedImageIndex(0)
  }

  // Get ALL previewable files from the entire collection (not just current page)
  const getAllPreviewableFiles = () => {
    if (!collection) return []
    return collection.files.filter((f: AssetFile) => canPreviewInModal(f.name))
  }

  const handleNavigateMedia = (direction: 'prev' | 'next') => {
    const allPreviewableFiles = getAllPreviewableFiles()

    let newIndex = selectedImageIndex
    if (direction === 'prev' && selectedImageIndex > 0) {
      newIndex = selectedImageIndex - 1
    } else if (
      direction === 'next' &&
      selectedImageIndex < allPreviewableFiles.length - 1
    ) {
      newIndex = selectedImageIndex + 1
    }

    if (newIndex !== selectedImageIndex) {
      setSelectedImageIndex(newIndex)
      setSelectedImage(allPreviewableFiles[newIndex])
    }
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
          <div
            style={{
              textAlign: 'right',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              gap: '8px',
            }}
          >
            <Text type="secondary">
              {totalItems} of {collection.files.length} files
            </Text>
            <Select
              value={pageSize}
              onChange={setPageSize}
              size="small"
              options={[
                { label: '24 per page', value: 24 },
                { label: '48 per page', value: 48 },
                { label: '72 per page', value: 72 },
                { label: '96 per page', value: 96 },
              ]}
              style={{ width: 120 }}
            />
          </div>
        </Col>
      </Row>

      <List
        grid={{
          gutter: 16,
          xs: 1,
          sm: 2,
          md: 4,
          lg: 6,
          xl: 8,
          xxl: 10,
        }}
        dataSource={filteredAssets}
        renderItem={(file) => (
          <List.Item>
            <Card
              hoverable
              size="small"
              onClick={() => openInExplorer(file.path)}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: '8px',
                }}
              >
                {getFilePreview(file)}
                <div
                  style={{
                    textAlign: 'center',
                    paddingTop: '4px',
                    paddingBottom: '4px',
                  }}
                >
                  <Text
                    style={{
                      fontSize: '15px',
                      wordBreak: 'break-word',
                      display: '-webkit-box',
                      WebkitLineClamp: 2,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden',
                      lineHeight: '1.2',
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
              pageSize={pageSize}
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
        <UniversalMediaModal
          open={isModalVisible}
          onClose={handleCloseModal}
          mediaUrl={getAssetUrl(selectedImage.path)}
          mediaName={selectedImage.name}
          mediaPath={selectedImage.path}
          currentIndex={selectedImageIndex}
          totalCount={getAllPreviewableFiles().length}
          onPrevious={() => handleNavigateMedia('prev')}
          onNext={() => handleNavigateMedia('next')}
        />
      )}
    </div>
  )
}
