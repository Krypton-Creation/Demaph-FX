import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App'
import Inside from './Inside'
import { PAGES } from './config'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    {import.meta.env.DEV && window.location.pathname === PAGES.inside ? <Inside /> : <App />}
  </StrictMode>
)

if (root.firstElementChild) {
  // Production HTML is prerendered. Let the browser paint it first, then hydrate,
  // so hydration work never delays the first paint on a slow phone.
  requestAnimationFrame(() => setTimeout(() => hydrateRoot(root, app), 0))
} else {
  // Dev server: nothing prerendered.
  createRoot(root).render(app)
}
