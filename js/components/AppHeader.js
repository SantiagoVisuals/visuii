// AppHeader.js — Header con logo, buscador y acceso a favoritos

export const AppHeader = {
  name: 'AppHeader',
  props: {
    totalPhotos:    { type: Number, default: 0 },
    searchQuery:    { type: String, default: '' },
    favoritesCount: { type: Number, default: 0 }
  },
  emits: ['search', 'home', 'toggle-favorites'],
  data() {
    return { localQuery: this.searchQuery }
  },
  watch: {
    searchQuery(val) { this.localQuery = val }
  },
  methods: {
    handleSearch() {
      const q = this.localQuery.trim()
      if (q) this.$emit('search', q)
    }
  },
  template: `
    <header class="app-header">
      <div class="header-logo" @click="$emit('home')">VIS<span>U</span></div>

      <div class="header-search">
        <span class="header-search-icon">⌕</span>
        <input
          type="text"
          v-model="localQuery"
          placeholder="Buscar fotografías…"
          @keydown.enter="handleSearch"
        />
      </div>

      <div class="header-actions">
        <button class="header-fav-btn" @click="$emit('toggle-favorites')">
          ♥
          <span class="header-fav-badge" v-if="favoritesCount > 0">{{ favoritesCount }}</span>
        </button>
        <span class="header-stat">
          <strong>{{ totalPhotos }}</strong> fotos
        </span>
      </div>
    </header>
  `
}