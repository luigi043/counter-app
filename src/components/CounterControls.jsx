import PropTypes from 'prop-types'

/**
 * CounterControls Component
 * Contains all control buttons for the counter
 * 
 * @param {Object} props - Component props
 * @param {Function} props.onIncrement - Increment button click handler
 * @param {Function} props.onDecrement - Decrement button click handler
 * @param {Function} props.onReset - Reset button click handler
 * @param {boolean} props.isDecrementDisabled - Whether decrement button is disabled
 * @param {boolean} props.isIncrementDisabled - Whether increment button is disabled
 * @returns {JSX.Element} The rendered CounterControls component
 */
const CounterControls = ({
  onIncrement,
  onDecrement,
  onReset,
  isDecrementDisabled,
  isIncrementDisabled
}) => {
  return (
    <div className="counter-controls">
      <button
        className="control-btn decrement-btn"
        onClick={onDecrement}
        disabled={isDecrementDisabled}
        aria-label="Decrease counter by 1"
      >
        <span className="btn-icon">−</span>
        <span className="btn-text">Decrement</span>
      </button>
      
      <button
        className="control-btn reset-btn"
        onClick={onReset}
        aria-label="Reset counter to 0"
      >
        <span className="btn-icon">↺</span>
        <span className="btn-text">Reset</span>
      </button>
      
      <button
        className="control-btn increment-btn"
        onClick={onIncrement}
        disabled={isIncrementDisabled}
        aria-label="Increase counter by 1"
      >
        <span className="btn-icon">+</span>
        <span className="btn-text">Increment</span>
      </button>
    </div>
  )
}

CounterControls.propTypes = {
  onIncrement: PropTypes.func.isRequired,
  onDecrement: PropTypes.func.isRequired,
  onReset: PropTypes.func.isRequired,
  isDecrementDisabled: PropTypes.bool.isRequired,
  isIncrementDisabled: PropTypes.bool.isRequired
}

export default CounterControls