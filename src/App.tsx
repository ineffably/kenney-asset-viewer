import React, { useState, useEffect } from 'react'
import { Layout, Typography, Space } from 'antd'
import { Router, Route, Switch } from 'wouter'
import { useHashLocation } from 'wouter/use-hash-location'
import { AssetCollectionList } from './library/asset-collection-list'
import { AssetViewer } from './library/asset-viewer'
import { StickyHeader } from './library/sticky-header'
import { CollectionLookup } from './library/collection-lookup'
import { AssetLoader } from './library/asset-loader'
import { navigateToCollection } from './library/navigation-utils'
import type { AssetIndex } from './library/asset-loader'
import './App.css'

const { Content, Footer } = Layout
const { Text } = Typography

// Collection lookup for routing
let collectionLookup: CollectionLookup | null = null

// Component for handling collection routes
const CollectionRoute: React.FC<{ params: { slug: string } }> = ({
  params,
}) => {
  const [collection, setCollection] = useState<AssetIndex['folders'][0] | null>(
    null
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadCollection = async () => {
      try {
        setLoading(true)

        // Initialize collection lookup if not already done
        if (!collectionLookup) {
          const assetLoader = AssetLoader.getInstance()
          const assetIndex = await assetLoader.loadAssetIndex()
          collectionLookup = new CollectionLookup(assetIndex.folders)
        }

        // Find collection by slug
        const foundCollection = collectionLookup.findBySlug(params.slug)
        if (!foundCollection) {
          setError(`Collection not found: ${params.slug}`)
          return
        }

        setCollection(foundCollection)
        setError(null)
      } catch (err) {
        setError(
          err instanceof Error ? err.message : 'Failed to load collection'
        )
      } finally {
        setLoading(false)
      }
    }

    loadCollection()
  }, [params.slug])

  if (loading) {
    return <div>Loading collection...</div>
  }

  if (error) {
    return <div>Error: {error}</div>
  }

  if (!collection) {
    return <div>Collection not found</div>
  }

  return (
    <AssetViewer
      jsonFile={collection.jsonFile}
      onBack={() => {
        window.location.hash = '/'
      }}
    />
  )
}

function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string[]>([])
  const [categories, setCategories] = useState<string[]>([])

  useEffect(() => {
    // Load categories when app starts
    const loadCategories = async () => {
      try {
        const assetLoader = AssetLoader.getInstance()
        // First load the asset index to populate categories
        await assetLoader.loadAssetIndex()
        const cats = assetLoader.getCategories()
        setCategories(cats)
      } catch (error) {
        console.error('Failed to load categories:', error)
      }
    }
    loadCategories()
  }, [])

  const handleSearch = (value: string) => {
    setSearchQuery(value)
  }

  const handleCategoryChange = (value: string[]) => {
    setSelectedCategory(value)
  }

  return (
    <Router hook={useHashLocation}>
      <Layout className="app-layout">
        <Switch>
          <Route path="/">
            <StickyHeader
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              categories={categories}
              onSearch={handleSearch}
              onCategoryChange={handleCategoryChange}
              showSearchFilter={true}
            />
            <Content className="app-content">
              <div className="content-container">
                <AssetCollectionList
                  onCollectionSelect={navigateToCollection}
                  searchQuery={searchQuery}
                  selectedCategory={selectedCategory}
                />
              </div>
            </Content>
          </Route>
          <Route
            path="/collection/:slug"
            component={({ params }) => (
              <>
                <StickyHeader
                  searchQuery=""
                  selectedCategory={[]}
                  categories={[]}
                  onSearch={() => {}}
                  onCategoryChange={() => {}}
                  showSearchFilter={false}
                />
                <Content className="app-content">
                  <div className="content-container">
                    <CollectionRoute params={params} />
                  </div>
                </Content>
              </>
            )}
          />
          <Route>
            <StickyHeader
              searchQuery=""
              selectedCategory={[]}
              categories={[]}
              onSearch={() => {}}
              onCategoryChange={() => {}}
              showSearchFilter={false}
            />
            <Content className="app-content">
              <div className="content-container">
                <div>Page not found</div>
              </div>
            </Content>
          </Route>
        </Switch>

        <Footer className="app-footer">
          <Space
            direction="vertical"
            size="small"
            style={{ textAlign: 'center', width: '100%' }}
          >
            <Text type="secondary">
              Fan-made Asset Viewer © 2025 • Browse thousands of free game assets • Not affiliated with Kenney
            </Text>
            <Text type="secondary">
              All assets provided by{' '}
              <a
                href="https://kenney.nl"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 'bold' }}
              >
                Kenney.nl
              </a>{' '}
              • Support the creator and get exclusive content at{' '}
              <a
                href="https://kenney.nl"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontWeight: 'bold' }}
              >
                kenney.nl
              </a>
            </Text>
          </Space>
        </Footer>
      </Layout>
    </Router>
  )
}

export default App
