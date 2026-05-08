import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      total: 0,
      itemsCount: 0,
      isLoading: false,

      setItems: (items) => {
        const total = items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
        const itemsCount = items.reduce((count, item) => count + item.quantity, 0)
        set({ items, total, itemsCount })
      },

      addItem: (item) => {
        const items = [...get().items]
        const existingIndex = items.findIndex(
          (i) => i.product_id === item.product_id && i.variant_id === item.variant_id
        )

        if (existingIndex >= 0) {
          items[existingIndex].quantity += item.quantity
        } else {
          items.push(item)
        }

        get().setItems(items)
      },

      removeItem: (productId, variantId = null) => {
        const items = get().items.filter(
          (item) => !(item.product_id === productId && item.variant_id === variantId)
        )
        get().setItems(items)
      },

      updateQuantity: (productId, quantity, variantId = null) => {
        const items = get().items.map((item) => {
          if (item.product_id === productId && item.variant_id === variantId) {
            return { ...item, quantity }
          }
          return item
        }).filter((item) => item.quantity > 0)

        get().setItems(items)
      },

      clearCart: () => set({ items: [], total: 0, itemsCount: 0 }),

      getItemCount: () => get().itemsCount,
      
      getTotal: () => get().total,

      isInCart: (productId, variantId = null) => {
        return get().items.some(
          (item) => item.product_id === productId && item.variant_id === variantId
        )
      },

      getItemQuantity: (productId, variantId = null) => {
        const item = get().items.find(
          (item) => item.product_id === productId && item.variant_id === variantId
        )
        return item ? item.quantity : 0
      },

      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'cart-storage',
    }
  )
)
