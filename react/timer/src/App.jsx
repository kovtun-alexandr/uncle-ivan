import { useEffect, useRef, useState } from 'react'
import Timer from './components/Timer'

function App() {
  const timeRef = useRef(null)
  const startButtonRef = useRef(null)
  const [time, setTime] = useState(() => {
    return Number(localStorage.getItem('time')) || 0
  })
  const [isRunning, setIsRunning] = useState(false)


  useEffect(() => {
    if (startButtonRef.current) {
      startButtonRef.current.focus()
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('time', time)
  })

  function toggleTimer() {
    if (isRunning) {
      clearInterval(timeRef.current)
    } else {
      timeRef.current = setInterval(() => {
        setTime(preTime => preTime + 1)
      }, 1000)
    }
    setIsRunning(!isRunning)
  }

  function resetTimer() {
    clearInterval(timeRef.current)
    setIsRunning(false)
    setTime(0)
    timeRef.current = 0
    localStorage.removeItem('time')
  }

  const actions = [
    {
      id: 'toggle',
      label: isRunning ? '⏸️ Pause' : '▶️ Start',
      type: 'button',
      onClick: toggleTimer,
      ref: startButtonRef
    },
    {
      id: 'reset',
      label: '🔃 Reset',
      type: 'submit',
      onClick: resetTimer,
    },
  ]

  return (
    <>
      <Timer
        tagName={'h1'}
        text={`Timer: ${time} sec`}
        actions={actions}
      />
    </>
  )
}

export default App
