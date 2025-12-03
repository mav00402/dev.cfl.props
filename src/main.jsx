import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Props from './componentes/props'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Props />
  </StrictMode>,
)
