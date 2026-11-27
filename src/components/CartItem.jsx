import { formatPrice } from '../utils/currency'

function CartItem({ item, onIncrease, onDecrease, onRemove }) {
  const lineTotal = item.price * item.quantity

  return (
    <li className="cart-item">
      <img src={item.image} alt={item.name} className="cart-item-image" />

      <div className="cart-item-details">
        <div className="cart-item-top">
          <h3 className="cart-item-name">{item.name}</h3>
          <span className="cart-item-subtotal">{formatPrice(lineTotal)}</span>
        </div>

        <p className="cart-item-unit-price">
          {formatPrice(item.price)} each
        </p>

        <div className="cart-item-controls">
          <div className="quantity-group" role="group" aria-label={`Quantity for ${item.name}`}>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onDecrease(item.id)}
              aria-label={`Decrease quantity of ${item.name}`}
            >
              -
            </button>
            <span className="qty-value" aria-live="polite">
              {item.quantity}
            </span>
            <button
              type="button"
              className="qty-btn"
              onClick={() => onIncrease(item)}
              aria-label={`Increase quantity of ${item.name}`}
            >
              +
            </button>
          </div>

          <button
            type="button"
            className="btn-remove"
            onClick={() => onRemove(item.id)}
          >
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}

export default CartItem
