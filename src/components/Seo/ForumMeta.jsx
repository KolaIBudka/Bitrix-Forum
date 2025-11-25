import useMetaTags from '../../hooks/useMetaTags'

const ForumMeta = ({ forum }) => {
  const forumTitle = forum?.title || 'Форум'
  const forumDescription = forum?.description || 'Обсуждение интересных тем'
  
  useMetaTags({
    title: `${forumTitle} | BitrixForum - Обсуждения и вопросы`,
    description: `${forumDescription}. Присоединяйтесь к обсуждению, задавайте вопросы и делитесь мнением на BitrixForum.`,
    keywords: `форум ${forumTitle}, обсуждения ${forumTitle}, вопросы по ${forumTitle}, сообщество`,
    ogTitle: `${forumTitle} - BitrixForum`,
    ogDescription: forumDescription,
    canonicalUrl: `/forum/${forum?.id}/${forum?.slug}`
  })

  return null
}

export default ForumMeta