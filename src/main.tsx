import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { App } from './App'
import { RestaurantProvider } from './hooks/useRestaurantStore'
import './index.css'

const rootElement = document.getElementById('app')

if (!rootElement) {
  throw new Error('Root element not found')
}

createRoot(rootElement).render(
  <StrictMode>
    <RestaurantProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </RestaurantProvider>
  </StrictMode>,
)
