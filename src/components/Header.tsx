import React from 'react'
import './Header.css'

const Header: React.FC = () => {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">🎮 Labyrinthe</h1>
        <p className="header-subtitle">Trouvez votre chemin à travers un dédale généré aléatoirement</p>
      </div>
    </header>
  )
}

export default Header
