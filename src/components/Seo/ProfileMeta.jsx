import useMetaTags from '../../hooks/useMetaTags'

const ProfileMeta = ({ user }) => {
  const userName = user?.username || 'Пользователь'
  
  useMetaTags({
    title: `Профиль ${userName} | BitrixForum`,
    description: `Страница профиля пользователя ${userName} на BitrixForum. Темы, сообщения и активность в сообществе.`,
    keywords: `профиль ${userName}, пользователь форума, активность на форуме`,
    canonicalUrl: `/user/${user?.id}/${user?.username}`,
    noindex: true // Профили обычно не индексируем
  })

  return null
}

export default ProfileMeta