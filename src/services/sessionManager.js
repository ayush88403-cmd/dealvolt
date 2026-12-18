// Defensive guard against browser-injected DevTools / Web-Vitals observer crash
if (typeof window !== 'undefined') {
  window.addEventListener('error', function (e) {
    if (e && e.message && (
      e.message.includes("reading 'startTime'") ||
      e.message.includes('reportAllChanges')
    )) {
      e.preventDefault();
      if (e.stopImmediatePropagation) e.stopImmediatePropagation();
      return true;
    }
  }, true);
}

/**
 * React Dealvolt Session & Auth Token Manager
 * Provides tab-scoped session tokens, authenticated user tokens, TTL validation,
 * and guaranteed fresh default state for every new visitor.
 */

const SESSION_KEY = 'dv_session_token'
const SESSION_META_KEY = 'dv_session_meta'
const AUTH_KEY = 'dv_auth_token'
const USER_KEY = 'dv_auth_user'

const LEGACY_KEYS = [
  'dealvolt_cart_items',
  'dealvolt_wishlist_items',
  'dealvolt_user_session',
  'dealvolt_delivery_address',
  'dealvolt_orders',
  'dv-user-auth',
  'dv-user-address',
  'dv-user-orders'
]

function randomHex(length = 8) {
  let result = ''
  const chars = '0123456789abcdef'
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length))
  }
  return result
}

function generateSessionToken() {
  const timestamp = Date.now().toString(36)
  const rand = randomHex(8) + randomHex(4)
  return `dvs_${timestamp}_${rand}`
}

function generateAuthToken(email = 'user') {
  const timestamp = Date.now().toString(36)
  const safeTag = typeof btoa === 'function' 
    ? btoa(email.slice(0, 8)).replace(/[^a-zA-Z0-9]/g, '').toLowerCase().slice(0, 6) 
    : 'usr'
  const rand = randomHex(12)
  return `dvat_${safeTag}_${timestamp}_${rand}`
}

export const sessionManager = {
  _sessionToken: null,
  _authToken: null,
  _user: null,

  init() {
    if (typeof window === 'undefined') return this

    // 1. Check URL parameters for forced reset (?fresh=1 or ?reset=1)
    const urlParams = new URLSearchParams(window.location.search)
    const forceFresh = urlParams.get('fresh') === '1' || urlParams.get('reset') === '1' || urlParams.get('new_session') === '1'

    if (forceFresh) {
      this.resetSession(false)
      urlParams.delete('fresh')
      urlParams.delete('reset')
      urlParams.delete('new_session')
      const cleanSearch = urlParams.toString() ? '?' + urlParams.toString() : ''
      const cleanUrl = window.location.pathname + cleanSearch + window.location.hash
      window.history.replaceState({}, document.title, cleanUrl)
    }

    // 2. Check for existing session token in sessionStorage
    let token = sessionStorage.getItem(SESSION_KEY)

    if (!token) {
      token = generateSessionToken()
      sessionStorage.setItem(SESSION_KEY, token)

      const meta = {
        sessionId: token,
        createdAt: Date.now(),
        lastActive: Date.now(),
        isGuest: true,
        status: 'fresh'
      }
      sessionStorage.setItem(SESSION_META_KEY, JSON.stringify(meta))

      // Purge legacy un-scoped storage keys so fresh visitors never see old address or cart
      LEGACY_KEYS.forEach((key) => {
        try {
          localStorage.removeItem(key)
        } catch (e) {}
      })

      // Clean default session data
      sessionStorage.setItem(`dv_${token}_cart`, JSON.stringify([]))
      sessionStorage.setItem(`dv_${token}_wishlist`, JSON.stringify([]))
      sessionStorage.removeItem(`dv_${token}_address`)
      sessionStorage.setItem(`dv_${token}_orders`, JSON.stringify([]))
    }

    this._sessionToken = token
    this._checkAuthToken()

    return this
  },

  getSessionToken() {
    if (!this._sessionToken) this.init()
    return this._sessionToken
  },

  _checkAuthToken() {
    try {
      const tokenDataRaw = localStorage.getItem(AUTH_KEY) || sessionStorage.getItem(AUTH_KEY)
      const userDataRaw = localStorage.getItem(USER_KEY) || sessionStorage.getItem(USER_KEY)

      if (tokenDataRaw && userDataRaw) {
        const tokenData = JSON.parse(tokenDataRaw)
        const userData = JSON.parse(userDataRaw)

        if (tokenData.expiresAt && Date.now() > tokenData.expiresAt) {
          this.logout(false)
        } else {
          this._authToken = tokenData.token
          this._user = userData
        }
      } else {
        this._authToken = null
        this._user = null
      }
    } catch (e) {
      this._authToken = null
      this._user = null
    }
  },

  getAuthToken() {
    if (!this._sessionToken) this.init()
    return this._authToken
  },

  getUser() {
    if (!this._sessionToken) this.init()
    return this._user
  },

  login(userData, ttlHours = 24 * 7) {
    const email = userData.email || 'user@dealvolt.in'
    const name = userData.name || email.split('@')[0]
    const token = generateAuthToken(email)
    const expiresAt = Date.now() + ttlHours * 60 * 60 * 1000

    const user = {
      id: 'usr_' + randomHex(6),
      name: name.charAt(0).toUpperCase() + name.slice(1),
      email,
      avatar: userData.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=2874f0&color=fff`,
      phone: userData.phone || '',
      loggedInAt: Date.now()
    }

    const tokenData = {
      token,
      userId: user.id,
      issuedAt: Date.now(),
      expiresAt
    }

    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(tokenData))
      localStorage.setItem(USER_KEY, JSON.stringify(user))
    } catch (e) {}

    this._authToken = token
    this._user = user

    return { user, token }
  },

  logout(reload = true) {
    try {
      localStorage.removeItem(AUTH_KEY)
      localStorage.removeItem(USER_KEY)
      sessionStorage.removeItem(AUTH_KEY)
      sessionStorage.removeItem(USER_KEY)
    } catch (e) {}

    this._authToken = null
    this._user = null

    const newToken = generateSessionToken()
    sessionStorage.setItem(SESSION_KEY, newToken)
    this._sessionToken = newToken

    sessionStorage.setItem(`dv_${newToken}_cart`, JSON.stringify([]))
    sessionStorage.setItem(`dv_${newToken}_wishlist`, JSON.stringify([]))
    sessionStorage.removeItem(`dv_${newToken}_address`)
    sessionStorage.setItem(`dv_${newToken}_orders`, JSON.stringify([]))

    if (reload && typeof window !== 'undefined') {
      window.location.reload()
    }
  },

  resetSession(reload = true) {
    const token = generateSessionToken()

    try {
      sessionStorage.clear()
      sessionStorage.setItem(SESSION_KEY, token)

      LEGACY_KEYS.forEach((key) => {
        try {
          localStorage.removeItem(key)
        } catch (e) {}
      })
      localStorage.removeItem(AUTH_KEY)
      localStorage.removeItem(USER_KEY)

      sessionStorage.setItem(`dv_${token}_cart`, JSON.stringify([]))
      sessionStorage.setItem(`dv_${token}_wishlist`, JSON.stringify([]))
      sessionStorage.removeItem(`dv_${token}_address`)
      sessionStorage.setItem(`dv_${token}_orders`, JSON.stringify([]))
    } catch (e) {}

    this._sessionToken = token
    this._authToken = null
    this._user = null

    if (reload && typeof window !== 'undefined') {
      window.location.reload()
    }
  },

  getCart() {
    const token = this.getSessionToken()
    try {
      const saved = sessionStorage.getItem(`dv_${token}_cart`)
      if (saved) return JSON.parse(saved)
    } catch (e) {}
    return []
  },

  saveCart(cart) {
    const token = this.getSessionToken()
    try {
      sessionStorage.setItem(`dv_${token}_cart`, JSON.stringify(cart || []))
    } catch (e) {}
  },

  getWishlist() {
    const token = this.getSessionToken()
    try {
      const saved = sessionStorage.getItem(`dv_${token}_wishlist`)
      if (saved) return JSON.parse(saved)
    } catch (e) {}
    return []
  },

  saveWishlist(list) {
    const token = this.getSessionToken()
    try {
      sessionStorage.setItem(`dv_${token}_wishlist`, JSON.stringify(list || []))
    } catch (e) {}
  },

  getAddress() {
    const token = this.getSessionToken()
    try {
      const saved = sessionStorage.getItem(`dv_${token}_address`)
      if (saved) return JSON.parse(saved)

      if (this._user && this._user.id) {
        const userAddr = localStorage.getItem(`dv_user_${this._user.id}_address`)
        if (userAddr) return JSON.parse(userAddr)
      }
    } catch (e) {}
    return null
  },

  saveAddress(address) {
    const token = this.getSessionToken()
    try {
      sessionStorage.setItem(`dv_${token}_address`, JSON.stringify(address))
      if (this._user && this._user.id) {
        localStorage.setItem(`dv_user_${this._user.id}_address`, JSON.stringify(address))
      }
    } catch (e) {}
  },

  getOrders() {
    const token = this.getSessionToken()
    try {
      if (this._user && this._user.id) {
        const savedUserOrders = localStorage.getItem(`dv_user_${this._user.id}_orders`)
        if (savedUserOrders) return JSON.parse(savedUserOrders)
      }
      const saved = sessionStorage.getItem(`dv_${token}_orders`)
      if (saved) return JSON.parse(saved)
    } catch (e) {}
    return []
  },

  addOrder(order) {
    const orders = this.getOrders()
    const updated = [order, ...orders]
    const token = this.getSessionToken()
    try {
      sessionStorage.setItem(`dv_${token}_orders`, JSON.stringify(updated))
      if (this._user && this._user.id) {
        localStorage.setItem(`dv_user_${this._user.id}_orders`, JSON.stringify(updated))
      }
    } catch (e) {}
    return updated
  }
}

// Auto init
sessionManager.init()
