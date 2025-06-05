import { useState } from 'react'
import { Layout, Typography, Space } from 'antd'
import { AssetCollectionList } from './library/asset-collection-list'
import { AssetViewer } from './library/asset-viewer'
import { ThemeToggle } from './library/theme-toggle'
import './App.css'

const { Header, Content, Footer } = Layout
const { Title, Text } = Typography

type ViewState = 'collections' | 'viewer'

function App() {
  const [viewState, setViewState] = useState<ViewState>('collections')
  const [selectedCollection, setSelectedCollection] = useState<{
    jsonFile: string
    collectionName: string
  } | null>(null)

  const handleCollectionSelect = (jsonFile: string, collectionName: string) => {
    setSelectedCollection({ jsonFile, collectionName })
    setViewState('viewer')
  }

  const handleBackToCollections = () => {
    setViewState('collections')
    setSelectedCollection(null)
  }

  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <div className="app-header-content">
          <Space align="center" size="large">
            <Title level={2} className="app-title">
              Kenney Asset Viewer
            </Title>
          </Space>
          <ThemeToggle />
        </div>
      </Header>

      <Content className="app-content">
        <div className="content-container">
          {viewState === 'collections' ? (
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div className="welcome-section">
                <Title level={3}>Browse Asset Collections</Title>
                <Text type="secondary">
                  Explore thousands of game assets from Kenney's comprehensive
                  collection. Click on any collection to view and search
                  individual assets.
                </Text>
              </div>
              <AssetCollectionList
                onCollectionSelect={handleCollectionSelect}
              />
            </Space>
          ) : (
            selectedCollection && (
              <AssetViewer
                jsonFile={selectedCollection.jsonFile}
                onBack={handleBackToCollections}
              />
            )
          )}
        </div>
      </Content>

      <Footer className="app-footer">
        <Text type="secondary">
          Kenney Asset Viewer © 2025 • Assets by{' '}
          <a href="https://kenney.nl" target="_blank" rel="noopener noreferrer">
            Kenney
          </a>
        </Text>
      </Footer>
    </Layout>
  )
}

export default App
