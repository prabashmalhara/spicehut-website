import React from 'react'
import logo from './assets/logo.jpg'
import './App.css'

function App() {
  return (
    <div className="app-container">
      <header className="header">
        <img src={logo} alt="Spice Hut Logo" className="logo" />
        <h1>Welcome to Spice Hut</h1>
        <p>The best nighttime street food in town!</p>
      </header>
    </div>
  )
}

export default App
