// ═══════════════════════════════════════════════════════════
//  PhotoModal.js — Modal de detalle con favorito integrado
// ═══════════════════════════════════════════════════════════

export const PhotoModal = {
  name: 'PhotoModal',
  props: {
    photo:      { type: Object, default: null },
    open:       { type: Boolean, default: false },
    isFavorite: { type: Boolean, default: false }
  },
  emits: ['close', 'download', 'toggle-fav'],
  methods: {
    fmtNum(n) {
      if (!n) return '0'
      if (n >= 1e6) return (n / 1e6).toFixed(1) + 'M'
      if (n >= 1e3) return (n / 1e3).toFixed(1) + 'k'
      return n.toString()
    },
    fmtDate(d) {
      if (!d) return ''
      return new Date(d).toLocaleDateString('es-CO', { year: 'numeric', month: 'long', day: 'numeric' })
    }
  },
  template: `
    <div class="modal-overlay" :class="{ open: open && photo }" @click.self="$emit('close')">
      <div class="modal-content" v-if="photo">
        <div class="modal-img-wrap">
          <img :src="photo.urls.regular" :alt="photo.alt_description || 'Fotografía'" />
          <button class="modal-close" @click="$emit('close')">✕</button>
          <button
            class="modal-fav-btn"
            :class="{ active: isFavorite }"
            @click="$emit('toggle-fav', photo)"
          >♥ {{ isFavorite ? 'Guardada' : 'Guardar' }}</button>
        </div>

        <div class="modal-body">
          <div class="modal-user">
            <img class="modal-avatar" :src="photo.user.profile_image.medium || photo.user.profile_image.small" :alt="photo.user.name" />
            <div>
              <div class="modal-user-name">{{ photo.user.name }}</div>
              <div class="modal-user-handle">@{{ photo.user.username }}</div>
            </div>
          </div>

          <p class="modal-desc" v-if="photo.description || photo.alt_description">
            {{ photo.description || photo.alt_description }}
          </p>

          <div class="modal-stats">
            <div class="modal-stat">
              <span class="modal-stat-val">{{ fmtNum(photo.likes) }}</span>
              <span class="modal-stat-label">Likes</span>
            </div>
            <div class="modal-stat">
              <span class="modal-stat-val">{{ photo.width }}×{{ photo.height }}</span>
              <span class="modal-stat-label">Resolución</span>
            </div>
            <div class="modal-stat" v-if="photo.views">
              <span class="modal-stat-val">{{ fmtNum(photo.views) }}</span>
              <span class="modal-stat-label">Vistas</span>
            </div>
            <div class="modal-stat" v-if="photo.downloads">
              <span class="modal-stat-val">{{ fmtNum(photo.downloads) }}</span>
              <span class="modal-stat-label">Descargas</span>
            </div>
          </div>

          <div class="modal-tags" v-if="photo.tags && photo.tags.length">
            <span class="modal-tag" v-for="t in photo.tags.slice(0,8)" :key="t.title">{{ t.title }}</span>
          </div>

          <div class="modal-actions">
            <a class="modal-btn modal-btn-primary" :href="photo.links.download + '?force=true'" target="_blank" rel="noopener" @click="$emit('download', photo)">
              ↓ Descargar
            </a>
            <a class="modal-btn modal-btn-secondary" :href="photo.links.html" target="_blank" rel="noopener">
              Ver en Unsplash
            </a>
          </div>
        </div>
      </div>
    </div>
  `
}
