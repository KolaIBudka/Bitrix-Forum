const ForumList = ({ onForumClick }) => {
  const forums = [
    {
      id: 1,
      title: 'Общий форум',
      description: 'Обсуждение общих вопросов и новостей',
      icon: '📊',
      topics: 156,
      posts: 892,
      lastPost: {
        author: 'Иван Петров',
        time: '2 часа назад',
        topic: 'Новые правила форума'
      }
    },
    {
      id: 2,
      title: 'Работа и карьера',
      description: 'Обсуждение рабочих вопросов и карьерного роста',
      icon: '💼',
      topics: 89,
      posts: 456,
      lastPost: {
        author: 'Мария Сидорова',
        time: '5 часов назад',
        topic: 'Удаленная работа: плюсы и минусы'
      }
    },
    {
      id: 3,
      title: 'Творчество и хобби',
      description: 'Делимся творческими идеями и увлечениями',
      icon: '🎨',
      topics: 67,
      posts: 234,
      lastPost: {
        author: 'Алексей Иванов',
        time: 'вчера',
        topic: 'Фотография для начинающих'
      }
    },
    {
      id: 4,
      title: 'Технологии',
      description: 'Все о технологиях, программировании и IT',
      icon: '💻',
      topics: 124,
      posts: 678,
      lastPost: {
        author: 'Дмитрий Козлов',
        time: '30 минут назад',
        topic: 'React vs Vue: что выбрать в 2024?'
      }
    },
    {
      id: 5,
      title: 'Игры и развлечения',
      description: 'Обсуждение игр, кино, музыки и других развлечений',
      icon: '🎮',
      topics: 45,
      posts: 189,
      lastPost: {
        author: 'Сергей Новиков',
        time: '3 часа назад',
        topic: 'Лучшие игры 2024 года'
      }
    }
  ]

  const handleForumClick = (forum) => {
    if (onForumClick) {
      onForumClick(forum)
    }
  }

  return (
    <div style={{ padding: '2rem', flex: 1 }}>
      {/* Заголовок страницы */}
      <div style={{ marginBottom: '2rem' }}>
        <h1 style={{ 
          fontSize: '2rem', 
          fontWeight: 'bold', 
          color: '#1e293b',
          marginBottom: '0.5rem'
        }}>
          Форумы
        </h1>
        <p style={{ 
          fontSize: '1.125rem', 
          color: '#64748b' 
        }}>
          Выберите форум для обсуждения
        </p>
      </div>

      {/* Список форумов */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {forums.map((forum) => (
          <div 
            key={forum.id}
            onClick={() => handleForumClick(forum)}
            style={{
              background: 'white',
              borderRadius: '0.75rem',
              border: '1px solid #e2e8f0',
              padding: '1.5rem',
              transition: 'all 0.2s',
              cursor: 'pointer'
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              e.currentTarget.style.borderColor = '#cbd5e1'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.boxShadow = 'none'
              e.currentTarget.style.borderColor = '#e2e8f0'
              e.currentTarget.style.transform = 'translateY(0)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              {/* Левая часть - информация о форуме */}
              <div style={{ display: 'flex', gap: '1rem', flex: 1 }}>
                <div style={{
                  width: '48px',
                  height: '48px',
                  background: '#dbeafe',
                  borderRadius: '0.5rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1.5rem'
                }}>
                  {forum.icon}
                </div>
                <div style={{ flex: 1 }}>
                  <h3 style={{ 
                    fontSize: '1.25rem',
                    fontWeight: '600',
                    color: '#1e293b',
                    marginBottom: '0.5rem'
                  }}>
                    {forum.title}
                  </h3>
                  <p style={{ 
                    color: '#64748b',
                    marginBottom: '1rem',
                    lineHeight: '1.5'
                  }}>
                    {forum.description}
                  </p>
                  <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.875rem', color: '#64748b' }}>
                    <span>Тем: <strong style={{ color: '#1e293b' }}>{forum.topics}</strong></span>
                    <span>Сообщений: <strong style={{ color: '#1e293b' }}>{forum.posts}</strong></span>
                  </div>
                </div>
              </div>

              {/* Правая часть - последнее сообщение */}
              <div style={{ 
                textAlign: 'right',
                minWidth: '200px',
                fontSize: '0.875rem'
              }}>
                <div style={{ fontWeight: '600', color: '#1e293b', marginBottom: '0.25rem' }}>
                  {forum.lastPost.topic}
                </div>
                <div style={{ color: '#64748b', marginBottom: '0.25rem' }}>
                  от {forum.lastPost.author}
                </div>
                <div style={{ color: '#94a3b8', fontSize: '0.75rem' }}>
                  {forum.lastPost.time}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Статистика внизу */}
      <div style={{
        marginTop: '3rem',
        padding: '1.5rem',
        background: 'white',
        borderRadius: '0.75rem',
        border: '1px solid #e2e8f0'
      }}>
        <h3 style={{ 
          fontSize: '1.25rem',
          fontWeight: '600',
          color: '#1e293b',
          marginBottom: '1rem'
        }}>
          Статистика форума
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#2563eb' }}>481</div>
            <div style={{ color: '#64748b', fontSize: '0.875rem' }}>Всего тем</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#059669' }}>2,449</div>
            <div style={{ color: '#64748b', fontSize: '0.875rem' }}>Всего сообщений</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#dc2626' }}>2,845</div>
            <div style={{ color: '#64748b', fontSize: '0.875rem' }}>Зарегистрировано</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: '#7c3aed' }}>127</div>
            <div style={{ color: '#64748b', fontSize: '0.875rem' }}>Сейчас онлайн</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ForumList