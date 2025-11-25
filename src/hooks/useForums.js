import { useState, useEffect } from 'react'
import { supabase } from '../services/supabase'

export const useForums = () => {
  const [forums, setForums] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchForums()
  }, [])

  const fetchForums = async () => {
    try {
      setLoading(true)
      
      // Временные данные, пока нет реальной БД
      const mockForums = [
        {
          id: 1,
          title: 'Общий форум',
          description: 'Обсуждение общих вопросов и новостей',
          icon: '📊',
          topics_count: 156,
          posts_count: 892,
          last_post: {
            author: 'Иван Петров',
            time: '2 часа назад',
            topic: 'Новые правила форума'
          }
        },
        // ... остальные форумы
      ]
      
      setForums(mockForums)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const createForum = async (forumData) => {
    // Реализация создания форума
  }

  return {
    forums,
    loading,
    error,
    createForum,
    refreshForums: fetchForums
  }
}