import useMetaTags from '../../hooks/useMetaTags'

const TopicMeta = ({ topic, forum }) => {
  const topicTitle = topic?.title || 'Обсуждение'
  const forumTitle = forum?.title || 'Форум'
  
  useMetaTags({
    title: `${topicTitle} | ${forumTitle} - BitrixForum`,
    description: `Обсуждение темы "${topicTitle}" в разделе "${forumTitle}". Присоединяйтесь к дискуссии, делитесь мнением и находите ответы на BitrixForum.`,
    keywords: `${topicTitle}, обсуждение, форум ${forumTitle}, вопросы и ответы`,
    ogTitle: topicTitle,
    ogDescription: `Обсуждение темы "${topicTitle}" в разделе "${forumTitle}"`,
    canonicalUrl: `/topic/${topic?.id}/${topic?.slug}`
  })

  return null
}

export default TopicMeta