import { useState } from 'react'

/**
 * CounterList Component
 * Demonstrates using loops in React to render multiple components
 * 
 * @returns {JSX.Element} The rendered CounterList component
 */
const CounterList = () => {
  const [counters, setCounters] = useState([0, 0, 0])
  const MAX_VALUE = 10

  /**
   * Increment a specific counter
   * @param {number} index - Index of the counter to increment
   */
  const incrementCounter = (index) => {
    setCounters(prevCounters => {
      // Create a new array to avoid mutation
      const newCounters = [...prevCounters]
      if (newCounters[index] < MAX_VALUE) {
        newCounters[index] += 1
      }
      return newCounters
    })
  }

  /**
   * Decrement a specific counter
   * @param {number} index - Index of the counter to decrement
   */
  const decrementCounter = (index) => {
    setCounters(prevCounters => {
      const newCounters = [...prevCounters]
      if (newCounters[index] > 0) {
        newCounters[index] -= 1
      }
      return newCounters
    })
  }

  /**
   * Reset all counters to 0
   */
  const resetAllCounters = () => {
    setCounters(counters.map(() => 0))
  }

  /**
   * Calculate total of all counters
   * @returns {number} Sum of all counter values
   */
  const calculateTotal = () => {
    let total = 0
    // Using a for loop to calculate total
    for (let i = 0; i < counters.length; i++) {
      total += counters[i]
    }
    return total
  }

  /**
   * Calculate average of all counters
   * @returns {number} Average value of counters
   */
  const calculateAverage = () => {
    if (counters.length === 0) return 0
    return calculateTotal() / counters.length
  }

  return (
    <div className="counter-list">
      <h2>Multiple Counters (For Loop Example)</h2>
      
      {/* Example 1: Using map (most common in React) */}
      <div className="counters-grid">
        {counters.map((count, index) => (
          <div key={index} className="counter-item">
            <h3>Counter #{index + 1}</h3>
            <div className="counter-value">{count}</div>
            <div className="counter-actions">
              <button 
                onClick={() => decrementCounter(index)}
                disabled={count === 0}
              >
                -
              </button>
              <button 
                onClick={() => incrementCounter(index)}
                disabled={count === MAX_VALUE}
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Example 2: Using for loop to render (less common but valid) */}
      <div className="counter-stats">
        <h3>Statistics (Calculated with Loops)</h3>
        <div className="stats-grid">
          {/* Using for loop to create JSX elements */}
          {(() => {
            const stats = []
            for (let i = 0; i < counters.length; i++) {
              stats.push(
                <div key={`stat-${i}`} className="stat-item">
                  <span>Counter {i + 1}:</span>
                  <span>{counters[i]}</span>
                </div>
              )
            }
            return stats
          })()}
        </div>
        
        {/* Totals calculated with loops */}
        <div className="totals">
          <div className="total-item">
            <span>Total (for loop):</span>
            <span>{calculateTotal()}</span>
          </div>
          <div className="total-item">
            <span>Average:</span>
            <span>{calculateAverage().toFixed(2)}</span>
          </div>
        </div>
      </div>

      <button onClick={resetAllCounters} className="reset-all-btn">
        Reset All Counters
      </button>
    </div>
  )
}

export default CounterList