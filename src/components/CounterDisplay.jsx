import PropTypes from 'prop-types'

/**
 * CounterDisplay Component
 * Displays the current counter value with visual feedback
 * 
 * @param {Object} props - Component props
 * @param {number} props.count - Current counter value
 * @returns {JSX.Element} The rendered CounterDisplay component
 */
const CounterDisplay = ({ count }) => {
  /**
   * Determine the display color based on counter value
   * @returns {string} CSS class for color styling
   */
  const getDisplayColor = () => {
    if (count === 0) return 'display-min'
    if (count === 10) return 'display-max'
    return 'display-normal'
  }

  return (
    <div className="counter-display">
      <div className={`display-value ${getDisplayColor()}`}>
        {count}
      </div>
      <div className="display-label">Current Count</div>
    </div>
  )
}

CounterDisplay.propTypes = {
  count: PropTypes.number.isRequired
}

export default CounterDisplay