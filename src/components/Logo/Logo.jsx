import React from 'react'
import logo from '../../assets/images/logo.jpg'

const Logo = () => {
  return (
    <div className="flex items-center gap-1 cursor-pointer">
      <img src={logo} alt="Logo" className="w-8 h-8 object-cover rounded" />
      <h3 className="text-xl font-bold text-primary">DeshDrop</h3>
    </div>
  )
}

export default Logo