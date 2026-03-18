// ═══════════════════════════════════════════════════════════
//  api.js — Módulo de conexión con la API de Unsplash
//  Soporta filtros de orientación, color y ordenamiento
// ═══════════════════════════════════════════════════════════

const ACCESS_KEY = 'EdOdHPxm51Pp1mrURSns62gXY8Grvgv4cMvoclWb01U'

const BASE_URL = 'https://api.unsplash.com'
const headers  = { 'Authorization': `Client-ID ${ACCESS_KEY}` }

/**
 * Obtiene fotos populares/editoriales
 * @param {number} page
 * @param {number} perPage
 * @param {string} orderBy - latest | oldest | popular
 */
export async function getPhotos(page = 1, perPage = 20, orderBy = 'popular') {
  const res = await fetch(
    `${BASE_URL}/photos?page=${page}&per_page=${perPage}&order_by=${orderBy}`,
    { headers }
  )
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`)
  return res.json()
}

/**
 * Busca fotos con filtros avanzados
 * @param {string} query
 * @param {Object} options - { page, perPage, orderBy, orientation, color }
 */
export async function searchPhotos(query, options = {}) {
  const {
    page = 1,
    perPage = 20,
    orderBy = 'relevant',
    orientation = '',
    color = ''
  } = options

  let url = `${BASE_URL}/search/photos?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}&order_by=${orderBy}`

  if (orientation) url += `&orientation=${orientation}`
  if (color) url += `&color=${color}`

  const res = await fetch(url, { headers })
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`)
  return res.json()
}

/**
 * Obtiene detalles completos de una foto
 */
export async function getPhoto(id) {
  const res = await fetch(`${BASE_URL}/photos/${id}`, { headers })
  if (!res.ok) throw new Error(`Error ${res.status}: ${res.statusText}`)
  return res.json()
}

/**
 * Registra descarga (requerido por Unsplash)
 */
export async function trackDownload(downloadUrl) {
  try { await fetch(downloadUrl, { headers }) }
  catch (e) { console.warn('No se pudo registrar descarga:', e) }
}

/**
 * Verifica si la API key está configurada
 */
export function isConfigured() {
  return ACCESS_KEY !== 'TU_ACCESS_KEY_AQUI' && ACCESS_KEY.length > 10
}
