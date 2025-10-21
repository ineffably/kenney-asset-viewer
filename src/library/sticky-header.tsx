import React, { useState, useEffect } from 'react'
import {
  Layout,
  Typography,
  Space,
  Button,
  Input,
  Select,
  Row,
  Col,
} from 'antd'
import { SearchOutlined } from '@ant-design/icons'
import { ThemeToggle } from './theme-toggle'
import { LocalAssetsButton } from '../components/LocalAssetsButton'
import '../styles/components/sticky-header.css'

const { Header } = Layout
const { Title } = Typography
const Search = Input?.Search || Input
const Option = Select?.Option || Select

interface StickyHeaderProps {
  searchQuery: string
  selectedCategory: string[]
  categories: string[]
  onSearch: (value: string) => void
  onCategoryChange: (value: string[]) => void
  showSearchFilter?: boolean
}

export const StickyHeader: React.FC<StickyHeaderProps> = ({
  searchQuery,
  selectedCategory,
  categories,
  onSearch,
  onCategoryChange,
  showSearchFilter = true,
}) => {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      setIsScrolled(scrollTop > 10)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className={`sticky-header ${isScrolled ? 'sticky-header--scrolled' : ''}`}
    >
      {/* Main Header */}
      <Header className="app-header sticky-header__main">
        <div className="app-header-content">
          <Space align="center" size="large">
            <Title level={2} className="app-title sticky-header__title">
              <a
                href="https://kenney.nl"
                target="_blank"
                rel="noopener noreferrer"
                className="sticky-header__title-link"
              >
                kenney.nl
              </a>{' '}
              Asset Viewer
            </Title>
          </Space>
          <Space align="center" size="middle">
            <LocalAssetsButton />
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

      {/* Search and Filter Section */}
      {showSearchFilter && (
        <div className="sticky-header__search-section">
          <Row gutter={[16, 16]}>
            <Col xs={24} sm={12}>
              <Search
                placeholder="Search asset collections..."
                allowClear
                size="large"
                prefix={<SearchOutlined />}
                value={searchQuery}
                onSearch={onSearch}
                onChange={(e) => onSearch(e.target.value)}
              />
            </Col>
            <Col xs={24} sm={12}>
              <Select
                mode="multiple"
                placeholder="Filter by category"
                size="large"
                style={{ width: '100%' }}
                allowClear
                value={selectedCategory.length > 0 ? selectedCategory : undefined}
                onChange={onCategoryChange}
              >
                {categories.map((category) => (
                  <Option key={category} value={category}>
                    {category}
                  </Option>
                ))}
              </Select>
            </Col>
          </Row>
        </div>
      )}
    </div>
  )
}
