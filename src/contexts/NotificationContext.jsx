import React, { createContext, useContext, useState } from 'react'
import Notification from '../components/UI/Notification'

const NotificationContext = createContext()

export const useNotification = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within NotificationProvider')
  }
  return context
}

export const NotificationProvider = ({ children }) => {
  const [notification, setNotification] = useState(null)

  const showNotification = (message, type = 'info', duration = 5000) => {
    setNotification({ message, type, duration })
  }

  const hideNotification = () => {
    setNotification(null)
  }

  return (
    <NotificationContext.Provider value={{ showNotification }}>
      {children}
      <Notification
        message={notification?.message}
        type={notification?.type}
        duration={notification?.duration}
        onClose={hideNotification}
      />
    </NotificationContext.Provider>
  )
}