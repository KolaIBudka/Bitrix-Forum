import useMetaTags from '../../hooks/useMetaTags'

const HomeMeta = () => {
  useMetaTags({
    title: 'BitrixForum - Главная | Современный форум для обсуждений и общения',
    description: 'Присоединяйтесь к BitrixForum - ведущей платформе для обсуждений. Общайтесь, задавайте вопросы, делитесь знаниями в сообществе единомышленников. Регистрация бесплатна!',
    keywords: 'форум, обсуждения, вопросы и ответы, сообщество, общение онлайн, дискуссии, форум для общения',
    ogTitle: 'BitrixForum - Современный форум для обсуждений',
    ogDescription: 'Присоединяйтесь к BitrixForum - платформе для общения и обмена знаниями',
    canonicalUrl: '/'
  })

  return null
}

export default HomeMeta