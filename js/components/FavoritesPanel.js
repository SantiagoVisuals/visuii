// ═══════════════════════════════════════════════════════════
//  FavoritesPanel.js — Panel lateral de fotos favoritas
//  Con grid de miniaturas y opción de eliminar
// ═══════════════════════════════════════════════════════════

export const FavoritesPanel = {
  name: 'FavoritesPanel',
  props: {
    open:       { type: Boolean, default: false },
    favorites:  { type: Array, default: () => [] },
    totalLikes: { type: Number, default: 0 }
  },
  emits: ['close', 'select', 'remove', 'clear'],
  template: `
    <div class="fav-overlay" :class="{ open: open }" @click="$emit('close')"></div>
    <div class="fav-panel" :class="{ open: open }">
      <div class="fav-header">
        <div>
          <span class="fav-title">♥ Favoritos</span>
          <span class="fav-count">{{ favorites.length }} fotos</span>
        </div>
        <button class="fav-close" @click="$emit('close')">✕</button>
      </div>

      <!-- Vacío -->
      <div class="fav-empty" v-if="favorites.length === 0">
        <div class="fav-empty-icon">♥</div>
        <div class="fav-empty-title">Sin favoritos aún</div>
        <div class="fav-empty-sub">Haz click en ♥ en cualquier foto para guardarla aquí.</div>
      </div>

      <!-- Stats rápidas -->
      <div class="fav-stats" v-if="favorites.length > 0">
        <div class="fav-stat">
          <strong>{{ favorites.length }}</strong> guardadas
        </div>
        <div class="fav-stat">
          <strong>{{ totalLikes.toLocaleString('es-CO') }}</strong> likes totales
        </div>
      </div>

      <!-- Grid de favoritos -->
      <div class="fav-grid" v-if="favorites.length > 0">
        <div
          class="fav-item"
          v-for="fav in favorites"
          :key="fav.id"
          @click="$emit('select', fav)"
        >
          <img :src="fav.urls.small" :alt="fav.alt_description || 'Favorita'" loading="lazy" />
          <button class="fav-item-remove" @click.stop="$emit('remove', fav.id)" title="Eliminar">✕</button>
          <div class="fav-item-info">
            <span>{{ fav.user.name }}</span>
          </div>
        </div>
      </div>

      <!-- Limpiar todo -->
      <div class="fav-footer" v-if="favorites.length > 0">
        <button class="fav-clear-btn" @click="$emit('clear')">Limpiar todos los favoritos</button>
      </div>
    </div>
  `
}
