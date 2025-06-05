import React from 'react'
import { Button, Dropdown, Space } from 'antd'
import { SunOutlined, MoonOutlined, DesktopOutlined } from '@ant-design/icons'
import { useTheme } from './theme-context'

const themeOptions = [
  {
    key: 'light',
    label: (
      <Space>
        <SunOutlined />
        Light
      </Space>
    ),
  },
  {
    key: 'dark',
    label: (
      <Space>
        <MoonOutlined />
        Dark
      </Space>
    ),
  },
  {
    key: 'system',
    label: (
      <Space>
        <DesktopOutlined />
        System
      </Space>
    ),
  },
]

const getThemeIcon = (theme: string, resolvedTheme: string) => {
  if (theme === 'system') {
    return <DesktopOutlined />
  }
  return resolvedTheme === 'dark' ? <MoonOutlined /> : <SunOutlined />
}

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme()

  const handleMenuClick = ({ key }: { key: string }) => {
    setTheme(key as 'light' | 'dark' | 'system')
  }

  return (
    <Dropdown
      menu={{
        items: themeOptions,
        onClick: handleMenuClick,
        selectedKeys: [theme],
      }}
      trigger={['click']}
      placement="bottomRight"
    >
      <Button
        type="text"
        icon={getThemeIcon(theme, resolvedTheme)}
        size="large"
        aria-label="Toggle theme"
      />
    </Dropdown>
  )
}
