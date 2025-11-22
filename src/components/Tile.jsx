import React from 'react'

export default function Tile({ tile, onFlip }) {
  const handleClick = () => {
    if (!tile.flipped && !tile.matched) {
      onFlip()
    }
  }

  return (
    <button
      className={`tile ${
        tile.flipped || tile.matched ? 'show' : ''
      } ${tile.matched ? 'matched' : ''}`}
      onClick={handleClick}
      aria-label={tile.flipped ? `tile ${tile.value}` : 'hidden tile'}
      disabled={tile.matched}
    >
      <div className="inner">
        <div className="front">
          <span className="question-mark">✨</span>
        </div>
        <div className="back">
          <span className="emoji">{tile.value}</span>
        </div>
      </div>
    </button>
  )
}
