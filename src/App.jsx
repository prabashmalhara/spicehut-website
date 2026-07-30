import React from 'react'
import logo from './assets/logo.jpg'
import Menu from './Menu'
import './App.css'

function App() {
  const whatsappNumber = "94750801231";
  const whatsappMessage = encodeURIComponent("Hello Spice Hut! I would like to place an order:");

  return (
    <div className="app-container">
      <header className="header">
        <img src={logo} alt="Spice Hut Logo" className="logo" />
        <h1>Spice Hut</h1>
        <p>Food Arcade</p>
        
        <a 
          href={`https://wa.me/${whatsappNumber}?text=${whatsappMessage}`}
          target="_blank" 
          rel="noopener noreferrer"
          className="whatsapp-btn"
        >
          Order via WhatsApp
        </a>
      </header>
      
      <Menu />
    </div>
  )
}

export default App
