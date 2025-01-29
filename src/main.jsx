import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ControlPanel } from './components/ControlPanelBuilder.jsx'
import { testPlan } from './components/Plan.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ControlPanel />
  </StrictMode>,
)
