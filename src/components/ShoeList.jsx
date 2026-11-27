import ShoeCard from './ShoeCard'

function ShoeList({ shoes, cartQuantities, onAddToCart }) {
  return (
    <section className="catalog-section" aria-labelledby="catalog-heading">
      <div className="section-header">
        <div>
          <h2 id="catalog-heading">Available Shoes</h2>
          <p className="section-subtitle">
            Browse our collection and add your favorites to the cart.
          </p>
        </div>
        <span className="count-pill">{shoes.length} styles</span>
      </div>

      <div className="shoe-grid">
        {shoes.map((shoe) => (
          <ShoeCard
            key={shoe.id}
            shoe={shoe}
            quantityInCart={cartQuantities[shoe.id] ?? 0}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>
    </section>
  )
}

export default ShoeList
