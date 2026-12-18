import { createContext, useContext, useReducer, useCallback, useState, useEffect } from 'react'
import { products as allProducts } from '../data/products'
import { sessionManager } from '../services/sessionManager'

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case 'INIT':
      return Array.isArray(action.items) ? action.items : []

    case 'ADD': {
      const existing = state.find((item) => item.id === action.product.id)
      if (existing) {
        return state.map((item) =>
          item.id === action.product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...state, { ...action.product, quantity: 1 }]
    }

    case 'REMOVE':
      return state.filter((item) => item.id !== action.id)

    case 'UPDATE_QTY':
      if (action.qty < 1) {
        return state.filter((item) => item.id !== action.id)
      }
      return state.map((item) =>
        item.id === action.id ? { ...item, quantity: action.qty } : item
      )

    case 'CLEAR':
      return []

    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], () => {
    try {
      const saved = sessionManager.getCart()
      return Array.isArray(saved) ? saved : []
    } catch {
      return []
    }
  })

  // Sync cart changes to session-scoped storage
  useEffect(() => {
    try {
      sessionManager.saveCart(items)
    } catch (e) {
      console.error(e)
    }
  }, [items])

  const [user, setUser] = useState(() => {
    try {
      return sessionManager.getUser()
    } catch {
      return null
    }
  })

  const [address, setAddress] = useState(() => {
    try {
      return sessionManager.getAddress()
    } catch {
      return null
    }
  })

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = sessionManager.getWishlist()
      if (!saved || !saved.length) return []
      return saved.map((item) => {
        const id = typeof item === 'string' ? item : item.id
        return allProducts.find((p) => p.id === id) || (typeof item === 'object' ? item : { id: item, name: item })
      }).filter(Boolean)
    } catch {
      return []
    }
  })

  const toggleWishlist = useCallback((product) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id)
      let updated
      if (exists) {
        updated = prev.filter((item) => item.id !== product.id)
      } else {
        updated = [product, ...prev]
      }
      try {
        sessionManager.saveWishlist(updated.map((p) => p.id))
      } catch (e) {
        console.error(e)
      }
      return updated
    })
  }, [])

  const removeFromWishlist = useCallback((productId) => {
    setWishlist((prev) => {
      const updated = prev.filter((item) => item.id !== productId)
      try {
        sessionManager.saveWishlist(updated.map((p) => p.id))
      } catch (e) {
        console.error(e)
      }
      return updated
    })
  }, [])

  const isInWishlist = useCallback(
    (productId) => {
      return wishlist.some((item) => item.id === productId)
    },
    [wishlist]
  )

  const [ordersList, setOrdersList] = useState(() => {
    try {
      return sessionManager.getOrders()
    } catch {
      return []
    }
  })

  const addToCart = useCallback((product) => {
    dispatch({ type: 'ADD', product })
  }, [])

  const removeFromCart = useCallback((id) => {
    dispatch({ type: 'REMOVE', id })
  }, [])

  const updateQty = useCallback((id, qty) => {
    dispatch({ type: 'UPDATE_QTY', id, qty })
  }, [])

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR' })
  }, [])

  const saveAddress = useCallback((newAddress) => {
    setAddress(newAddress)
    try {
      sessionManager.saveAddress(newAddress)
    } catch (e) {
      console.error(e)
    }
  }, [])

  const saveUser = useCallback((userData) => {
    if (userData) {
      const { user: authedUser } = sessionManager.login(userData)
      setUser(authedUser)
    } else {
      sessionManager.logout(false)
      setUser(null)
    }
  }, [])

  const placeOrder = useCallback((newOrder) => {
    setOrdersList((prev) => {
      const updated = sessionManager.addOrder(newOrder)
      return updated
    })
  }, [])

  const resetSession = useCallback(() => {
    sessionManager.resetSession(false)
    dispatch({ type: 'CLEAR' })
    setUser(null)
    setAddress(null)
    setWishlist([])
    setOrdersList([])
  }, [])

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const originalTotal = items.reduce(
    (sum, item) => sum + (item.originalPrice ?? item.mrp ?? item.price) * item.quantity,
    0
  )
  const savings = originalTotal - subtotal

  return (
    <CartContext.Provider
      value={{
        items,
        totalItems,
        subtotal,
        originalTotal,
        savings,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        address,
        saveAddress,
        user,
        saveUser,
        ordersList,
        placeOrder,
        wishlist,
        wishlistCount: wishlist.length,
        toggleWishlist,
        removeFromWishlist,
        isInWishlist,
        sessionToken: sessionManager.getSessionToken(),
        authToken: sessionManager.getAuthToken(),
        resetSession
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>')
  return ctx
}
