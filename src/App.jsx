import React, { useState } from 'react'
import Board from './components/Board'

export default function App() {
  const [player, setPlayer] = useState('')
  const [started, setStarted] = useState(false)
  const [difficulty, setDifficulty] = useState('medium')
  const [darkMode, setDarkMode] = useState(true)

  const difficultyOptions = {
    easy: { label: 'Easy', description: '4 pairs - Perfect for beginners', pairs: 4 },
    medium: { label: 'Medium', description: '6 pairs - Good challenge', pairs: 6 },
    hard: { label: 'Hard', description: '8 pairs - For memory masters', pairs: 8 }
  }

  const handleStart = () => {
    if (player.trim()) {
      setStarted(true)
    }
  }

  const handleRestart = () => {
    setStarted(false)
    setPlayer('')
  }

  return (
    <div className={`app ${darkMode ? 'dark-theme' : 'light-theme'}`}>
      {!started ? (
        <div className="start-card">
          <h1>🧠 Memory Master</h1>
          <p className="subtitle">Test your memory and concentration!</p>
          
          <input
            value={player}
            onChange={(e) => setPlayer(e.target.value)}
            placeholder="Enter your name"
            onKeyPress={(e) => e.key === 'Enter' && handleStart()}
          />
          
          <div className="difficulty-selector">
            <h3>Choose Difficulty</h3>
            <div className="difficulty-options">
              {Object.entries(difficultyOptions).map(([key, option]) => (
                <label key={key} className={`difficulty-option ${difficulty === key ? 'selected' : ''}`}>
                  <input
                    type="radio"
                    name="difficulty"
                    value={key}
                    checked={difficulty === key}
                    onChange={(e) => setDifficulty(e.target.value)}
                  />
                  <div className="option-content">
                    <div className="option-title">{option.label}</div>
                    <div className="option-description">{option.description}</div>
                  </div>
                </label>
              ))}
            </div>
          </div>
          
          <button
            onClick={handleStart}
            disabled={!player.trim()}
            className="start-button"
          >
            <span>Start Game</span>
            <span className="button-icon">✨</span>
          </button>
          
          <button 
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            title={`Switch to ${darkMode ? 'light' : 'dark'} theme`}
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          <div className="game-rules">
            <h4>🎯 How to Play</h4>
            <ul>
              <li>Click tiles to reveal hidden emojis</li>
              <li>Find matching pairs by remembering locations</li>
              <li>Match all pairs to win the game</li>
              <li>Try to complete in fewer moves for higher score!</li>
            </ul>
          </div>
        </div>
      ) : (
        <div>
          <header className="topbar">
            <div className="player-info">
              <span className="player-label">Player:</span>
              <strong>{player}</strong>
              <span className="difficulty-badge">{difficultyOptions[difficulty].label}</span>
            </div>
            <div className="topbar-actions">
              <button 
                className="theme-toggle"
                onClick={() => setDarkMode(!darkMode)}
                title={`Switch to ${darkMode ? 'light' : 'dark'} theme`}
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
              <button onClick={handleRestart} className="restart-button">
                <span>🔄</span>
                <span>New Game</span>
              </button>
            </div>
          </header>
          <Board difficulty={difficulty} key={`${difficulty}-${Date.now()}`} />
        </div>
      )}
    </div>
  )
}
