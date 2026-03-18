// ═══════════════════════════════════════════════════════════
//  data.js — Datos estáticos: categorías, filtros, opciones
// ═══════════════════════════════════════════════════════════

export const categories = [
  { value: 'nature',       label: 'Naturaleza',   icon: '🌿' },
  { value: 'architecture', label: 'Arquitectura', icon: '🏛️' },
  { value: 'street',       label: 'Street',       icon: '🚶' },
  { value: 'portrait',     label: 'Retratos',     icon: '👤' },
  { value: 'travel',       label: 'Viajes',       icon: '✈️' },
  { value: 'minimal',      label: 'Minimal',      icon: '◻️' },
  { value: 'abstract',     label: 'Abstracto',    icon: '🎨' },
  { value: 'night',        label: 'Nocturna',     icon: '🌙' },
  { value: 'ocean',        label: 'Océano',       icon: '🌊' },
  { value: 'urban',        label: 'Urbano',       icon: '🌆' },
]

export const orientations = [
  { value: '',           label: 'Todas' },
  { value: 'landscape',  label: 'Horizontal' },
  { value: 'portrait',   label: 'Vertical' },
  { value: 'squarish',   label: 'Cuadrada' },
]

export const colors = [
  { value: '',                label: 'Todos',    swatch: 'linear-gradient(135deg, #ff6b6b, #a0c4ff, #51cf66)' },
  { value: 'black_and_white', label: 'B&N',      swatch: 'linear-gradient(135deg, #000, #fff)' },
  { value: 'black',           label: 'Negro',    swatch: '#111' },
  { value: 'white',           label: 'Blanco',   swatch: '#eee' },
  { value: 'yellow',          label: 'Amarillo', swatch: '#ffd43b' },
  { value: 'orange',          label: 'Naranja',  swatch: '#ff922b' },
  { value: 'red',             label: 'Rojo',     swatch: '#ff6b6b' },
  { value: 'purple',          label: 'Púrpura',  swatch: '#b197fc' },
  { value: 'blue',            label: 'Azul',     swatch: '#74c0fc' },
  { value: 'green',           label: 'Verde',    swatch: '#51cf66' },
  { value: 'teal',            label: 'Teal',     swatch: '#38d9a9' },
]

export const sortOptions = [
  { value: 'relevant', label: 'Relevancia' },
  { value: 'latest',   label: 'Más recientes' },
  { value: 'popular',  label: 'Más populares' },
]
