import React from 'react'
import './Footer.css'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h3>📖 Comment jouer</h3>
          <ul>
            <li><strong>Flèches</strong> ou <strong>ZQSD</strong> - Se déplacer</li>
            <li><strong>ESC</strong> - Revenir au menu</li>
            <li><strong>Entrée</strong> - Continuer après completion</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>✨ Fonctionnalités</h3>
          <ul>
            <li>Labyrinthes générés aléatoirement</li>
            <li>Système de timer et records</li>
            <li>3 niveaux progressifs</li>
            <li>Scores sauvegardés localement</li>
          </ul>
        </div>
        <div className="footer-section">
          <h3>🎯 Objectif</h3>
          <p>Atteindre la sortie verte en naviguant à travers le labyrinthe le plus rapide possible!</p>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {currentYear} Maze Game. Créé avec React + TypeScript + Canvas API</p>
      </div>
    </footer>
  )
}

export default Footer
