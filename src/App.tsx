import { useState } from 'react'
import './App.css'
import { CartFlyout } from './components/CartFlyout'
import { Header } from './components/Header'
import { ProductList } from './components/ProductList'

type Page = 'catalog' | 'about'

function App() {
  const [page, setPage] = useState<Page>('catalog')

  return (
    <div className="app">
      <Header />

      <nav className="nav" aria-label="Основная навигация">
        <button
          type="button"
          className={`nav__link ${page === 'catalog' ? 'nav__link--active' : ''}`}
          onClick={() => setPage('catalog')}
          data-testid="nav-catalog"
        >
          Каталог
        </button>
        <button
          type="button"
          className={`nav__link ${page === 'about' ? 'nav__link--active' : ''}`}
          onClick={() => setPage('about')}
          data-testid="nav-about"
        >
          О магазине
        </button>
      </nav>

      <main className="main">
        {page === 'catalog' ? (
          <ProductList />
        ) : (
          <section className="about" aria-label="О магазине">
            <h2 className="section-title">О магазине</h2>
            <p>
              Mini Shop — демо-приложение для Task 3. Каталог и корзина живут в
              Zustand-сторе, тема — в React Context. Корзина сохраняется в
              localStorage и не сбрасывается при переходах между разделами.
            </p>
          </section>
        )}
      </main>

      <CartFlyout />
    </div>
  )
}

export default App
