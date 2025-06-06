import { useState } from 'react'
import { Layout, Typography, Space, Button } from 'antd'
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
          {viewState === 'collections' ? (
            <AssetCollectionList onCollectionSelect={handleCollectionSelect} />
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
  )
}

export default App
