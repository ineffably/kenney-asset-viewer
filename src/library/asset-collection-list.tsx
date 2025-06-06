import React, { useState, useEffect } from 'react'
import {
  Card,
  List,
  Input,
  Select,
  Space,
  Typography,
  Tag,
  Row,
  Col,
  Spin,
  Alert,
  Carousel,
} from 'antd'
import { SearchOutlined, FolderOutlined } from '@ant-design/icons'
import { AssetLoader, AssetIndex } from './asset-loader'
import {
  findPreviewImages,
  getPreviewImageUrl,
  PreviewImage,
} from './preview-image-finder'
import { UniversalMediaModal } from './universal-media-modal'

const { Title, Text } = Typography
const { Search } = Input
const { Option } = Select

interface AssetCollectionListProps {
  onCollectionSelect: (collectionName: string) => void
}

export const AssetCollectionList: React.FC<AssetCollectionListProps> = ({
  onCollectionSelect,
}) => {
  const [assetIndex, setAssetIndex] = useState<AssetIndex | null>(null)
  const [filteredCollections, setFilteredCollections] = useState<
    AssetIndex['folders']
  >([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('')
  const [previewImages, setPreviewImages] = useState<
    Map<string, PreviewImage[]>
  >(new Map())
  const [previewModalOpen, setPreviewModalOpen] = useState(false)
  const [selectedPreviewImage, setSelectedPreviewImage] =
    useState<PreviewImage | null>(null)
  const [allPreviewImages, setAllPreviewImages] = useState<PreviewImage[]>([])
  const [currentPreviewIndex, setCurrentPreviewIndex] = useState(0)
  const [selectedCollectionName, setSelectedCollectionName] = useState<
    string | null
  >(null)

  const assetLoader = AssetLoader.getInstance()

  useEffect(() => {
    loadAssetIndex()
  }, [])

  useEffect(() => {
    if (assetIndex) {
      filterCollections()
    }
  }, [assetIndex, searchQuery, selectedCategory])

  const loadAssetIndex = async () => {
    try {
      setLoading(true)
      const index = await assetLoader.loadAssetIndex()

      setAssetIndex(index)
      setFilteredCollections(index.folders)
      setError(null)
    } catch (err) {
      console.error('[COLLECTION-LIST] ❌ Failed to load index:', err)
      setError(err instanceof Error ? err.message : 'Failed to load assets')
    } finally {
      setLoading(false)
    }
  }

  const filterCollections = () => {
    if (!assetIndex) return

    let results = assetIndex.folders

    if (searchQuery) {
      results = assetLoader.searchCollections(searchQuery)
    }

    if (selectedCategory) {
      results = results.filter((folder) => folder.category === selectedCategory)
    }

    setFilteredCollections(results)
  }

  const handleSearch = (value: string) => {
    setSearchQuery(value)
  }

  const handleCategoryChange = (value: string) => {
    setSelectedCategory(value)
  }

  const loadPreviewImagesForCollection = async (jsonFile: string) => {
    if (previewImages.has(jsonFile)) {
      return previewImages.get(jsonFile)!
    }

    try {
      const collection = await assetLoader.loadAssetCollection(jsonFile)
      const previews = findPreviewImages(collection.files)
      setPreviewImages((prev) => new Map(prev).set(jsonFile, previews))
      return previews
    } catch {
      return []
    }
  }

  const handlePreviewImageClick = (
    e: React.MouseEvent,
    previewImage: PreviewImage,
    collectionName?: string
  ) => {
    e.stopPropagation() // Prevent card click

    // Collect all preview images from all visible collections
    const allPreviews: PreviewImage[] = []
    for (const [, previews] of previewImages) {
      allPreviews.push(...previews)
    }

    setAllPreviewImages(allPreviews)
    setSelectedPreviewImage(previewImage)
    setCurrentPreviewIndex(
      allPreviews.findIndex((p) => p.path === previewImage.path)
    )
    setSelectedCollectionName(collectionName || null)
    setPreviewModalOpen(true)
  }

  const handlePreviewModalClose = () => {
    setPreviewModalOpen(false)
    setSelectedPreviewImage(null)
    setSelectedCollectionName(null)
  }

  const handlePreviewNavigation = (direction: 'prev' | 'next') => {
    const newIndex =
      direction === 'prev'
        ? Math.max(0, currentPreviewIndex - 1)
        : Math.min(allPreviewImages.length - 1, currentPreviewIndex + 1)

    setCurrentPreviewIndex(newIndex)
    setSelectedPreviewImage(allPreviewImages[newIndex])
  }

  const getCategoryColor = (category: string) => {
    const colors = {
      '2D assets': 'blue',
      '3D assets': 'green',
      'UI assets': 'purple',
      Audio: 'orange',
      Icons: 'cyan',
      Fonts: 'red',
    }
    return colors[category as keyof typeof colors] || 'default'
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
        message="Error Loading Assets"
        description={error}
        type="error"
        showIcon
        action={
          <button onClick={loadAssetIndex} style={{ marginLeft: '8px' }}>
            Retry
          </button>
        }
      />
    )
  }

  if (!assetIndex) {
    return <div>No asset data available</div>
  }

  // Component to render preview images in card body with carousel
  const PreviewImageBody: React.FC<{
    collection: AssetIndex['folders'][0]
  }> = ({ collection }) => {
    const [previews, setPreviews] = useState<PreviewImage[]>([])
    const [loaded, setLoaded] = useState(false)
    const [autoplayEnabled, setAutoplayEnabled] = useState(false)

    useEffect(() => {
      const loadPreviews = async () => {
        const previewsForCollection = await loadPreviewImagesForCollection(
          collection.jsonFile
        )
        setPreviews(previewsForCollection)
        setLoaded(true)

        // Enable autoplay with random delay to prevent synchronized rotation
        if (previewsForCollection.length > 1) {
          const randomDelay = Math.random() * 2000 // 0-2 seconds random delay
          window.setTimeout(() => {
            setAutoplayEnabled(true)
          }, randomDelay)
        }
      }
      loadPreviews()
    }, [collection.jsonFile])

    if (!loaded || previews.length === 0) {
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            backgroundColor: 'var(--bg-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-secondary)',
            fontSize: '15px',
          }}
        >
          No preview available
        </div>
      )
    }

    // If only one image, show it directly
    if (previews.length === 1) {
      const primaryPreview = previews[0]
      return (
        <div
          style={{
            width: '100%',
            height: '100%',
            cursor: 'pointer',
            overflow: 'hidden',
          }}
          onClick={(e) =>
            handlePreviewImageClick(e, primaryPreview, collection.name)
          }
          title={`Click to preview: ${primaryPreview.name}`}
        >
          <img
            src={getPreviewImageUrl(primaryPreview.path)}
            alt={primaryPreview.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>
      )
    }

    // Multiple images - use carousel
    return (
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
        }}
      >
        <Carousel
          autoplay={autoplayEnabled}
          autoplaySpeed={3000 + Math.random() * 2000} // Randomize between 3-5 seconds
          dots={true}
          dotPosition="bottom"
          style={{ height: '100%' }}
        >
          {previews.map((preview) => (
            <div key={preview.path}>
              <div
                style={{
                  width: '100%',
                  height: '200px',
                  cursor: 'pointer',
                  overflow: 'hidden',
                  position: 'relative',
                }}
                onClick={(e) =>
                  handlePreviewImageClick(e, preview, collection.name)
                }
                title={`Click to preview: ${preview.name}`}
              >
                <img
                  src={getPreviewImageUrl(preview.path)}
                  alt={preview.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                  }}
                />
                {/* Image type indicator */}
                <div
                  style={{
                    position: 'absolute',
                    top: '8px',
                    left: '8px',
                    backgroundColor: 'rgba(0,0,0,0.7)',
                    color: 'white',
                    fontSize: '13px',
                    padding: '2px 6px',
                    borderRadius: '4px',
                    textTransform: 'capitalize',
                  }}
                >
                  {preview.type}
                </div>
              </div>
            </div>
          ))}
        </Carousel>
        {/* Image count indicator */}
        <div
          style={{
            position: 'absolute',
            top: '8px',
            right: '8px',
            backgroundColor: 'rgba(0,0,0,0.7)',
            color: 'white',
            fontSize: '13px',
            padding: '2px 6px',
            borderRadius: '4px',
          }}
        >
          {previews.length} images
        </div>
      </div>
    )
  }

  // Component to render preview images on cards
  const PreviewImageThumbnail: React.FC<{
    collection: AssetIndex['folders'][0]
  }> = ({ collection }) => {
    const [previews, setPreviews] = useState<PreviewImage[]>([])
    const [loaded, setLoaded] = useState(false)

    useEffect(() => {
      const loadPreviews = async () => {
        const previewsForCollection = await loadPreviewImagesForCollection(
          collection.jsonFile
        )
        setPreviews(previewsForCollection)
        setLoaded(true)
      }
      loadPreviews()
    }, [collection.jsonFile])

    if (!loaded || previews.length === 0) {
      return null
    }

    const primaryPreview = previews[0]

    return (
      <div
        style={{
          position: 'absolute',
          top: '8px',
          right: '8px',
          width: '32px',
          height: '32px',
          cursor: 'pointer',
          borderRadius: '4px',
          overflow: 'hidden',
          boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
        }}
        onClick={(e) =>
          handlePreviewImageClick(e, primaryPreview, collection.name)
        }
        title={`Preview: ${primaryPreview.name}`}
      >
        <img
          src={getPreviewImageUrl(primaryPreview.path)}
          alt={primaryPreview.name}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
          }}
        />
        {previews.length > 1 && (
          <div
            style={{
              position: 'absolute',
              bottom: '2px',
              right: '2px',
              background: 'rgba(0,0,0,0.7)',
              color: 'white',
              fontSize: '10px',
              padding: '1px 3px',
              borderRadius: '2px',
            }}
          >
            +{previews.length - 1}
          </div>
        )}
      </div>
    )
  }

  return (
    <div>
      <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
        <Col xs={24} sm={12}>
          <Search
            placeholder="Search asset collections..."
            allowClear
            size="large"
            prefix={<SearchOutlined />}
            onSearch={handleSearch}
            onChange={(e) => handleSearch(e.target.value)}
          />
        </Col>
        <Col xs={24} sm={12}>
          <Select
            placeholder="Filter by category"
            size="large"
            style={{ width: '100%' }}
            allowClear
            onChange={handleCategoryChange}
          >
            {assetLoader.getCategories().map((category) => (
              <Option key={category} value={category}>
                {category}
              </Option>
            ))}
          </Select>
        </Col>
      </Row>

      <div style={{ marginBottom: '16px' }}>
        <Space>
          <Text style={{ color: '#ffffff', fontWeight: 500 }}>
            Showing {filteredCollections.length} of {assetIndex.totalFolders}{' '}
            collections
          </Text>
          <Text style={{ color: '#ffffff', fontWeight: 500 }}>•</Text>
          <Text style={{ color: '#ffffff', fontWeight: 500 }}>
            {assetIndex.totalFiles.toLocaleString()} total files
          </Text>
        </Space>
      </div>

      <List
        grid={{
          gutter: 16,
          xs: 1,
          sm: 2,
          md: 2,
          lg: 3,
          xl: 4,
          xxl: 5,
        }}
        dataSource={filteredCollections}
        renderItem={(collection) => (
          <List.Item>
            <Card
              hoverable
              size="small"
              onClick={() => onCollectionSelect(collection.name)}
              style={{ height: '280px', position: 'relative' }}
              bodyStyle={{ padding: 0, height: '100%' }}
            >
              <PreviewImageThumbnail collection={collection} />

              {/* Preview Image Background - Made taller for carousel */}
              <div style={{ height: '200px', position: 'relative' }}>
                <PreviewImageBody collection={collection} />
              </div>

              {/* Clean Metadata Section */}
              <div
                style={{
                  padding: '12px',
                  height: '80px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--bg-secondary)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '4px',
                  }}
                >
                  <FolderOutlined
                    style={{ marginRight: '8px', fontSize: '18px' }}
                  />
                  <Title
                    level={5}
                    style={{
                      margin: 0,
                      fontSize: '16px',
                      lineHeight: '1.2',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                      flex: 1,
                    }}
                    title={collection.name}
                  >
                    {collection.name}
                  </Title>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Tag color={getCategoryColor(collection.category)}>
                    {collection.category}
                  </Tag>
                  <Text type="secondary" style={{ fontSize: '14px' }}>
                    {collection.fileCount.toLocaleString()} files
                  </Text>
                </div>
              </div>
            </Card>
          </List.Item>
        )}
      />

      {selectedPreviewImage && (
        <UniversalMediaModal
          open={previewModalOpen}
          onClose={handlePreviewModalClose}
          mediaUrl={getPreviewImageUrl(selectedPreviewImage.path)}
          mediaName={selectedPreviewImage.name}
          mediaPath={selectedPreviewImage.path}
          currentIndex={currentPreviewIndex}
          totalCount={allPreviewImages.length}
          onPrevious={() => handlePreviewNavigation('prev')}
          onNext={() => handlePreviewNavigation('next')}
          collectionName={selectedCollectionName || undefined}
          onViewAssets={
            selectedCollectionName
              ? () => onCollectionSelect(selectedCollectionName)
              : undefined
          }
        />
      )}
    </div>
  )
}
