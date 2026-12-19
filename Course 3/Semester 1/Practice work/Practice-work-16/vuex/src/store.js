import { createStore } from 'vuex'
import { goods } from './goods.js'

export default createStore({
  state: {
    goods: goods,
    cart: {
      items: []
    }
  },
  getters: {
    totalCount(state) {
      return state.cart.items.reduce((sum, item) => sum + item.cnt, 0)
    },
    inCart: (state) => (id) => {
      return state.cart.items.some(item => item.id === id)
    },
    totalPrice(state) {
      return state.cart.items.reduce((sum, cartItem) => {
        const product = state.goods.find(g => g.id === cartItem.id)
        return sum + (product ? product.price * cartItem.cnt : 0)
      }, 0)
    },
    cartProducts(state) {
      return state.cart.items.map(cartItem => {
        const product = state.goods.find(g => g.id === cartItem.id)
        return {
          ...product,
          cnt: cartItem.cnt
        }
      })
    },
    getProductById: (state) => (id) => {
      return state.goods.find(g => g.id === Number(id))
    }
  },
  mutations: {
    addToCart(state, id) {
      const existing = state.cart.items.find(item => item.id === id)
      if (existing) {
        existing.cnt++
      } else {
        state.cart.items.push({ id, cnt: 1 })
      }
    },
    removeFromCart(state, id) {
      state.cart.items = state.cart.items.filter(item => item.id !== id)
    },
    changeCount(state, { id, cnt }) {
      const item = state.cart.items.find(i => i.id === id)
      if (item && cnt > 0) {
        item.cnt = cnt
      }
    },
    clearCart(state) {
      state.cart.items = []
    }
  },
  actions: {
    addToCart({ commit }, id) {
      commit('addToCart', id)
    },
    removeFromCart({ commit }, id) {
      commit('removeFromCart', id)
    },
    changeCount({ commit }, payload) {
      commit('changeCount', payload)
    },
    clearCart({ commit }) {
      commit('clearCart')
    }
  }
})