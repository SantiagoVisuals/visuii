// ═══════════════════════════════════════════════════════════
//  stores/favorites.js — Store Pinia para favoritos
//  Persiste en localStorage automáticamente
// ═══════════════════════════════════════════════════════════

const { defineStore } = Pinia

const STORAGE_KEY = 'visu_favorites'

/**
 * Carga favoritos desde localStorage
 */
function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

/**
 * Guarda favoritos en localStorage
 */
function saveToStorage(favorites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites))
  } catch (e) {
    console.warn('No se pudo guardar en localStorage:', e)
  }
}

export const useFavoritesStore = defineStore('favorites', {
  // ─── ESTADO ──────────────────────────────────────────
  state: () => ({
    items: loadFromStorage()
  }),

  // ─── GETTERS ─────────────────────────────────────────
  getters: {
    count: (state) => state.items.length,

    isFavorite: (state) => (photoId) => {
      return state.items.some(item => item.id === photoId)
    },

    totalLikes: (state) => {
      return state.items.reduce((sum, item) => sum + (item.likes || 0), 0)
    }
  },

  // ─── ACCIONES ────────────────────────────────────────
  actions: {
    /**
     * Agrega o quita una foto de favoritos (toggle)
     * @param {Object} photo - Datos de la foto
     * @returns {boolean} true si se agregó, false si se quitó
     */
    toggle(photo) {
      const index = this.items.findIndex(item => item.id === photo.id)
      if (index >= 0) {
        this.items.splice(index, 1)
        saveToStorage(this.items)
        return false
      } else {
        this.items.push({
          id: photo.id,
          urls: { small: photo.urls.small, regular: photo.urls.regular },
          alt_description: photo.alt_description,
          likes: photo.likes,
          width: photo.width,
          height: photo.height,
          user: {
            name: photo.user.name,
            username: photo.user.username,
            profile_image: { small: photo.user.profile_image.small }
          },
          links: photo.links,
          savedAt: Date.now()
        })
        saveToStorage(this.items)
        return true
      }
    },

    /**
     * Elimina un favorito por ID
     */
    remove(photoId) {
      this.items = this.items.filter(item => item.id !== photoId)
      saveToStorage(this.items)
    },

    /**
     * Limpia todos los favoritos
     */
    clearAll() {
      this.items = []
      saveToStorage(this.items)
    }
  }
})
