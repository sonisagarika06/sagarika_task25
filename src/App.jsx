import { useState } from 'react'
import { SHOES } from './data/shoes'
import ShoeList from './components/ShoeList'
import ShoppingCart from './components/ShoppingCart'
import './App.css'

function App() {
  const [cart, setCart] = useState([])

  const handleAddToCart = (shoe) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === shoe.id)
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === shoe.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prevCart, { ...shoe, quantity: 1 }]
    })
  }

  const handleDecreaseQuantity = (shoeId) => {
    setCart((prevCart) =>
      prevCart.flatMap((item) => {
        if (item.id !== shoeId) return [item]
        return item.quantity > 1
          ? [{ ...item, quantity: item.quantity - 1 }]
          : []
      })
    )
  }

  const handleRemoveFromCart = (shoeId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== shoeId))
  }

  const handleClearCart = () => {
    setCart([])
  }

  const cartQuantities = Object.fromEntries(
    cart.map((item) => [item.id, item.quantity])
  )
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalCost = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  )

  return (
    <div className="app-shell">
      <header className="store-header">
        <div className="store-header-inner">
          <div>
            <span className="brand-tag">SoleCraft Footwear</span>
            <h1>Online Shoe Store</h1>
          </div>
          <div className="header-cart-summary" aria-label="Cart summary">
            <span>{totalItems} {totalItems === 1 ? 'pair' : 'pairs'} in cart</span>
          </div>
        </div>
      </header>

      <main className="store-layout">
        <ShoeList
          shoes={SHOES}
          cartQuantities={cartQuantities}
          onAddToCart={handleAddToCart}
        />

        <ShoppingCart
          cart={cart}
          totalItems={totalItems}
          totalCost={totalCost}
          onIncreaseQuantity={handleAddToCart}
          onDecreaseQuantity={handleDecreaseQuantity}
          onRemoveFromCart={handleRemoveFromCart}
          onClearCart={handleClearCart}
        />
      </main>
    </div>
  )
}

export default App
