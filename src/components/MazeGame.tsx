import React, { useEffect, useRef, useState, useCallback } from 'react'
import './MazeGame.css'

interface GameState {
  maze: number[][]
  playerX: number
  playerY: number
  exitX: number
  exitY: number
  time: number
  completed: boolean
  isNewRecord: boolean
}

interface MazeScreenState {
  screen: 'menu' | 'game' | 'gameover'
  currentLevel: number
  totalLevels: number
}

const MazeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [screenState, setScreenState] = useState<MazeScreenState>({
    screen: 'menu',
    currentLevel: 1,
    totalLevels: 3,
  })
  const [gameState, setGameState] = useState<GameState | null>(null)
  const [bestTimes, setBestTimes] = useState<Record<string, number>>({})
  const [startTime, setStartTime] = useState<number | null>(null)
  const animationFrameRef = useRef<number>(0)
  const keysPressed = useRef<Record<string, boolean>>({})
  const starsRef = useRef<Array<{ x: number; y: number; size: number; speed: number; brightness: number }>>([])
  const menuSelectedRef = useRef<number>(0)
  const animationTimeRef = useRef<number>(0)

  // Charger les scores depuis localStorage
  useEffect(() => {
    const saved = localStorage.getItem('mazeBestTimes')
    if (saved) {
      setBestTimes(JSON.parse(saved))
    }
    initStars()
  }, [])

  // Initialiser les étoiles du menu
  const initStars = () => {
    const canvas = canvasRef.current
    if (!canvas) return

    const stars = []
    for (let i = 0; i < 150; i++) {
      stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 0.3 + 0.1,
        brightness: Math.random() * 105 + 150,
      })
    }
    starsRef.current = stars
  }

  // Générer le labyrinthe avec l'algorithme de "Depth First Search"
  const generateMaze = (gridWidth: number, gridHeight: number): number[][] => {
    const maze = Array(gridHeight)
      .fill(null)
      .map(() => Array(gridWidth).fill(1))

    const carvePath = (x: number, y: number) => {
      maze[y][x] = 0
      const directions = [[0, -2], [2, 0], [0, 2], [-2, 0]]

      // Mélanger les directions
      for (let i = directions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[directions[i], directions[j]] = [directions[j], directions[i]]
      }

      for (const [dx, dy] of directions) {
        const newX = x + dx
        const newY = y + dy

        if (
          newX > 0 &&
          newX < gridWidth &&
          newY > 0 &&
          newY < gridHeight &&
          maze[newY][newX] === 1
        ) {
          maze[y + dy / 2][x + dx / 2] = 0
          carvePath(newX, newY)
        }
      }
    }

    carvePath(1, 1)
    maze[1][1] = 0
    maze[gridHeight - 2][gridWidth - 2] = 0

    return maze
  }

  // Démarrer un nouveau jeu
  const startNewGame = (levelNumber: number) => {
    const gridWidth = 15
    const gridHeight = 10
    const maze = generateMaze(gridWidth, gridHeight)
    const newGameState: GameState = {
      maze,
      playerX: 1,
      playerY: 1,
      exitX: gridWidth - 2,
      exitY: gridHeight - 2,
      time: 0,
      completed: false,
      isNewRecord: false,
    }
    setGameState(newGameState)
    setStartTime(Date.now())
    setScreenState({
      screen: 'game',
      currentLevel: levelNumber,
      totalLevels: screenState.totalLevels,
    })
  }

  // Gestion des touches clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase()
      keysPressed.current[key] = true

      if (e.key === 'Escape' && screenState.screen === 'game') {
        setScreenState({ ...screenState, screen: 'menu' })
        setGameState(null)
      }

      if (screenState.screen === 'menu') {
        if (e.key === 'ArrowUp') {
          menuSelectedRef.current = (menuSelectedRef.current - 1 + 2) % 2
        }
        if (e.key === 'ArrowDown') {
          menuSelectedRef.current = (menuSelectedRef.current + 1) % 2
        }
        if (e.key === 'Enter') {
          if (menuSelectedRef.current === 0) {
            startNewGame(1)
          }
        }
      }

      if (gameState?.completed && e.key === 'Enter') {
        if (screenState.currentLevel < screenState.totalLevels) {
          startNewGame(screenState.currentLevel + 1)
        } else {
          setScreenState({ ...screenState, screen: 'menu' })
          setGameState(null)
          menuSelectedRef.current = 0
        }
      }
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
    }
  }, [screenState, gameState?.completed])

  // Boucle de jeu principale
  useEffect(() => {
    if (screenState.screen !== 'game' || !gameState || !startTime) return

    const updateGame = () => {
      setGameState((prevState) => {
        if (!prevState) return null

        const newState = { ...prevState }
        const { maze, exitX, exitY, playerX, playerY } = newState

        // Déplacer le joueur
        const speed = 0.15
        if (
          keysPressed.current['arrowup'] ||
          keysPressed.current['w']
        ) {
          const newY = playerY - speed
          if (newY >= 0 && maze[Math.floor(newY)][Math.floor(playerX)] === 0) {
            newState.playerY = Math.max(0, newY)
          }
        }
        if (
          keysPressed.current['arrowdown'] ||
          keysPressed.current['s']
        ) {
          const newY = playerY + speed
          if (newY < maze.length - 1 && maze[Math.ceil(newY)][Math.floor(playerX)] === 0) {
            newState.playerY = Math.min(maze.length - 1, newY)
          }
        }
        if (
          keysPressed.current['arrowleft'] ||
          keysPressed.current['a']
        ) {
          const newX = playerX - speed
          if (newX >= 0 && maze[Math.floor(playerY)][Math.floor(newX)] === 0) {
            newState.playerX = Math.max(0, newX)
          }
        }
        if (
          keysPressed.current['arrowright'] ||
          keysPressed.current['d']
        ) {
          const newX = playerX + speed
          if (newX < maze[0].length - 1 && maze[Math.floor(playerY)][Math.ceil(newX)] === 0) {
            newState.playerX = Math.min(maze[0].length - 1, newX)
          }
        }

        // Mettre à jour le temps
        newState.time = Date.now() - startTime

        // Vérifier si le joueur atteint la sortie
        if (
          Math.abs(newState.playerX - exitX) < 0.5 &&
          Math.abs(newState.playerY - exitY) < 0.5
        ) {
          newState.completed = true
          const levelId = `level_${screenState.currentLevel}`

          if (!(levelId in bestTimes) || newState.time < bestTimes[levelId]) {
            newState.isNewRecord = true
            const updatedTimes = { ...bestTimes, [levelId]: newState.time }
            setBestTimes(updatedTimes)
            localStorage.setItem('mazeBestTimes', JSON.stringify(updatedTimes))
          }
        }

        return newState
      })

      animationFrameRef.current = requestAnimationFrame(updateGame)
    }

    animationFrameRef.current = requestAnimationFrame(updateGame)

    return () => {
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [screenState.screen, gameState?.maze, startTime, screenState.currentLevel, bestTimes])

  // Fonction pour formater le temps
  const formatTime = (ms: number): string => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const secs = seconds % 60
    const millisecs = Math.floor((ms % 1000) / 10)
    return `${minutes}:${secs.toString().padStart(2, '0')}:${millisecs.toString().padStart(2, '0')}`
  }

  // Dessiner le jeu
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const width = canvas.width
    const height = canvas.height

    animationTimeRef.current += 0.016

    if (screenState.screen === 'menu') {
      drawMenu(ctx, width, height)
    } else if (screenState.screen === 'game' && gameState) {
      drawGameScreen(ctx, width, height, gameState)
    }
  })

  const drawMenu = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Fond
    ctx.fillStyle = '#000019'
    ctx.fillRect(0, 0, width, height)

    // Dessiner les étoiles
    starsRef.current.forEach((star) => {
      const brightness = Math.max(
        100,
        Math.min(
          255,
          star.brightness +
            30 * Math.sin(animationTimeRef.current * 0.5 + star.x * 0.01)
        )
      )
      ctx.fillStyle = `rgb(${brightness},${brightness},${brightness})`
      ctx.beginPath()
      ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
      ctx.fill()

      star.y = (star.y + star.speed) % height
    })

    // Titre
    ctx.fillStyle = '#FFFF00'
    ctx.font = 'bold 60px Arial'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillText('🎮 LABYRINTHE', width / 2, 100)

    // Sous-titre
    ctx.fillStyle = '#00D4FF'
    ctx.font = '20px Arial'
    ctx.fillText('Trouvez la sortie verte', width / 2, 150)

    // Options du menu
    const options = ['Jouer Partie Rapide (3 niveaux)', 'Custom (5 niveaux)']
    ctx.font = '30px Arial'

    options.forEach((option, index) => {
      const isSelected = index === menuSelectedRef.current
      ctx.fillStyle = isSelected ? '#FFFFFF' : '#888888'
      const fontSize = isSelected ? 40 : 30
      ctx.font = `${fontSize}px Arial`
      const y = 250 + index * 80

      if (isSelected) {
        // Surligner l'option sélectionnée
        ctx.fillStyle = 'rgba(0, 212, 255, 0.2)'
        ctx.fillRect(width / 2 - 300, y - 30, 600, 60)
      }

      ctx.fillStyle = isSelected ? '#00D4FF' : '#AAAAAA'
      ctx.textAlign = 'center'
      ctx.fillText(option, width / 2, y)
    })

    // Instructions
    ctx.fillStyle = '#888888'
    ctx.font = '16px Arial'
    ctx.fillText('Flèches ↑↓ pour naviguer | ENTREE pour jouer', width / 2, height - 100)

    // Meilleurs temps
    if (Object.keys(bestTimes).length > 0) {
      ctx.fillStyle = '#FFFF00'
      ctx.font = 'bold 22px Arial'
      ctx.textAlign = 'right'
      ctx.fillText('🏆 MEILLEURS TEMPS', width - 50, 250)

      ctx.font = '18px Arial'
      ctx.fillStyle = '#FFFFFF'
      Object.entries(bestTimes)
        .slice(0, 3)
        .forEach(([level, time], index) => {
          ctx.fillText(`${level}: ${formatTime(time)}`, width - 50, 280 + index * 30)
        })
    }
  }

  const drawGameScreen = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number,
    state: GameState
  ) => {
    const { maze, playerX, playerY, exitX, exitY, time, completed, isNewRecord } = state
    const gridWidth = maze[0].length
    const gridHeight = maze.length
    const cellSize = Math.min(width / (gridWidth + 4), height / (gridHeight + 4))

    const offsetX = (width - gridWidth * cellSize) / 2
    const offsetY = (height - gridHeight * cellSize) / 2

    // Fond
    ctx.fillStyle = '#000000'
    ctx.fillRect(0, 0, width, height)

    // Dessiner le labyrinthe
    for (let y = 0; y < gridHeight; y++) {
      for (let x = 0; x < gridWidth; x++) {
        const rx = offsetX + x * cellSize
        const ry = offsetY + y * cellSize

        if (maze[y][x] === 1) {
          ctx.fillStyle = '#323264'
          ctx.fillRect(rx, ry, cellSize, cellSize)
        } else {
          ctx.fillStyle = '#141420'
          ctx.fillRect(rx, ry, cellSize, cellSize)
        }

        ctx.strokeStyle = '#282846'
        ctx.lineWidth = 1
        ctx.strokeRect(rx, ry, cellSize, cellSize)
      }
    }

    // Dessiner la sortie
    ctx.fillStyle = '#00FF00'
    ctx.fillRect(
      offsetX + exitX * cellSize,
      offsetY + exitY * cellSize,
      cellSize,
      cellSize
    )

    // Dessiner le joueur
    ctx.fillStyle = '#FF0000'
    ctx.fillRect(
      offsetX + playerX * cellSize + cellSize / 4,
      offsetY + playerY * cellSize + cellSize / 4,
      cellSize / 2,
      cellSize / 2
    )

    // Affichage du temps
    ctx.fillStyle = '#FFFFFF'
    ctx.font = 'bold 25px Arial'
    ctx.textAlign = 'left'
    ctx.fillText(`⏱️ Temps: ${formatTime(time)}`, 20, 30)

    // Meilleur temps
    const levelId = `level_${screenState.currentLevel}`
    if (levelId in bestTimes) {
      ctx.fillStyle = '#FFFF00'
      ctx.fillText(`🏆 Record: ${formatTime(bestTimes[levelId])}`, 20, 60)
    }

    // Niveau actuel
    ctx.fillStyle = '#00D4FF'
    ctx.textAlign = 'right'
    ctx.fillText(`Niveau ${screenState.currentLevel}/${screenState.totalLevels}`, width - 20, 30)

    // Instructions
    ctx.fillStyle = '#AAAAAA'
    ctx.font = '16px Arial'
    ctx.fillText('ESC = Menu | Flèches/ZQSD = Déplacer', width - 20, 60)

    // Message de complétion
    if (completed) {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.7)'
      ctx.fillRect(0, 0, width, height)

      ctx.fillStyle = '#00FF00'
      ctx.font = 'bold 40px Arial'
      ctx.textAlign = 'center'
      ctx.fillText(`✓ NIVEAU ${screenState.currentLevel} TERMINÉ!`, width / 2, height / 2 - 60)

      ctx.fillStyle = '#FFFFFF'
      ctx.font = '28px Arial'
      ctx.fillText(`Temps: ${formatTime(time)}`, width / 2, height / 2)

      if (isNewRecord) {
        ctx.fillStyle = '#00FF00'
        ctx.font = 'bold 32px Arial'
        ctx.fillText('🎉 NOUVEAU RECORD!', width / 2, height / 2 + 50)
      }

      ctx.fillStyle = '#AAAAAA'
      ctx.font = '20px Arial'
      if (screenState.currentLevel < screenState.totalLevels) {
        ctx.fillText('Appuyez sur ENTREE pour continuer →', width / 2, height / 2 + 110)
      } else {
        ctx.fillStyle = '#00FF00'
        ctx.font = 'bold 28px Arial'
        ctx.fillText('🏆 FÉLICITATIONS! TOUS LES NIVEAUX COMPLÉTÉS!', width / 2, height / 2 + 100)
        ctx.fillStyle = '#AAAAAA'
        ctx.font = '20px Arial'
        ctx.fillText('Appuyez sur ENTREE pour revenir au menu', width / 2, height / 2 + 150)
      }
    }
  }

  const handleCanvasClick = (e: React.MouseEvent) => {
    if (screenState.screen === 'menu') {
      const rect = canvasRef.current?.getBoundingClientRect()
      if (!rect) return

      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      const width = canvasRef.current?.width || 1200

      // Boutons à environ y=250 et y=330
      if (y > 220 && y < 320) {
        if (y < 270) {
          startNewGame(1)
        } else {
          // Option custom (à implémenter)
          startNewGame(1)
        }
      }
    }
  }

  return (
    <div className="maze-game-container">
      <canvas
        ref={canvasRef}
        width={1200}
        height={700}
        className="maze-canvas"
        onClick={handleCanvasClick}
      />
      <div className="maze-controls">
        <p>⌨️ <strong>Contrôles:</strong> Flèches/ZQSD pour se déplacer | ESC pour menu</p>
      </div>
    </div>
  )
}

export default MazeGame
