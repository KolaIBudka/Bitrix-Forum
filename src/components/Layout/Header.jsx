import { useAuth } from '../../contexts/AuthContext'
import { useMobile } from '../../contexts/MobileContext'

const Header = () => {
  const { user, signOut } = useAuth()
  const { isMobile, sidebarOpen, toggleSidebar } = useMobile()

  const handleSignOut = async () => {
    await signOut()
  }

  return (
    <header className="header">
      <div className="header-container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {/* Кнопка меню для мобильных */}
          {isMobile && (
            <button
              onClick={toggleSidebar}
              style={{
                background: 'none',
                border: 'none',
                fontSize: '1.5rem',
                cursor: 'pointer',
                padding: '0.5rem',
                borderRadius: '0.375rem',
                color: '#374151'
              }}
              aria-label="Открыть меню"
            >
              {sidebarOpen ? '✕' : '☰'}
            </button>
          )}
          
          <h1 className="logo">BitrixForum</h1>
          
          {/* Навигация скрывается на мобильных */}
          {!isMobile && (
            <nav style={{ marginLeft: '2.5rem', display: 'flex', gap: '2rem' }}>
              <a href="#" style={{ color: '#1f2937', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '500' }}>
                Форумы
              </a>
              <a href="#" style={{ color: '#6b7280', textDecoration: 'none', fontSize: '0.875rem', fontWeight: '500' }}>
                Обсуждения
              </a>
            </nav>
          )}
        </div>
        
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <span style={{ fontSize: '0.875rem', color: '#374151' }}>
            {isMobile ? user?.email?.split('@')[0] : user?.email}
          </span>
          <button 
            className="btn btn-secondary" 
            onClick={handleSignOut}
            title="Выйти (вернется авто-пользователь)"
          >
            {isMobile ? 'Выйти' : 'Выйти'}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header