import Counter from './components/Counter'

/**
 * Main App Component
 * This is the root component of the application
 * 
 * @returns {JSX.Element} The rendered App component
 */
function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Counter App</h1>
        <p className="subtitle">Built with React & Vite - Professional Structure</p>
      </header>
      
      <main className="app-main">
        <Counter />
      </main>
      
      <footer className="app-footer">
        <p>React Fundamentals Project • Limits: 0-10</p>
      </footer>
    </div>
  )
}

export default App