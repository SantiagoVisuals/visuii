// ═══════════════════════════════════════════════════════════
//  stores/preferences.js — Store Pinia para preferencias
//  Guarda layout, ordenamiento y filtros del usuario
// ═══════════════════════════════════════════════════════════

const { defineStore } = Pinia

const STORAGE_KEY = 'visu_preferences'

const defaults = {
  layout: 'masonry',        // masonry | grid
  photosPerPage: 20,        // 10 | 20 | 30
  sortBy: 'relevant',       // relevant | latest | popular
  orientation: '',           // '' | landscape | portrait | squarish
  color: '',                 // '' | black_and_white | black | white | ...
  showWelcome: true,         // mostrar hero en inicio
}

function loadPrefs() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved ? { ...defaults, ...JSON.parse(saved) } : { ...defaults }
  } catch {
    return { ...defaults }
  }
}

function savePrefs(prefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs))
  } catch (e) {
    console.warn('No se pudo guardar preferencias:', e)
  }
}

export const usePreferencesStore = defineStore('preferences', {
  state: () => loadPrefs(),

  getters: {
    activeFiltersCount: (state) => {
      let count = 0
      if (state.orientation) count++
      if (state.color) count++
      if (state.sortBy !== 'relevant') count++
      return count
    },

    hasActiveFilters: (state) => {
      return !!(state.orientation || state.color || state.sortBy !== 'relevant')
    }
  },

  actions: {
    setSort(value) {
      this.sortBy = value
      savePrefs(this.$state)
    },
    setOrientation(value) {
      this.orientation = value
      savePrefs(this.$state)
    },
    setColor(value) {
      this.color = value
      savePrefs(this.$state)
    },
    setLayout(value) {
      this.layout = value
      savePrefs(this.$state)
    },
    dismissWelcome() {
      this.showWelcome = false
      savePrefs(this.$state)
    },
    resetFilters() {
      this.sortBy = 'relevant'
      this.orientation = ''
      this.color = ''
      savePrefs(this.$state)
    },
    resetAll() {
      Object.assign(this, { ...defaults })
      savePrefs(this.$state)
    }
  }
})
