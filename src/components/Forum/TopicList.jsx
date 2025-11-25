import { useState } from 'react'

const TopicList = ({ forum, onTopicClick }) => {
  const [topics] = useState([
    {
      id: 1,
      title: 'Новые правила форума',
      author: 'Иван Петров',
      replies: 24,
      views: 156,
      lastActivity: '2 часа назад',
      isPinned: true,
      isClosed: false
    },
    {
      id: 2,
      title: 'Как правильно задавать вопросы?',
      author: 'Мария Сидорова',
      replies: 18,
      views: 89,
      lastActivity: '5 часов назад',
      isPinned: true,
      isClosed: false
    },
    {
      id: 3,
      title: 'Представляемся - расскажите о себе!',
      author: 'Администратор',
      replies: 156,
      views: 892,
      lastActivity: 'вчера',
      isPinned: false,
      isClosed: false
    },
    {
      id: 4,
      title: 'Проблемы с авторизацией',
      author: 'Сергей Новиков',
      replies: 8,
      views: 45,
      lastActivity: '3 часа назад',
      isPinned: false,
      isClosed: true
    },
    {
      id: 5,
      title: 'Идеи для улучшения форума',
      author: 'Алексей Иванов',
      replies: 32,
      views: 127,
      lastActivity: '30 минут назад',
      isPinned: false,
      isClosed: false
    }
  ])

  const handleTopicClick = (topic) => {
    if (onTopicClick) {
      onTopicClick(topic)
    }
  }

  return (
    <div style={{ padding: '2rem', flex: 1 }}>
      {/* Хлебные крошки и заголовок */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
          <span>Форумы</span>
          <span>›</span>
          <span style={{ color: '#2563eb' }}>{forum?.title || 'Общий форум'}</span>
        </div>
        <h1 style={{ 
          fontSize: '2rem', 
          fontWeight: 'bold', 
          color: '#1e293b',
          marginBottom: '0.5rem'
        }}>
          {forum?.title || 'Общий форум'}
        </h1>
        <p style={{ color: '#64748b' }}>
          {forum?.description || 'Обсуждение общих вопросов'}
        </p>
      </div>

      {/* Панель действий */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'white',
        padding: '1rem 1.5rem',
        borderRadius: '0.75rem',
        border: '1px solid #e2e8f0',
        marginBottom: '1rem'
      }}>
        <button style={{
          padding: '0.75rem 1.5rem',
          background: '#2563eb',
          color: 'white',
          border: 'none',
          borderRadius: '0.5rem',
          fontWeight: '500',
          cursor: 'pointer',
          fontSize: '0.875rem'
        }}>
          📝 Новая тема
        </button>
        
        <div style={{ display: 'flex', gap: '1rem', fontSize: '0.875rem', color: '#64748b' }}>
          <span>Тем: <strong>156</strong></span>
          <span>Сообщений: <strong>892</strong></span>
        </div>
      </div>

      {/* Список тем */}
      <div style={{
        background: 'white',
        borderRadius: '0.75rem',
        border: '1px solid #e2e8f0',
        overflow: 'hidden'
      }}>
        {/* Заголовки колонок */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 100px 100px 200px',
          gap: '1rem',
          padding: '1rem 1.5rem',
          background: '#f8fafc',
          borderBottom: '1px solid #e2e8f0',
          fontWeight: '600',
          color: '#374151',
          fontSize: '0.875rem'
        }}>
          <div>Тема</div>
          <div style={{ textAlign: 'center' }}>Ответы</div>
          <div style={{ textAlign: 'center' }}>Просмотры</div>
          <div style={{ textAlign: 'right' }}>Последнее сообщение</div>
        </div>

        {/* Список тем */}
        {topics.map((topic) => (
          <div
            key={topic.id}
            onClick={() => handleTopicClick(topic)}
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 100px 100px 200px',
              gap: '1rem',
              padding: '1rem 1.5rem',
              borderBottom: '1px solid #f1f5f9',
              alignItems: 'center',
              cursor: 'pointer',
              transition: 'background 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.background = '#f8fafc'}
            onMouseOut={(e) => e.currentTarget.style.background = 'transparent'}
          >
            {/* Информация о теме */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: topic.isPinned ? '#fef3c7' : '#dbeafe',
                borderRadius: '0.375rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.875rem',
                color: topic.isPinned ? '#92400e' : '#1e40af',
                flexShrink: 0
              }}>
                {topic.isPinned ? '📌' : '💬'}
              </div>
              <div>
                <div style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  marginBottom: '0.25rem'
                }}>
                  <h3 style={{ 
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: '#1e293b',
                    margin: 0
                  }}>
                    {topic.title}
                  </h3>
                  {topic.isClosed && (
                    <span style={{
                      background: '#fef2f2',
                      color: '#dc2626',
                      fontSize: '0.75rem',
                      padding: '0.125rem 0.5rem',
                      borderRadius: '1rem',
                      fontWeight: '500'
                    }}>
                      закрыта
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748b' }}>
                  Автор: {topic.author}
                </div>
              </div>
            </div>

            {/* Ответы */}
            <div style={{ textAlign: 'center', color: '#475569', fontWeight: '500' }}>
              {topic.replies}
            </div>

            {/* Просмотры */}
            <div style={{ textAlign: 'center', color: '#475569', fontWeight: '500' }}>
              {topic.views}
            </div>

            {/* Последняя активность */}
            <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#64748b' }}>
              {topic.lastActivity}
            </div>
          </div>
        ))}
      </div>

      {/* Пагинация */}
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '1.5rem',
        padding: '1rem',
        background: 'white',
        borderRadius: '0.75rem',
        border: '1px solid #e2e8f0'
      }}>
        <button style={{
          padding: '0.5rem 1rem',
          background: '#f1f5f9',
          color: '#475569',
          border: 'none',
          borderRadius: '0.375rem',
          cursor: 'pointer',
          fontSize: '0.875rem'
        }}>
          ← Назад
        </button>
        
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {[1, 2, 3, 4, 5].map(page => (
            <button
              key={page}
              style={{
                padding: '0.5rem 0.75rem',
                background: page === 1 ? '#2563eb' : 'transparent',
                color: page === 1 ? 'white' : '#475569',
                border: 'none',
                borderRadius: '0.375rem',
                cursor: 'pointer',
                fontSize: '0.875rem',
                fontWeight: page === 1 ? '600' : '400'
              }}
            >
              {page}
            </button>
          ))}
        </div>
        
        <button style={{
          padding: '0.5rem 1rem',
          background: '#f1f5f9',
          color: '#475569',
          border: 'none',
          borderRadius: '0.375rem',
          cursor: 'pointer',
          fontSize: '0.875rem'
        }}>
          Вперед →
        </button>
      </div>
    </div>
  )
}

export default TopicList