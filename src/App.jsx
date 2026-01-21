import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ 
      textAlign: 'center', 
      padding: '50px', 
      fontFamily: 'system-ui, sans-serif' 
    }}>
      <h1>Olá Vercel! 🚀</h1>
      <p>Este é meu primeiro deploy de teste.</p>
      
      <h2>Contador simples: {count}</h2>
      <button 
        onClick={() => setCount(count + 1)}
        style={{
          padding: '12px 24px',
          fontSize: '18px',
          margin: '10px',
          cursor: 'pointer'
        }}
      >
        +1
      </button>
      
      <button 
        onClick={() => setCount(0)}
        style={{
          padding: '12px 24px',
          fontSize: '18px',
          margin: '10px',
          cursor: 'pointer',
          background: '#ff4d4d',
          color: 'white'
        }}
      >
        Resetar
      </button>

      <p style={{ marginTop: '40px', fontSize: '14px' }}>
        Deploy feito em {new Date().toLocaleDateString('pt-BR')}
      </p>
    </div>
  )
}

export default App
