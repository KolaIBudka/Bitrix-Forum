import { useNavigate } from 'react-router-dom'
import { useMobile } from '../../contexts/MobileContext'

const Sidebar = () => {
  const navigate = useNavigate()
  const { isMobile, sidebarOpen, closeSidebar } = useMobile()

  const menuItems = [
    { name: 'Главная', icon: '🏠', path: '/' },
    { name: 'Мои обсуждения', icon: '💬', path: '/my-topics' },
    { name: 'Избранное', icon: '⭐', path: '/favorites' },
    { name: 'Непрочитанные', icon: '📖', path: '/unread' },
    { name: 'Последние', icon: '🕒', path: '/recent' },
    { name: 'Поиск', icon: '🔍', path: '/search' }
  ]

  const forums = [
    { id: 1, name: '📊 Общий форум', count: '156', slug: 'obshchij-forum' },
    { id: 2, name: '💼 Работа и карьера', count: '89', slug: 'rabota-i-karera' },
    { id: 3, name: '🎨 Творчество', count: '67', slug: 'tvorchestvo' },
    { id: 4, name: '💻 Технологии', count: '124', slug: 'tekhnologii' },
    { id: 5, name: '🎮 Игры', count: '45', slug: 'igry' }
  ]

  const handleMenuClick = (path) => {
    navigate(path)
    if (isMobile) {
      closeSidebar()
    }
  }

  const handleForumClick = (forum) => {
    navigate(`/forum/${forum.id}/${forum.slug}`)
    if (isMobile) {
      closeSidebar()
    }
  }

  // Стили для мобильного сайдбара
  const mobileStyles = {
    position: 'fixed',
    top: '64px',
    left: sidebarOpen ? '0' : '-100%',
    width: '100%',
    height: 'calc(100vh - 64px)',
    background: 'white',
    zIndex: 1000,
    transition: 'left 0.3s ease',
    boxShadow: sidebarOpen ? '2px 0 10px rgba(0,0,0,0.1)' : 'none'
  }

  // Стили для десктопного сайдбара
  const desktopStyles = {
    width: '280px',
    background: '#f8fafc',
    borderRight: '1px solid #e2e8f0',
    height: 'calc(100vh - 64px)'
  }

  return (
    <>
      {/* Overlay для мобильных */}
      {isMobile && sidebarOpen && (
        <div 
          style={{
            position: 'fixed',
            top: '64px',
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 999,
          }}
          onClick={closeSidebar}
        />
      )}
      
      <aside style={isMobile ? mobileStyles : desktopStyles}>
        <div style={{ 
          padding: isMobile ? '1rem' : '1.5rem',
          height: '100%',
          overflowY: 'auto'
        }}>
          {/* Основное меню */}
          <h3 style={{ 
            fontSize: isMobile ? '1.25rem' : '1.125rem', 
            fontWeight: '600', 
            color: '#1e293b',
            marginBottom: '1rem'
          }}>
            Меню
          </h3>
          <nav>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {menuItems.map((item) => (
                <li key={item.name} style={{ marginBottom: '0.25rem' }}>
                  <button
                    onClick={() => handleMenuClick(item.path)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      width: '100%',
                      padding: isMobile ? '1rem' : '0.75rem 1rem',
                      borderRadius: '0.5rem',
                      textDecoration: 'none',
                      fontSize: isMobile ? '1rem' : '0.875rem',
                      fontWeight: '500',
                      transition: 'all 0.2s',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      color: '#475569',
                      textAlign: 'left'
                    }}
                    onMouseOver={(e) => !isMobile && (e.target.style.background = '#f1f5f9')}
                    onMouseOut={(e) => !isMobile && (e.target.style.background = 'transparent')}
                  >
                    <span style={{ marginRight: '0.75rem', fontSize: isMobile ? '1.25rem' : '1rem' }}>
                      {item.icon}
                    </span>
                    {item.name}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div style={{ 
            height: '1px', 
            background: '#e2e8f0', 
            margin: '1.5rem 0' 
          }}></div>

          {/* Список форумов */}
          <div>
            <h4 style={{ 
              fontSize: '0.75rem',
              fontWeight: '600',
              color: '#64748b',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem'
            }}>
              Форумы
            </h4>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
              {forums.map((forum) => (
                <li key={forum.id} style={{ marginBottom: '0.375rem' }}>
                  <button
                    onClick={() => handleForumClick(forum)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      width: '100%',
                      padding: isMobile ? '0.75rem' : '0.5rem 0.75rem',
                      borderRadius: '0.375rem',
                      textDecoration: 'none',
                      fontSize: isMobile ? '0.95rem' : '0.875rem',
                      color: '#475569',
                      transition: 'background 0.2s',
                      background: 'transparent',
                      border: 'none',
                      cursor: 'pointer',
                      textAlign: 'left'
                    }}
                    onMouseOver={(e) => !isMobile && (e.target.style.background = '#f1f5f9')}
                    onMouseOut={(e) => !isMobile && (e.target.style.background = 'transparent')}
                  >
                    <span>{forum.name}</span>
                    <span style={{
                      background: '#e2e8f0',
                      color: '#475569',
                      fontSize: '0.75rem',
                      padding: '0.125rem 0.5rem',
                      borderRadius: '1rem',
                      fontWeight: '500'
                    }}>
                      {forum.count}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </aside>
    </>
  )
}

export default Sidebar