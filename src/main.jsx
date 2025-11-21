import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { OTPGenerator } from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <OTPGenerator />
  </StrictMode>,
)
