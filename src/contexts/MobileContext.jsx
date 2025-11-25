import React, { createContext, useContext, useState, useEffect } from 'react'

const MobileContext = createContext()

export const useMobile = () => {
  const context = useContext(MobileContext)
  if (!context) {
    throw new Error('useMobile must be used within MobileProvider')
  }
  return context
}

export const MobileProvider = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768)
    }

    checkMobile()
    window.addEventListener('resize', checkMobile)

    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen)
  }

  const closeSidebar = () => {
    setSidebarOpen(false)
  }

  return (
    <MobileContext.Provider value={{
      isMobile,
      sidebarOpen,
      toggleSidebar,
      closeSidebar
    }}>
      {children}
    </MobileContext.Provider>
  )
}