import { useEffect } from 'react'

const useMetaTags = ({ 
  title = 'BitrixForum - Современная площадка для обсуждений',
  description = 'Присоединяйтесь к BitrixForum - современной платформе для общения, обмена знаниями и интересными дискуссиями на различные темы',
  keywords = 'форум, обсуждения, сообщество, вопросы, ответы, общение',
  ogTitle = null,
  ogDescription = null,
  ogImage = null,
  canonicalUrl = null,
  noindex = false
}) => {
  useEffect(() => {
    // Обновляем title
    document.title = title
    
    // Обновляем или создаем meta-теги
    const updateMetaTag = (name, content, property = false) => {
      let tag = document.querySelector(property ? 
        `meta[property="${name}"]` : `meta[name="${name}"]`
      )
      
      if (!tag) {
        tag = document.createElement('meta')
        if (property) {
          tag.setAttribute('property', name)
        } else {
          tag.setAttribute('name', name)
        }
        document.head.appendChild(tag)
      }
      
      tag.setAttribute('content', content)
    }

    // Основные мета-теги
    updateMetaTag('description', description)
    updateMetaTag('keywords', keywords)
    updateMetaTag('robots', noindex ? 'noindex, nofollow' : 'index, follow')

    // Open Graph мета-теги
    updateMetaTag('og:title', ogTitle || title, true)
    updateMetaTag('og:description', ogDescription || description, true)
    updateMetaTag('og:url', canonicalUrl || window.location.href, true)
    if (ogImage) {
      updateMetaTag('og:image', ogImage, true)
    }

    // Twitter Card мета-теги
    updateMetaTag('twitter:title', ogTitle || title)
    updateMetaTag('twitter:description', ogDescription || description)

    // Canonical URL
    let canonicalLink = document.querySelector('link[rel="canonical"]')
    if (!canonicalLink) {
      canonicalLink = document.createElement('link')
      canonicalLink.setAttribute('rel', 'canonical')
      document.head.appendChild(canonicalLink)
    }
    canonicalLink.setAttribute('href', canonicalUrl || window.location.href)

  }, [title, description, keywords, ogTitle, ogDescription, ogImage, canonicalUrl, noindex])
}

export default useMetaTags