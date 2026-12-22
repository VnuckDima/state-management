import '@/app/styles/app.css'
import { AboutPage } from '@/pages/about'
import { CatalogPage } from '@/pages/catalog'
import { CartFlyout } from '@/widgets/cart-flyout'
import { Header } from '@/widgets/header'
import type { Page } from '@/widgets/navigation'
import { Nav } from '@/widgets/navigation'
import { useState } from 'react'

export function App() {
  const [page, setPage] = useState<Page>('catalog')

  return (
    <div className="app">
      <Header />
      <Nav active={page} onNavigate={setPage} />
      <main className="main">
        {page === 'catalog' ? <CatalogPage /> : <AboutPage />}
      </main>
      <CartFlyout />
    </div>
  )
}

export default App
