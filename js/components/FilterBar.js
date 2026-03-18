// ═══════════════════════════════════════════════════════════
//  FilterBar.js — Barra de filtros avanzados
//  Ordenamiento, orientación y color con indicador de activos
// ═══════════════════════════════════════════════════════════

export const FilterBar = {
  name: 'FilterBar',
  props: {
    sortOptions:   { type: Array, default: () => [] },
    orientations:  { type: Array, default: () => [] },
    colors:        { type: Array, default: () => [] },
    currentSort:   { type: String, default: 'relevant' },
    currentOrient: { type: String, default: '' },
    currentColor:  { type: String, default: '' },
    activeCount:   { type: Number, default: 0 },
    visible:       { type: Boolean, default: false }
  },
  emits: ['update:sort', 'update:orientation', 'update:color', 'reset', 'toggle'],
  template: `
    <div class="filter-bar-wrap">
      <!-- Toggle button -->
      <button class="filter-toggle" @click="$emit('toggle')">
        <span>⚙ Filtros</span>
        <span class="filter-badge" v-if="activeCount > 0">{{ activeCount }}</span>
      </button>

      <!-- Panel expandible -->
      <div class="filter-panel" :class="{ open: visible }">
        <!-- Ordenar -->
        <div class="filter-group">
          <span class="filter-label">Ordenar por</span>
          <div class="filter-chips">
            <button
              v-for="opt in sortOptions" :key="opt.value"
              class="filter-chip"
              :class="{ active: currentSort === opt.value }"
              @click="$emit('update:sort', opt.value)"
            >{{ opt.label }}</button>
          </div>
        </div>

        <!-- Orientación -->
        <div class="filter-group">
          <span class="filter-label">Orientación</span>
          <div class="filter-chips">
            <button
              v-for="opt in orientations" :key="opt.value"
              class="filter-chip"
              :class="{ active: currentOrient === opt.value }"
              @click="$emit('update:orientation', opt.value)"
            >{{ opt.label }}</button>
          </div>
        </div>

        <!-- Color -->
        <div class="filter-group">
          <span class="filter-label">Color</span>
          <div class="filter-chips">
            <button
              v-for="c in colors" :key="c.value"
              class="filter-chip color-chip"
              :class="{ active: currentColor === c.value }"
              @click="$emit('update:color', c.value)"
            >
              <span class="color-swatch" :style="{ background: c.swatch }"></span>
              {{ c.label }}
            </button>
          </div>
        </div>

        <!-- Reset -->
        <button class="filter-reset" v-if="activeCount > 0" @click="$emit('reset')">
          ✕ Limpiar filtros
        </button>
      </div>
    </div>
  `
}
