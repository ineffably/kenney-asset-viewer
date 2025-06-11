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

const { CheckableTag } = Tag
import { ArrowLeftOutlined, SearchOutlined } from '@ant-design/icons'
import { notification } from 'antd'
import { AssetLoader, AssetCollection, AssetFile } from './asset-loader'
import { UniversalMediaModal } from './universal-media-modal'
import {
  canPreviewInModal,
  getMediaInfo,
  getPreviewIcon,
  canInlinePreview,
  filter3DModelsByPriority,
  filterFilesByType,
  getAvailableFileTypes,
} from './media-detector'
import Inline3DViewer from './inline-3d-viewer'
import { usePaginatedSearch } from './virtual-list-hook'
import { getAssetUrl } from './asset-path-utils'
import { assetUrlContext, logEnvironmentInfo } from './environment-context'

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
  
  // Initialize notification API
  const [api, contextHolder] = notification.useNotification()
  const [pageSize, setPageSize] = useState(48) // Standard page size
  const [typeFilter, setTypeFilter] = useState<string>('') // Type filter

  const assetLoader = AssetLoader.getInstance()

  // Apply filtering before search
  const getFilteredFiles = () => {
    if (!collection) return []
    let files = collection.files

    // Apply type filter - if no filter selected, show all
    if (typeFilter) {
      const fileNames = files.map(f => f.name)
      const filteredFileNames = filterFilesByType(fileNames, typeFilter)
      files = files.filter(f => filteredFileNames.includes(f.name))
      
      // Sort 3D models by priority when showing 3D types
      if (typeFilter.startsWith('3d-')) {
        const sorted3DFileNames = filter3DModelsByPriority(fileNames)
        files.sort((a, b) => {
          const indexA = sorted3DFileNames.indexOf(a.name)
          const indexB = sorted3DFileNames.indexOf(b.name)
          return indexA - indexB
        })
      }
    }

    return files
  }

  // Use paginated search for better performance
  const {
    currentItems: filteredAssets,
    currentPage,
    totalPages,
    totalItems,
    goToPage,
  } = usePaginatedSearch(
    getFilteredFiles(),
    searchQuery,
    ['name', 'path'],
    pageSize
  )

  useEffect(() => {
    // Log environment info for debugging
    logEnvironmentInfo()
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
      
      // Auto-detect best default filter based on available file types
      if (!typeFilter) {
        const availableTypes = new Set()
        data.files.forEach(file => {
          const mediaInfo = getMediaInfo(file.name)
          if (mediaInfo.type === 'image') {
            availableTypes.add('image')
          } else if (mediaInfo.type === '3d') {
            if (mediaInfo.extension === 'glb' || mediaInfo.extension === 'gltf') {
              availableTypes.add('3d-glb')
            } else if (mediaInfo.extension === 'obj') {
              availableTypes.add('3d-obj')
            } else if (mediaInfo.extension === 'fbx') {
              availableTypes.add('3d-fbx')
            }
          }
        })
        
        // Set default filter based on priority: 3D GLB/GLTF > Images > Other 3D formats
        if (availableTypes.has('3d-glb')) {
          setTypeFilter('3d-glb')
        } else if (availableTypes.has('image')) {
          setTypeFilter('image')
        } else if (availableTypes.has('3d-obj')) {
          setTypeFilter('3d-obj')
        } else if (availableTypes.has('3d-fbx')) {
          setTypeFilter('3d-fbx')
        }
      }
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
    const canInline = canInlinePreview(file.name)
    const mediaUrl = getAssetUrl(file.path)

    // Handle 3D models with inline viewer
    if (mediaInfo.type === '3d' && canInline) {
      return (
        <Inline3DViewer
          src={mediaUrl}
          filename={file.name}
          width={180}
          height={140}
          isModalOpen={isModalVisible}
          onCopy={() => openInExplorer(file.path)}
          onClick={
            canPreview
              ? () => {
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
        />
      )
    }

    // Handle images
    if (mediaInfo.type === 'image') {
      return (
        <Card
          className="image-thumbnail"
          bodyStyle={{ padding: 8 }}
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
          style={{ 
            cursor: 'pointer',
            width: 180 + 16,
            height: 140 + 48,
          }}
          size="small"
          title={
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>🖼️</span>
              <span style={{ fontSize: '12px', color: '#666' }}>
                {mediaInfo.extension.toUpperCase()}
              </span>
              <span style={{ 
                fontSize: '10px', 
                backgroundColor: '#1890ff', 
                color: 'white', 
                padding: '2px 6px', 
                borderRadius: '4px' 
              }}>
                IMAGE
              </span>
            </div>
          }
          extra={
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
                openInExplorer(file.path)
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
          }
        >
          <div 
            style={{ 
              width: 180, 
              height: 140, 
              position: 'relative',
              overflow: 'hidden',
              borderRadius: '4px',
              backgroundColor: '#f5f5f5'
            }}
          >
            <img
              src={mediaUrl}
              alt={file.name}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'contain',
                backgroundColor: '#8c8c8c',
                borderRadius: '4px',
              }}
            />
          </div>
        </Card>
      )
    }

    // Handle other media types (audio, video, non-inline 3D)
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
    console.log('[COPY] openInExplorer called with:', filePath)
    
    // Use the environment-aware context for proper file handling
    assetUrlContext.openInExplorer(filePath)
    
    // Show notification using hook-based API
    console.log('[COPY] Showing notification...')
    api.success({
      message: 'File path copied!',
      description: `${filePath}`,
      placement: 'bottomRight',
      duration: 3,
    })
    console.log('[COPY] Notification called')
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
      {contextHolder}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <Breadcrumb style={{ lineHeight: '32px' }}>
                <Breadcrumb.Item>
                  <Button
                    type="link"
                    icon={<ArrowLeftOutlined />}
                    onClick={onBack}
                    style={{ padding: 0, lineHeight: '32px' }}
                  >
                    Back to Collections
                  </Button>
                </Breadcrumb.Item>
                <Breadcrumb.Item>{collection.category}</Breadcrumb.Item>
                <Breadcrumb.Item>{collection.name}</Breadcrumb.Item>
              </Breadcrumb>

              <Row align="middle" gutter={[16, 0]} justify="space-between">
                <Col>
                  <Space align="center" size="middle">
                    <Title level={2} style={{ margin: 0 }}>
                      {collection.name}
                    </Title>
                    <Tag color="blue">{collection.category}</Tag>
                  </Space>
                </Col>
                <Col flex="1" style={{ paddingLeft: '16px', paddingRight: '16px' }}>
                  <Search
                    placeholder="Search files in this collection..."
                    allowClear
                    size="large"
                    prefix={<SearchOutlined />}
                    onSearch={handleSearch}
                    onChange={(e) => handleSearch(e.target.value)}
                    style={{ width: '100%' }}
                  />
                </Col>
                <Col>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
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
          </Space>
        </Col>
      </Row>


      {/* Filter Controls */}
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col span={24}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '16px',
              padding: '12px 16px',
              backgroundColor: 'var(--bg-secondary)',
              borderRadius: '8px',
              border: '1px solid var(--border-color)',
              flexWrap: 'wrap'
            }}
          >
            <Space align="center" wrap>
              <Text strong>Filters:</Text>
              
              {/* Type Filter Dropdown */}
              <Space align="center">
                <Text>Type:</Text>
                <Select
                  value={typeFilter}
                  onChange={setTypeFilter}
                  style={{ minWidth: 160 }}
                  size="small"
                >
                  {collection && getAvailableFileTypes(collection.files.map(f => f.name)).map(option => (
                    <Select.Option key={option.value} value={option.value}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%' }}>
                        <Tag color={
                          option.value === 'image' ? 'blue' :
                          option.value.startsWith('3d-') ? 'green' :
                          'default'
                        } style={{ margin: 0 }}>
                          {option.label}
                        </Tag>
                        <span style={{ marginLeft: 8 }}>({option.count})</span>
                      </div>
                    </Select.Option>
                  ))}
                </Select>
              </Space>
              
              {/* Priority indicator for 3D filters */}
              {typeFilter.startsWith('3d-') && (
                <Tag color="green" style={{ margin: 0 }}>
                  Priority: GLB/GLTF → OBJ → FBX → STL
                </Tag>
              )}
            </Space>
            
            {/* File count display */}
            {collection && (
              <Text type="secondary" style={{ marginLeft: 'auto' }}>
                {getFilteredFiles().length} files shown
              </Text>
            )}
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
              onClick={undefined}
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
