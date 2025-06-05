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
} from 'antd'
import { SearchOutlined, FolderOutlined } from '@ant-design/icons'
import { AssetLoader, AssetIndex } from './asset-loader'

const { Title, Text } = Typography
const { Search } = Input
const { Option } = Select

interface AssetCollectionListProps {
  onCollectionSelect: (jsonFile: string, collectionName: string) => void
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
    console.log('[COLLECTION-LIST] 🎬 Starting to load asset index')
    const startTime = Date.now()

    try {
      setLoading(true)
      const index = await assetLoader.loadAssetIndex()
      const loadTime = Date.now() - startTime
      console.log(`[COLLECTION-LIST] ✅ Index loaded in ${loadTime}ms: ${index.totalFolders} folders, ${index.totalFiles} files`)
      
      setAssetIndex(index)
      setFilteredCollections(index.folders)
      setError(null)
    } catch (err) {
      const loadTime = Date.now() - startTime
      console.error(`[COLLECTION-LIST] ❌ Failed to load index after ${loadTime}ms:`, err)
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
          <Text type="secondary">
            Showing {filteredCollections.length} of {assetIndex.totalFolders}{' '}
            collections
          </Text>
          <Text type="secondary">•</Text>
          <Text type="secondary">
            {assetIndex.totalFiles.toLocaleString()} total files
          </Text>
        </Space>
      </div>

      <List
        grid={{
          gutter: 16,
          xs: 1,
          sm: 2,
          md: 3,
          lg: 4,
          xl: 4,
          xxl: 6,
        }}
        dataSource={filteredCollections}
        renderItem={(collection) => (
          <List.Item>
            <Card
              hoverable
              size="small"
              onClick={() =>
                onCollectionSelect(collection.jsonFile, collection.name)
              }
              style={{ height: '120px' }}
            >
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    marginBottom: '8px',
                  }}
                >
                  <FolderOutlined
                    style={{ marginRight: '8px', fontSize: '16px' }}
                  />
                  <Title
                    level={5}
                    style={{
                      margin: 0,
                      fontSize: '14px',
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
                <div style={{ marginTop: 'auto' }}>
                  <Space
                    direction="vertical"
                    size="small"
                    style={{ width: '100%' }}
                  >
                    <Tag color={getCategoryColor(collection.category)}>
                      {collection.category}
                    </Tag>
                    <Text type="secondary" style={{ fontSize: '12px' }}>
                      {collection.fileCount.toLocaleString()} files
                    </Text>
                  </Space>
                </div>
              </div>
            </Card>
          </List.Item>
        )}
      />
    </div>
  )
}
