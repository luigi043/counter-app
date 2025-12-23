import PropTypes from 'prop-types'

/**
 * CounterMessage Component
 * Displays contextual messages based on counter state
 * 
 * @param {Object} props - Component props
 * @param {number} props.count - Current counter value
 * @param {number} props.minValue - Minimum allowed value
 * @param {number} props.maxValue - Maximum allowed value
 * @returns {JSX.Element} The rendered CounterMessage component
 */
const CounterMessage = ({ count, minValue, maxValue }) => {
  // Don't render anything if count is within normal range
  if (count > minValue && count < maxValue) {
    return null
  }

  /**
   * Get appropriate message based on count value
   * @returns {Object} Message configuration with text and type
   */
  const getMessage = () => {
    if (count === minValue) {
      return {
        text: `Minimum value reached (${minValue})`,
        type: 'info'
      }
    }
    if (count === maxValue) {
      return {
        text: `Maximum value reached (${maxValue})`,
        type: 'warning'
      }
    }
    return null
  }

  const message = getMessage()
  
  if (!message) return null

  return (
    <div className={`counter-message message-${message.type}`}>
      <span className="message-icon">
        {message.type === 'warning' ? '⚠️' : 'ℹ️'}
      </span>
      <span className="message-text">{message.text}</span>
    </div>
  )
}

CounterMessage.propTypes = {
  count: PropTypes.number.isRequired,
  minValue: PropTypes.number.isRequired,
  maxValue: PropTypes.number.isRequired
}

export default CounterMessage