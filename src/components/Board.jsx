import React, { useEffect, useState, useCallback } from 'react'
import Tile from './Tile'
import { soundEffects } from '../utils/sounds'

// Enhanced emoji set with more variety
const EMOJIS = ['🍎','🍌','🍇','🍓','🍑','🍍','🥝','🍉','🎮','🎯','🎨','🎭','🎪','🎸','🎺','🎻','⚽','🏀','🏈','🎾','🏐','🏓','🎳','🎲']

function shuffle(array) {
  const a = array.slice()
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function createConfetti() {
  const colors = ['#f093fb', '#f5576c', '#4ade80', '#fbbf24', '#667eea']
  const confettiCount = 50
  
  for (let i = 0; i < confettiCount; i++) {
    const confetti = document.createElement('div')
    confetti.className = 'confetti'
    confetti.style.left = Math.random() * 100 + 'vw'
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)]
    confetti.style.animationDelay = Math.random() * 3 + 's'
    confetti.style.animationDuration = (Math.random() * 3 + 2) + 's'
    document.body.appendChild(confetti)
    
    setTimeout(() => {
      confetti.remove()
    }, 5000)
  }
}

export default function Board({ difficulty = 'medium' }) {
  const [tiles, setTiles] = useState([])
  const [first, setFirst] = useState(null)
  const [second, setSecond] = useState(null)
  const [disabled, setDisabled] = useState(false)
  const [matches, setMatches] = useState(0)
  const [moves, setMoves] = useState(0)
  const [time, setTime] = useState(0)
  const [gameWon, setGameWon] = useState(false)
  const [gameStarted, setGameStarted] = useState(false)

  const difficultySettings = {
    easy: { pairs: 4, gridCols: 4 },
    medium: { pairs: 6, gridCols: 4 },
    hard: { pairs: 8, gridCols: 4 }
  }

  const currentDifficulty = difficultySettings[difficulty] || difficultySettings.medium

  const initializeGame = useCallback(() => {
    const pairs = EMOJIS.slice(0, currentDifficulty.pairs)
    const deck = shuffle([...pairs, ...pairs]).map((val, idx) => ({
      id: idx,
      value: val,
      flipped: false,
      matched: false
    }))
    setTiles(deck)
    setMatches(0)
    setMoves(0)
    setTime(0)
    setGameWon(false)
    setGameStarted(false)
  }, [currentDifficulty.pairs])

  useEffect(() => {
    initializeGame()
  }, [initializeGame])

  // Timer effect
  useEffect(() => {
    let interval
    if (gameStarted && !gameWon) {
      interval = setInterval(() => {
        setTime(prev => prev + 1)
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [gameStarted, gameWon])

  useEffect(() => {
    if (first && second) {
      setDisabled(true)
      setMoves(prev => prev + 1)
      
      if (first.value === second.value) {
        setTiles(prev =>
          prev.map(t => (t.value === first.value ? { ...t, matched: true } : t))
        )
        setMatches(m => m + 1)
        soundEffects.playMatch()
        resetTurn()
      } else {
        setTimeout(() => {
          setTiles(prev =>
            prev.map(t =>
              t.id === first.id || t.id === second.id ? { ...t, flipped: false } : t
            )
          )
          soundEffects.playError()
          resetTurn()
        }, 1000)
      }
    }
  }, [first, second])

  // Check win condition
  useEffect(() => {
    if (matches === currentDifficulty.pairs && matches > 0) {
      setGameWon(true)
      createConfetti()
      setTimeout(() => soundEffects.playWin(), 300)
    }
  }, [matches, currentDifficulty.pairs])

  function resetTurn() {
    setFirst(null)
    setSecond(null)
    setDisabled(false)
  }

  function handleFlip(tile) {
    if (!gameStarted) setGameStarted(true)
    if (disabled) return
    if (tile.flipped || tile.matched) return

    soundEffects.playFlip()
    setTiles(prev => prev.map(t => (t.id === tile.id ? { ...t, flipped: true } : t)))

    if (!first) {
      setFirst(tile)
    } else if (!second) {
      setSecond(tile)
    }
  }

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const getScore = () => {
    const baseScore = 1000
    const timeBonus = Math.max(0, 300 - time)
    const moveBonus = Math.max(0, (currentDifficulty.pairs * 2 - moves) * 10)
    return baseScore + timeBonus + moveBonus
  }

  return (
    <div className="board-wrap">
      <div className="board" style={{
        gridTemplateColumns: `repeat(${currentDifficulty.gridCols}, 90px)`
      }}>
        {tiles.map(tile => (
          <Tile key={tile.id} tile={tile} onFlip={() => handleFlip(tile)} />
        ))}
      </div>
      
      <div className="status">
        <div className="status-item">
          <div>Matches</div>
          <div>{matches} / {currentDifficulty.pairs}</div>
        </div>
        <div className="status-item">
          <div>Moves</div>
          <div>{moves}</div>
        </div>
        <div className="status-item">
          <div>Time</div>
          <div>{formatTime(time)}</div>
        </div>
        {gameWon && (
          <div className="status-item">
            <div>Score</div>
            <div>{getScore()}</div>
          </div>
        )}
      </div>

      {gameWon && (
        <div className="win-message">
          <h2>🎉 Congratulations! 🎉</h2>
          <p>You completed the game in {moves} moves and {formatTime(time)}!</p>
          <p>Your score: <strong>{getScore()}</strong></p>
          <button onClick={initializeGame} style={{ marginTop: '20px' }}>
            Play Again
          </button>
        </div>
      )}
    </div>
  )
}
