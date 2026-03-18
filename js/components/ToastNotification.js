// ═══════════════════════════════════════════════════════════
//  ToastNotification.js — Notificación flotante reutilizable
// ═══════════════════════════════════════════════════════════

export const ToastNotification = {
  name: 'ToastNotification',
  props: {
    message: { type: String, default: '' },
    visible: { type: Boolean, default: false },
    type:    { type: String, default: 'info' }   // info | success | error
  },
  template: `
    <div class="toast" :class="[ type, { show: visible } ]">
      <span class="toast-icon" v-if="type === 'success'">✓</span>
      <span class="toast-icon" v-else-if="type === 'error'">✕</span>
      <span class="toast-icon" v-else>ℹ</span>
      {{ message }}
    </div>
  `
}
