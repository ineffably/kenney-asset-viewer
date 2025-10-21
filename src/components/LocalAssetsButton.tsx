/**
 * Local Assets Connection Button
 * Provides UI for connecting to local Kenney assets folder
 */

import { useState } from 'react'
import { Button, Tooltip, Modal, Typography, Space, Alert, Tag } from 'antd'
import {
  FolderOpenOutlined,
  LinkOutlined,
  DisconnectOutlined,
  SafetyOutlined,
  CheckCircleOutlined,
  ExclamationCircleOutlined,
} from '@ant-design/icons'
import { useLocalAssets } from '../library/local-assets-context'

const { Text, Paragraph, Title } = Typography

export function LocalAssetsButton() {
  const {
    isSupported,
    isConnected,
    isConnecting,
    directoryName,
    error,
    connect,
    disconnect,
  } = useLocalAssets()

  const [showInfoModal, setShowInfoModal] = useState(false)

  // Don't show button if File System Access API is not supported
  if (!isSupported) {
    return null
  }

  const handleConnect = async () => {
    try {
      await connect()
    } catch (err) {
      // Error is already handled in context
      console.error('Connection failed:', err)
    }
  }

  const handleDisconnect = () => {
    Modal.confirm({
      title: 'Disconnect Local Assets?',
      content: 'You will need to reconnect to browse local files again.',
      okText: 'Disconnect',
      cancelText: 'Cancel',
      onOk: disconnect,
    })
  }

  const showInfoButton = (
    <Button
      type="link"
      size="small"
      icon={<ExclamationCircleOutlined />}
      onClick={() => setShowInfoModal(true)}
    >
      How it works
    </Button>
  )

  return (
    <>
      <Space>
        {isConnected ? (
          <>
            <Tag icon={<CheckCircleOutlined />} color="success">
              Local: {directoryName}
            </Tag>
            <Tooltip title="Disconnect from local assets">
              <Button
                icon={<DisconnectOutlined />}
                onClick={handleDisconnect}
                size="small"
              >
                Disconnect
              </Button>
            </Tooltip>
          </>
        ) : (
          <>
            <Tooltip title="Connect to your local Kenney assets folder for faster browsing">
              <Button
                type="primary"
                icon={<FolderOpenOutlined />}
                onClick={handleConnect}
                loading={isConnecting}
                size="small"
              >
                Connect Local Assets
              </Button>
            </Tooltip>
            {showInfoButton}
          </>
        )}
      </Space>

      {error && (
        <Alert
          message={error}
          type="error"
          closable
          style={{ marginTop: 8 }}
        />
      )}

      {/* Info Modal */}
      <Modal
        title={
          <Space>
            <SafetyOutlined style={{ color: '#52c41a' }} />
            <span>Local Asset Access - Safe & Private</span>
          </Space>
        }
        open={showInfoModal}
        onCancel={() => setShowInfoModal(false)}
        footer={[
          <Button key="close" type="primary" onClick={() => setShowInfoModal(false)}>
            Got it
          </Button>,
        ]}
        width={600}
      >
        <Space direction="vertical" size="large" style={{ width: '100%' }}>
          <div>
            <Title level={5}>
              <LinkOutlined /> What does this do?
            </Title>
            <Paragraph>
              Connect to your local{' '}
              <Text code>Kenney Game Assets All-in-1</Text> folder to browse
              images directly from your computer instead of loading them from the
              internet. This makes browsing much faster!
            </Paragraph>
          </div>

          <div>
            <Title level={5}>
              <SafetyOutlined /> Is it safe?
            </Title>
            <Paragraph>
              <strong>Yes, it's completely safe!</strong> This uses the browser's
              secure File System Access API with these protections:
            </Paragraph>
            <ul>
              <li>
                <strong>You choose the folder</strong> - An OS-level dialog lets
                you select which folder to access
              </li>
              <li>
                <strong>Read-only</strong> - The app can only read files, never
                modify or delete them
              </li>
              <li>
                <strong>Sandboxed</strong> - Access is limited to only the folder
                you select
              </li>
              <li>
                <strong>No uploads</strong> - Files never leave your computer
              </li>
              <li>
                <strong>Easy disconnect</strong> - Click "Disconnect" anytime to
                revoke access
              </li>
            </ul>
          </div>

          <div>
            <Title level={5}>
              <FolderOpenOutlined /> How to use:
            </Title>
            <ol>
              <li>Click "Connect Local Assets"</li>
              <li>
                Select your <Text code>Kenney Game Assets All-in-1 3.1.0</Text>{' '}
                folder
              </li>
              <li>Grant read permission when prompted</li>
              <li>
                Browse collections - images will load from your local files!
              </li>
            </ol>
          </div>

          <Alert
            message="Browser Compatibility"
            description="This feature requires Chrome, Edge, or another Chromium-based browser. Firefox and Safari don't support it yet."
            type="info"
            showIcon
          />
        </Space>
      </Modal>
    </>
  )
}
