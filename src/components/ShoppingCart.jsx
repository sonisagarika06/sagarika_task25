import CartItem from './CartItem'
import { formatPrice } from '../utils/currency'

function ShoppingCart({
  cart,
  totalItems,
  totalCost,
  onIncreaseQuantity,
  onDecreaseQuantity,
  onRemoveFromCart,
  onClearCart,
}) {
  return (
    <aside className="cart-section" aria-labelledby="cart-heading">
      <div className="cart-panel">
        <div className="cart-header">
          <div className="cart-title-row">
            <h2 id="cart-heading">Shopping Cart</h2>
            <span className="count-pill">{totalItems} {totalItems === 1 ? 'item' : 'items'}</span>
          </div>
          {cart.length > 0 && (
            <button
              type="button"
              className="btn-clear"
              onClick={onClearCart}
            >
              Clear all
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty">
            <p className="cart-empty-title">Your cart is empty</p>
            <p className="cart-empty-text">
              Select shoes from the left and click &ldquo;Add to Cart&rdquo; to get started.
            </p>
          </div>
        ) : (
          <>
            <ul className="cart-list">
              {cart.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                  onIncrease={onIncreaseQuantity}
                  onDecrease={onDecreaseQuantity}
                  onRemove={onRemoveFromCart}
                />
              ))}
            </ul>

            <div className="cart-summary">
              <div className="summary-row">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>
              <div className="summary-row summary-total">
                <span>Cart Total</span>
                <span className="total-amount">{formatPrice(totalCost)}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </aside>
  )
}

export default ShoppingCart
