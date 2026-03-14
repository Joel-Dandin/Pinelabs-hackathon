import './App.css'

function App() {
  const settleIqUrl = import.meta.env.VITE_SETTLE_IQ_URL || '#'
  const dizzyBotUrl = import.meta.env.VITE_DIZZY_BOT_URL || '#'

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">Welcome</h1>
        <p className="subtitle">Select an application to continue</p>
      </header>
      
      <div className="buttons">
        <a href={settleIqUrl} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
          SettleIQ
        </a>
        <a href={dizzyBotUrl} className="btn btn-secondary" target="_blank" rel="noopener noreferrer">
          DizzyBot
        </a>
      </div>
    </div>
  )
}

export default App
