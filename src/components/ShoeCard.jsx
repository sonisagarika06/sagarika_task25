import { formatPrice } from '../utils/currency'

function ShoeCard({ shoe, quantityInCart, onAddToCart }) {
  return (
    <article className="shoe-card">
      <div className="shoe-image-wrap">
        <img src={shoe.image} alt={shoe.name} className="shoe-image" />
        <span className="shoe-category">{shoe.category}</span>
      </div>

      <div className="shoe-body">
        <div className="shoe-header">
          <h3 className="shoe-name">{shoe.name}</h3>
          <span className="shoe-price">{formatPrice(shoe.price)}</span>
        </div>

        <p className="shoe-description">{shoe.description}</p>

        <div className="shoe-footer">
          <button
            type="button"
            className="btn-add"
            onClick={() => onAddToCart(shoe)}
          >
            Add to Cart
          </button>
          {quantityInCart > 0 && (
            <span className="in-cart-badge" aria-label={`${quantityInCart} in cart`}>
              In cart: {quantityInCart}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}

export default ShoeCard
