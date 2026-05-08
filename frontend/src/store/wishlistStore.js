import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useWishlistStore = create(
  persist(
    (set, get) => ({
      items: [],
      isLoading: false,

      setItems: (items) => set({ items }),

      addItem: (item) => {
        const items = [...get().items]
        const existingIndex = items.findIndex((i) => i.product_id === item.product_id)

        if (existingIndex === -1) {
          items.push(item)
          set({ items })
        }
      },

      removeItem: (productId) => {
        const items = get().items.filter((item) => item.product_id !== productId)
        set({ items })
      },

      toggleItem: (product) => {
        const items = [...get().items]
        const existingIndex = items.findIndex((i) => i.product_id === product.id)

        if (existingIndex >= 0) {
          items.splice(existingIndex, 1)
        } else {
          items.push({ product_id: product.id, product })
        }

        set({ items })
        return existingIndex === -1
      },

      clearWishlist: () => set({ items: [] }),

      isInWishlist: (productId) => {
        return get().items.some((item) => item.product_id === productId)
      },

      getCount: () => get().items.length,

      setLoading: (isLoading) => set({ isLoading }),
    }),
    {
      name: 'wishlist-storage',
    }
  )
)
