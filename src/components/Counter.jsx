import { useState, useEffect } from 'react'
import CounterDisplay from './CounterDisplay'
import CounterControls from './CounterControls'
import CounterMessage from './CounterMessage'
import '../styles/Counter.css'

/**
 * Counter Component
 * Main container component that manages counter state and logic
 * 
 * @returns {JSX.Element} The rendered Counter component
 */
const Counter = () => {
  // State for the counter value with LocalStorage persistence
  const [count, setCount] = useState(() => {
    // Initialize from LocalStorage if available
    const savedCount = localStorage.getItem('counter-value')
    return savedCount ? parseInt(savedCount, 10) : 0
  })

  // Constants for counter limits
  const MIN_VALUE = 0
  const MAX_VALUE = 10

  // Save count to LocalStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('counter-value', count.toString())
  }, [count])

  /**
   * Increment the counter value
   * Only increments if current count is less than MAX_VALUE
   */
  const increment = () => {
    if (count < MAX_VALUE) {
      setCount(prevCount => prevCount + 1)
    }
  }

  /**
   * Decrement the counter value
   * Only decrements if current count is greater than MIN_VALUE
   */
  const decrement = () => {
    if (count > MIN_VALUE) {
      setCount(prevCount => prevCount - 1)
    }
  }

  /**
   * Reset the counter to initial value (MIN_VALUE)
   */
  const reset = () => {
    setCount(MIN_VALUE)
  }

  /**
   * Handle keyboard events for accessibility
   * ArrowUp: Increment, ArrowDown: Decrement, Escape: Reset
   */
  const handleKeyDown = (event) => {
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault()
        increment()
        break
      case 'ArrowDown':
        event.preventDefault()
        decrement()
        break
      case 'Escape':
        event.preventDefault()
        reset()
        break
      default:
        break
    }
  }

  // Add and remove keyboard event listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [count]) // Re-attach when count changes

  // Calculate button disabled states
  const isDecrementDisabled = count <= MIN_VALUE
  const isIncrementDisabled = count >= MAX_VALUE

  return (
    <div className="counter" data-testid="counter-component">
      <CounterDisplay count={count} />
      
      <CounterMessage 
        count={count}
        minValue={MIN_VALUE}
        maxValue={MAX_VALUE}
      />
      
      <CounterControls
        onIncrement={increment}
        onDecrement={decrement}
        onReset={reset}
        isDecrementDisabled={isDecrementDisabled}
        isIncrementDisabled={isIncrementDisabled}
      />

      <div className="counter-instructions">
        <p className="instruction">
          <span className="key-hint">↑ ↓</span> Use arrow keys
        </p>
        <p className="instruction">
          <span className="key-hint">ESC</span> Reset counter
        </p>
      </div>
    </div>
  )
}

export default Counter