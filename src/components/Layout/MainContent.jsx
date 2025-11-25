import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useMobile } from '../../contexts/MobileContext'
import Sidebar from './Sidebar'
import ForumList from '../Forum/ForumList'
import TopicList from '../Forum/TopicList'
import PostList from '../Forum/PostList'
import HomeMeta from '../Seo/HomeMeta'
import ForumMeta from '../Seo/ForumMeta'
import TopicMeta from '../Seo/TopicMeta'

const MainContent = ({ initialView = 'forums' }) => {
  const { forumId, forumSlug, topicId, topicSlug } = useParams()
  const navigate = useNavigate()
  const { isMobile, sidebarOpen } = useMobile()
  const [currentView, setCurrentView] = useState(initialView)
  const [selectedForum, setSelectedForum] = useState(null)
  const [selectedTopic, setSelectedTopic] = useState(null)

  // Синхронизируем URL с состоянием
  useEffect(() => {
    if (forumId && forumSlug) {
      setCurrentView('topics')
      setSelectedForum({
        id: forumId,
        title: decodeURIComponent(forumSlug),
        description: 'Активные обсуждения и вопросы сообщества',
        slug: forumSlug
      })
    } else if (topicId && topicSlug) {
      setCurrentView('posts')
      setSelectedTopic({
        id: topicId,
        title: decodeURIComponent(topicSlug),
        slug: topicSlug
      })
    } else {
      setCurrentView('forums')
    }
  }, [forumId, forumSlug, topicId, topicSlug])

  const renderMetaTags = () => {
    switch (currentView) {
      case 'topics':
        return <ForumMeta forum={selectedForum} />
      case 'posts':
        return <TopicMeta topic={selectedTopic} forum={selectedForum} />
      default:
        return <HomeMeta />
    }
  }

  const handleForumClick = (forum) => {
    const slug = encodeURIComponent(forum.title.toLowerCase().replace(/ /g, '-'))
    navigate(`/forum/${forum.id}/${slug}`)
  }

  const handleTopicClick = (topic) => {
    const slug = encodeURIComponent(topic.title.toLowerCase().replace(/ /g, '-'))
    navigate(`/topic/${topic.id}/${slug}`)
  }

  const renderContent = () => {
    switch (currentView) {
      case 'topics':
        return <TopicList forum={selectedForum} onTopicClick={handleTopicClick} />
      case 'posts':
        return <PostList topic={selectedTopic} forum={selectedForum} />
      default:
        return <ForumList onForumClick={handleForumClick} />
    }
  }

  return (
    <div style={{ display: 'flex', height: 'calc(100vh - 64px)' }}>
      {/* SEO мета-теги */}
      {renderMetaTags()}
      
      {/* Сайдбар */}
      <Sidebar />
      
      {/* Основной контент */}
      <div style={{ 
        flex: 1, 
        background: '#f1f5f9',
        overflowY: 'auto',
        // Сдвигаем контент когда сайдбар открыт на мобильных
        transform: isMobile && sidebarOpen ? 'translateX(0)' : 'translateX(0)',
        transition: 'transform 0.3s ease'
      }}>
        {renderContent()}
      </div>
    </div>
  )
}

export default MainContent