import { useState, useRef, useEffect } from 'react'
const App = () => {
  const timerRef = useRef(null)
  const startButtonRef = useRef(null)

  const [state, setState] = useState({
    time: Number(localStorage.getItem('time')) || 0,
    isRunning: false,
  })

  const { time, isRunning } = state

  useEffect(() => {
    if (startButtonRef.current) {
      startButtonRef.current.focus()
    }
  }, [])

  useEffect(() => {
    localStorage.setItem('time', time)
  }, [time])

  const toggleTimer = () => {
    if (isRunning) {
      clearInterval(timerRef.current)
      timerRef.current = null
    } else {
      timerRef.current = setInterval(() => {
        setState((prev) => ({ ...prev, time: prev.time + 1 }))
      }, 1000)
    }
    setState({ ...state, isRunning: !isRunning })
  }

  const resetTimer = () => {
    clearInterval(timerRef.current)
    setState({ time: 0, isRunning: false })
    timerRef.current = null
    localStorage.removeItem('time')
  }

  return (
    <div className='max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-lg text-center'>
      <h2 className='text-4xl font-semibold mt-4'>Timer: {time}</h2>
      <button
        ref={startButtonRef}
        onClick={toggleTimer}
        className='mt-3 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 mr-3'
      >
        {isRunning ? 'Pause' : 'Start'}
      </button>
      <button
        onClick={resetTimer}
        className='mt-3 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600'
      >
        Reset
      </button>
    </div>
  )
}

export default App
