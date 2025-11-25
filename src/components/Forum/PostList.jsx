import { useState } from 'react'

const PostList = ({ topic }) => {
  const [posts] = useState([
    {
      id: 1,
      author: 'Иван Петров',
      role: 'Администратор',
      avatar: '👨‍💼',
      joinDate: 'Янв 2023',
      posts: 156,
      content: 'Друзья, представляем новые правила нашего форума. Основные изменения:\n\n1. Запрещено оскорбление других участников\n2. Темы должны соответствовать разделам\n3. Спам будет удаляться без предупреждения\n\nСпасибо за понимание!',
      timestamp: '2 часа назад',
      likes: 24
    },
    {
      id: 2,
      author: 'Мария Сидорова',
      role: 'Модератор',
      avatar: '👩‍💻',
      joinDate: 'Мар 2023',
      posts: 89,
      content: 'Полностью поддерживаю новые правила! Особенно пункт про оскорбления. Давайте поддерживать дружескую атмосферу.',
      timestamp: '1 час назад',
      likes: 18
    },
    {
      id: 3,
      author: 'Алексей Иванов',
      role: 'Участник',
      avatar: '👨‍🎓',
      joinDate: 'Апр 2023',
      posts: 45,
      content: 'А что насчет создания тем в неправильных разделах? Будет ли предупреждение или сразу бан?',
      timestamp: '30 минут назад',
      likes: 8
    }
  ])

  return (
    <div style={{ padding: '2rem', flex: 1 }}>
      {/* Хлебные крошки и заголовок */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
          <span>Форумы</span>
          <span>›</span>
          <span style={{ color: '#2563eb' }}>Общий форум</span>
          <span>›</span>
          <span>{topic?.title || 'Новые правила форума'}</span>
        </div>
        <h1 style={{ 
          fontSize: '2rem', 
          fontWeight: 'bold', 
          color: '#1e293b',
          marginBottom: '0.5rem'
        }}>
          {topic?.title || 'Новые правила форума'}
        </h1>
      </div>

      {/* Список сообщений */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {posts.map((post) => (
          <div
            key={post.id}
            style={{
              background: 'white',
              borderRadius: '0.75rem',
              border: '1px solid #e2e8f0',
              overflow: 'hidden'
            }}
          >
            {/* Заголовок сообщения */}
            <div style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: '1rem 1.5rem',
              background: '#f8fafc',
              borderBottom: '1px solid #e2e8f0'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div style={{ fontSize: '1.5rem' }}>{post.avatar}</div>
                <div>
                  <div style={{ fontWeight: '600', color: '#1e293b' }}>{post.author}</div>
                  <div style={{ fontSize: '0.75rem', color: '#64748b' }}>{post.role}</div>
                </div>
              </div>
              <div style={{ fontSize: '0.875rem', color: '#64748b' }}>
                {post.timestamp}
              </div>
            </div>

            {/* Содержимое сообщения */}
            <div style={{ padding: '1.5rem' }}>
              <div style={{ 
                whiteSpace: 'pre-line',
                lineHeight: '1.6',
                color: '#374151',
                marginBottom: '1rem'
              }}>
                {post.content}
              </div>
              
              {/* Действия с сообщением */}
              <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                paddingTop: '1rem',
                borderTop: '1px solid #f1f5f9'
              }}>
                <button style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.5rem 1rem',
                  background: '#f8fafc',
                  color: '#475569',
                  border: 'none',
                  borderRadius: '0.375rem',
                  cursor: 'pointer',
                  fontSize: '0.875rem'
                }}>
                  👍 {post.likes}
                </button>
                
                <div style={{ display: 'flex', gap: '1rem' }}>
                  <button style={{
                    padding: '0.5rem 1rem',
                    background: 'transparent',
                    color: '#2563eb',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.875rem'
                  }}>
                    Ответить
                  </button>
                  <button style={{
                    padding: '0.5rem 1rem',
                    background: 'transparent',
                    color: '#64748b',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '0.875rem'
                  }}>
                    Цитировать
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Форма ответа */}
      <div style={{
        background: 'white',
        borderRadius: '0.75rem',
        border: '1px solid #e2e8f0',
        padding: '1.5rem',
        marginTop: '2rem'
      }}>
        <h3 style={{ 
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#1e293b',
          marginBottom: '1rem'
        }}>
          Ответить в тему
        </h3>
        
        <textarea
          placeholder="Напишите ваш ответ..."
          style={{
            width: '100%',
            minHeight: '150px',
            padding: '1rem',
            border: '1px solid #d1d5db',
            borderRadius: '0.5rem',
            fontSize: '1rem',
            resize: 'vertical',
            marginBottom: '1rem'
          }}
        />
        
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button style={{
            padding: '0.75rem 1.5rem',
            background: '#e2e8f0',
            color: '#475569',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            fontWeight: '500'
          }}>
            Предпросмотр
          </button>
          <button style={{
            padding: '0.75rem 1.5rem',
            background: '#2563eb',
            color: 'white',
            border: 'none',
            borderRadius: '0.5rem',
            cursor: 'pointer',
            fontWeight: '500'
          }}>
            Отправить
          </button>
        </div>
      </div>
    </div>
  )
}

export default PostList