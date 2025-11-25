import useMetaTags from '../../hooks/useMetaTags'

const SearchMeta = ({ query }) => {
  const searchTitle = query ? `Результаты поиска: "${query}"` : 'Поиск по форуму'
  
  useMetaTags({
    title: `${searchTitle} | BitrixForum`,
    description: query ? 
      `Найденные темы и сообщения по запросу "${query}" на BitrixForum. Читайте обсуждения и находите ответы.` :
      'Поиск по обсуждениям и темам BitrixForum. Найдите интересующие вас вопросы и ответы.',
    keywords: `поиск по форуму, найти обсуждение, ${query}, вопросы и ответы`,
    canonicalUrl: '/search'
  })

  return null
}

export default SearchMeta