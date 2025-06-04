import { Layout, Typography, Space } from 'antd'
import './App.css'

const { Header, Content, Footer } = Layout
const { Title, Text } = Typography

function App() {
  return (
    <Layout className="app-layout">
      <Header className="app-header">
        <Space align="center" size="large">
          <Title level={2} className="app-title">
            Kenney Asset Viewer
          </Title>
        </Space>
      </Header>

      <Content className="app-content">
        <div className="content-container">
          <Space direction="vertical" size="large" style={{ width: '100%' }}>
            <div className="welcome-section">
              <Title level={3}>Welcome to Kenney Asset Viewer</Title>
              <Text type="secondary">
                Browse and explore Kenney game assets with advanced search and
                preview capabilities.
              </Text>
            </div>

            <div className="status-section">
              <Text>Project Status: Phase 1 - Setting up foundation</Text>
            </div>
          </Space>
        </div>
      </Content>

      <Footer className="app-footer">
        <Text type="secondary">Kenney Asset Viewer © 2025</Text>
      </Footer>
    </Layout>
  )
}

export default App
