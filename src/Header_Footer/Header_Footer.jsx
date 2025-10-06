import React from 'react'
import Footer from './Footer'
import Header from './Header'
import { Outlet } from 'react-router-dom'

const Header_Footer = () => {
  return (
    <div>
      <Header />
      {/* Add margin or padding to prevent overlap */}
      <main className="pt-20">  
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Header_Footer
