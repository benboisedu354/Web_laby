import React from 'react'
import MazeGame from './components/MazeGame'
import Header from './components/Header'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <MazeGame />
      </main>
      <Footer />
    </div>
  )
}

export default App
