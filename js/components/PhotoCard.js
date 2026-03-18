// ═══════════════════════════════════════════════════════════
//  PhotoCard.js — Tarjeta de foto con botón de favorito
// ═══════════════════════════════════════════════════════════

export const PhotoCard = {
  name: 'PhotoCard',
  props: {
    photo:      { type: Object, required: true },
    isFavorite: { type: Boolean, default: false }
  },
  emits: ['select', 'toggle-fav'],
  methods: {
    formatNum(n) {
      return n >= 1000 ? (n / 1000).toFixed(1) + 'k' : n
    }
  },
  template: `
    <div class="photo-card" @click="$emit('select', photo)">
      <img
        :src="photo.urls.small"
        :alt="photo.alt_description || 'Fotografía'"
        loading="lazy"
        :style="{ aspectRatio: photo.width / photo.height }"
      />
      <!-- Botón favorito -->
      <button
        class="photo-fav-btn"
        :class="{ active: isFavorite }"
        @click.stop="$emit('toggle-fav', photo)"
        :title="isFavorite ? 'Quitar de favoritos' : 'Agregar a favoritos'"
      >♥</button>

      <div class="photo-card-overlay">
        <div class="photo-card-user">
          <img class="photo-card-avatar"
               :src="photo.user.profile_image.small"
               :alt="photo.user.name" />
          <span class="photo-card-name">{{ photo.user.name }}</span>
        </div>
        <div class="photo-card-meta">
          <span>♥ {{ formatNum(photo.likes) }}</span>
          <span v-if="photo.width && photo.height">{{ photo.width }}×{{ photo.height }}</span>
        </div>
      </div>
    </div>
  `
}
