import React, { useState, useEffect } from 'react'
import { Layout, Typography, Space, Button } from 'antd'
import { Router, Route, Switch } from 'wouter'
import { useHashLocation } from 'wouter/use-hash-location'
import { AssetCollectionList } from './library/asset-collection-list'
import { AssetViewer } from './library/asset-viewer'
import { ThemeToggle } from './library/theme-toggle'
import { CollectionLookup } from './library/collection-lookup'
import { AssetLoader } from './library/asset-loader'
import { navigateToCollection } from './library/navigation-utils'
import type { AssetIndex } from './library/asset-loader'
import './App.css'

const { Header, Content, Footer } = Layout
const { Title, Text } = Typography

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
  return (
    <Router hook={useHashLocation}>
      <Layout className="app-layout">
        <Header className="app-header">
          <div className="app-header-content">
            <Space align="center" size="large">
              <Title level={2} className="app-title">
                kenney.nl Asset Viewer
              </Title>
            </Space>
            <Space align="center" size="middle">
              <Button
                type="primary"
                href="https://kenney.nl"
                target="_blank"
                rel="noopener noreferrer"
                size="small"
              >
                Visit Kenney.nl
              </Button>
              <ThemeToggle />
            </Space>
          </div>
        </Header>

        <Content className="app-content">
          <div className="content-container">
            <Switch>
              <Route
                path="/"
                component={() => (
                  <AssetCollectionList
                    onCollectionSelect={navigateToCollection}
                  />
                )}
              />
              <Route path="/collection/:slug" component={CollectionRoute} />
              <Route>
                <div>Page not found</div>
              </Route>
            </Switch>
          </div>
        </Content>

        <Footer className="app-footer">
          <Space
            direction="vertical"
            size="small"
            style={{ textAlign: 'center', width: '100%' }}
          >
            <Text type="secondary">
              Kenney Asset Viewer © 2025 • Browse thousands of free game assets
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
