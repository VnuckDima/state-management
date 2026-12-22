import App from '@/app/App'
import '@/app/styles/index.css'
import { ThemeProvider } from '@/features/toggle-theme'
import { LocaleProvider } from '@/shared/i18n'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocaleProvider>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </LocaleProvider>
  </StrictMode>,
)
