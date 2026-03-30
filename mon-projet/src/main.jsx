import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './styles/global.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter active le système de navigation de pages */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
