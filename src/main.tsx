import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { registerSW } from 'virtual:pwa-register'
import '@fontsource/nunito/latin-600.css'
import '@fontsource/nunito/latin-700.css'
import '@fontsource/nunito/latin-800.css'
import '@fontsource/nunito/latin-900.css'
import './styles/tokens.css'
import './styles/global.css'
import App from './App'
import { createUpdateGate } from './lib/updates'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// Neue Versionen erst übernehmen, wenn die App im Hintergrund ist. Bis dahin
// liefert der alte Service Worker weiter die alten Dateien aus.
const gate = createUpdateGate(() => updateSW())
const updateSW = registerSW({
  immediate: true,
  onNeedRefresh: gate.onNeedRefresh,
  onRegisteredSW: (_url, r) => gate.onRegistered(r),
})
