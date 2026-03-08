import { useState, useEffect } from 'react'
import './App.css'

const GRID_SIZE = 9
const GAME_DURATION = 30

export default function App() {
  const [moleIndex, setMoleIndex] = useState(null)
  const [score, setScore] = useState(0)
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION)
  const [playing, setPlaying] = useState(false)
  const [highScore, setHighScore] = useState(0)

  const startGame = () => {
    setScore(0)
    setTimeLeft(GAME_DURATION)
    setPlaying(true)
  }

  const whack = (index) => {
    if (!playing || index !== moleIndex) return
    setScore((s) => s + 1)
    setMoleIndex(null)
  }

  useEffect(() => {
    if (!playing) return
    const interval = setInterval(() => {
      setMoleIndex(Math.floor(Math.random() * GRID_SIZE))
    }, 700)
    return () => clearInterval(interval)
  }, [playing])

  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPlaying(false)
          setMoleIndex(null)
          return 0
        }
        return t - 1
      })
    }, 1000)
    return () => clearInterval(timer)
  }, [playing])

  useEffect(() => {
    if (!playing && score > 0) {
      setHighScore((h) => Math.max(h, score))
    }
  }, [playing, score])

  return (
    <div className="container">
      <h1>두더지 잡기 🔨</h1>

      <div className="info">
        <span>점수: <strong>{score}</strong></span>
        <span>최고: <strong>{highScore}</strong></span>
        <span>시간: <strong>{timeLeft}s</strong></span>
      </div>

      <div className="grid">
        {Array.from({ length: GRID_SIZE }).map((_, i) => (
          <div
            key={i}
            className={`cell ${moleIndex === i ? 'mole' : ''}`}
            onClick={() => whack(i)}
          >
            {moleIndex === i ? '🐭' : ''}
          </div>
        ))}
      </div>

      {!playing && (
        <div className="overlay">
          {timeLeft === 0 && <p>게임 종료! 최종 점수: {score}점</p>}
          <button onClick={startGame}>
            {timeLeft === 0 ? '다시 하기' : '게임 시작'}
          </button>
        </div>
      )}
    </div>
  )
}
