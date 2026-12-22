import { useState } from 'react'
import {
  selectCartCount,
  selectCartItems,
  selectCartTotal,
  useCartStore,
} from '../store/cartStore'

export function CartFlyout() {
  const [open, setOpen] = useState(false)

  const items = useCartStore(selectCartItems)
  const count = useCartStore(selectCartCount)
  const total = useCartStore(selectCartTotal)
  const increment = useCartStore((state) => state.increment)
  const decrement = useCartStore((state) => state.decrement)
  const removeItem = useCartStore((state) => state.removeItem)
  const clear = useCartStore((state) => state.clear)

  return (
    <aside className="cart-flyout" data-testid="cart-flyout">
      <button
        type="button"
        className="cart-flyout__summary"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        data-testid="cart-flyout-toggle"
      >
        <span className="cart-flyout__label">🛒 Корзина</span>
        <span data-testid="cart-count">{count} шт.</span>
        <span data-testid="cart-total">${total.toFixed(2)}</span>
      </button>

      {open && (
        <div className="cart-flyout__panel">
          {items.length === 0 ? (
            <p className="cart-flyout__empty" data-testid="cart-empty">
              Корзина пуста
            </p>
          ) : (
            <>
              <ul className="cart-list">
                {items.map((item) => (
                  <li
                    key={item.id}
                    className="cart-item"
                    data-testid={`cart-item-${item.id}`}
                  >
                    <span className="cart-item__emoji" aria-hidden="true">
                      {item.emoji}
                    </span>
                    <span className="cart-item__title">{item.title}</span>
                    <div className="cart-item__qty">
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Уменьшить ${item.title}`}
                        onClick={() => decrement(item.id)}
                        data-testid={`decrement-${item.id}`}
                      >
                        −
                      </button>
                      <span data-testid={`qty-${item.id}`}>
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="qty-btn"
                        aria-label={`Увеличить ${item.title}`}
                        onClick={() => increment(item.id)}
                        data-testid={`increment-${item.id}`}
                      >
                        +
                      </button>
                    </div>
                    <span className="cart-item__price">
                      ${(item.price * item.quantity).toFixed(2)}
                    </span>
                    <button
                      type="button"
                      className="cart-item__remove"
                      aria-label={`Удалить ${item.title}`}
                      onClick={() => removeItem(item.id)}
                      data-testid={`remove-${item.id}`}
                    >
                      ✕
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                className="btn"
                onClick={clear}
                data-testid="clear-cart"
              >
                Очистить корзину
              </button>
            </>
          )}
        </div>
      )}
    </aside>
  )
}
