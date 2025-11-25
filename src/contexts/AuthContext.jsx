import React, { createContext, useContext, useEffect, useState } from 'react'

const AuthContext = createContext({})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // Автоматически устанавливаем пользователя при загрузке
  useEffect(() => {
    const autoUser = {
      email: 'auto@user.com',
      user_metadata: { 
        first_name: 'Авто', 
        last_name: 'Пользователь' 
      }
    }
    setUser(autoUser)
  }, [])

  const signIn = async (email, password) => {
    setLoading(true)
    // Имитируем задержку сети
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const userData = {
      email: email || 'auto@user.com',
      user_metadata: { 
        first_name: 'Тест', 
        last_name: 'Пользователь' 
      }
    }
    
    setUser(userData)
    setLoading(false)
    return { error: null }
  }

  const signUp = async (email, password, userData) => {
    setLoading(true)
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newUser = {
      email: email || 'auto@user.com',
      user_metadata: userData || { 
        first_name: 'Новый', 
        last_name: 'Пользователь' 
      }
    }
    
    setUser(newUser)
    setLoading(false)
    return { error: null }
  }

  const signOut = async () => {
    // При выходе автоматически возвращаемся к авто-пользователю
    const autoUser = {
      email: 'auto@user.com',
      user_metadata: { 
        first_name: 'Авто', 
        last_name: 'Пользователь' 
      }
    }
    setUser(autoUser)
    return { error: null }
  }

  const value = {
    user,
    signIn,
    signUp,
    signOut,
    loading
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}