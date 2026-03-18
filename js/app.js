// ═══════════════════════════════════════════════════════════
//  app.js — VISU v2: Pinia + filtros avanzados + favoritos
// ═══════════════════════════════════════════════════════════

import { getPhotos, searchPhotos, getPhoto, trackDownload, isConfigured } from './api.js'
import { categories, orientations, colors, sortOptions } from './data.js'
import { useFavoritesStore }   from './stores/favorites.js'
import { usePreferencesStore } from './stores/preferences.js'
import { AppHeader }           from './components/AppHeader.js'
import { PhotoCard }           from './components/PhotoCard.js'
import { PhotoModal }          from './components/PhotoModal.js'
import { FilterBar }           from './components/FilterBar.js'
import { FavoritesPanel }      from './components/FavoritesPanel.js'
import { ToastNotification }   from './components/ToastNotification.js'

const { createApp, ref, computed, watch, onMounted } = Vue
const { createPinia } = Pinia

// ─── APP ───────────────────────────────────────────────────
const app = createApp({
  setup() {
    // ─── STORES PINIA ────────────────────────────────────
    const favStore  = useFavoritesStore()
    const prefStore = usePreferencesStore()

    // ─── ESTADO LOCAL ────────────────────────────────────
    const photos         = ref([])
    const searchQuery    = ref('')
    const activeCategory = ref('')
    const currentPage    = ref(1)
    const totalResults   = ref(0)
    const hasMore        = ref(true)
    const loading        = ref(false)
    const loadingMore    = ref(false)
    const error          = ref('')
    const selectedPhoto  = ref(null)
    const modalOpen      = ref(false)
    const apiReady       = ref(isConfigured())
    const filtersOpen    = ref(false)
    const favPanelOpen   = ref(false)
    const toastMsg       = ref('')
    const toastVisible   = ref(false)
    const toastType      = ref('info')

    // ─── DATOS ESTÁTICOS ─────────────────────────────────
    const categoriesList  = ref(categories)
    const orientationList = ref(orientations)
    const colorList       = ref(colors)
    const sortOptionList  = ref(sortOptions)

    // ─── COMPUTED ────────────────────────────────────────
    const sectionTitle = computed(() => {
      if (searchQuery.value) return `Resultados para "${searchQuery.value}"`
      if (activeCategory.value) {
        const cat = categoriesList.value.find(c => c.value === activeCategory.value)
        return cat ? cat.label : 'Fotos'
      }
      return 'Fotos populares'
    })

    const isModalFav = computed(() => {
      return selectedPhoto.value ? favStore.isFavorite(selectedPhoto.value.id) : false
    })

    // ─── FILTROS → BUSCAR AUTOMÁTICAMENTE ────────────────
    function getSearchOptions() {
      return {
        page: currentPage.value,
        perPage: 20,
        orderBy: prefStore.sortBy,
        orientation: prefStore.orientation,
        color: prefStore.color
      }
    }

    // Watch: cuando cambian filtros, re-buscar
    watch(
      () => [prefStore.sortBy, prefStore.orientation, prefStore.color],
      () => {
        if (searchQuery.value || activeCategory.value) {
          const q = searchQuery.value || activeCategory.value
          performSearch(q, true)
        } else if (prefStore.sortBy !== 'relevant') {
          // Para fotos populares, el sortBy mapea a orderBy
          fetchPopular()
        }
      }
    )

    // ─── MÉTODOS: API ────────────────────────────────────
    async function fetchPopular() {
      loading.value = true
      error.value = ''
      try {
        const orderMap = { relevant: 'popular', latest: 'latest', popular: 'popular' }
        const data = await getPhotos(1, 20, orderMap[prefStore.sortBy] || 'popular')
        photos.value = data
        currentPage.value = 1
        hasMore.value = data.length >= 20
        totalResults.value = data.length
      } catch (e) {
        error.value = e.message
      } finally {
        loading.value = false
      }
    }

    async function performSearch(query, reset = true) {
      if (!query.trim()) return goHome()
      if (reset) {
        loading.value = true
        currentPage.value = 1
        photos.value = []
      }
      error.value = ''
      try {
        const opts = getSearchOptions()
        if (reset) opts.page = 1
        const data = await searchPhotos(query.trim(), opts)
        if (reset) {
          photos.value = data.results
        } else {
          photos.value = [...photos.value, ...data.results]
        }
        totalResults.value = data.total
        hasMore.value = currentPage.value < data.total_pages
      } catch (e) {
        error.value = e.message
      } finally {
        loading.value = false
      }
    }

    function handleSearch(query) {
      searchQuery.value = query.trim()
      activeCategory.value = ''
      performSearch(query, true)
    }

    function selectCategory(catValue) {
      if (activeCategory.value === catValue) {
        activeCategory.value = ''
        goHome()
        return
      }
      activeCategory.value = catValue
      searchQuery.value = catValue
      performSearch(catValue, true)
    }

    async function loadMore() {
      if (loadingMore.value || !hasMore.value) return
      loadingMore.value = true
      currentPage.value++
      try {
        if (searchQuery.value) {
          const opts = getSearchOptions()
          const data = await searchPhotos(searchQuery.value, opts)
          photos.value = [...photos.value, ...data.results]
          hasMore.value = currentPage.value < data.total_pages
        } else {
          const orderMap = { relevant: 'popular', latest: 'latest', popular: 'popular' }
          const newPhotos = await getPhotos(currentPage.value, 20, orderMap[prefStore.sortBy] || 'popular')
          photos.value = [...photos.value, ...newPhotos]
          hasMore.value = newPhotos.length >= 20
        }
        totalResults.value = photos.value.length
      } catch (e) {
        currentPage.value--
      } finally {
        loadingMore.value = false
      }
    }

    // ─── MÉTODOS: MODAL ──────────────────────────────────
    async function openModal(photo) {
      selectedPhoto.value = photo
      modalOpen.value = true
      document.body.style.overflow = 'hidden'
      try {
        const full = await getPhoto(photo.id)
        selectedPhoto.value = full
      } catch (e) {
        console.warn('No se pudieron cargar detalles:', e)
      }
    }

    function closeModal() {
      modalOpen.value = false
      document.body.style.overflow = ''
    }

    async function handleDownload(photo) {
      if (photo.links?.download_location) {
        await trackDownload(photo.links.download_location)
      }
    }

    // ─── MÉTODOS: FAVORITOS ──────────────────────────────
    function toggleFavorite(photo) {
      const added = favStore.toggle(photo)
      showToast(
        added ? `"${photo.user.name}" guardada en favoritos` : 'Eliminada de favoritos',
        added ? 'success' : 'info'
      )
    }

    function removeFavorite(photoId) {
      favStore.remove(photoId)
      showToast('Eliminada de favoritos', 'info')
    }

    function clearFavorites() {
      favStore.clearAll()
      showToast('Todos los favoritos eliminados', 'info')
    }

    // ─── MÉTODOS: FILTROS ────────────────────────────────
    function setSort(val)        { prefStore.setSort(val) }
    function setOrientation(val) { prefStore.setOrientation(val) }
    function setColor(val)       { prefStore.setColor(val) }
    function resetFilters()      { prefStore.resetFilters() }
    function toggleFilters()     { filtersOpen.value = !filtersOpen.value }

    // ─── MÉTODOS: NAVEGACIÓN ─────────────────────────────
    function goHome() {
      searchQuery.value = ''
      activeCategory.value = ''
      prefStore.resetFilters()
      fetchPopular()
    }

    function heroSearch(query) {
      if (query.trim()) handleSearch(query)
    }

    // ─── TOAST ───────────────────────────────────────────
    function showToast(msg, type = 'info') {
      toastMsg.value = msg
      toastType.value = type
      toastVisible.value = true
      setTimeout(() => { toastVisible.value = false }, 2600)
    }

    // ─── LIFECYCLE ───────────────────────────────────────
    onMounted(() => {
      if (apiReady.value) fetchPopular()
    })

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (modalOpen.value) closeModal()
        else if (favPanelOpen.value) favPanelOpen.value = false
      }
    })

    return {
      // Estado
      photos, searchQuery, activeCategory, currentPage,
      totalResults, hasMore, loading, loadingMore,
      error, selectedPhoto, modalOpen, apiReady,
      filtersOpen, favPanelOpen,
      toastMsg, toastVisible, toastType,
      // Datos
      categoriesList, orientationList, colorList, sortOptionList,
      // Computed
      sectionTitle, isModalFav,
      // Store refs
      favStore, prefStore,
      // Métodos
      handleSearch, selectCategory, loadMore,
      openModal, closeModal, handleDownload,
      toggleFavorite, removeFavorite, clearFavorites,
      setSort, setOrientation, setColor, resetFilters, toggleFilters,
      goHome, heroSearch, showToast,
    }
  }
})

// ─── PINIA ─────────────────────────────────────────────────
const pinia = createPinia()
app.use(pinia)

// ─── REGISTRO DE COMPONENTES ───────────────────────────────
app.component('app-header',         AppHeader)
app.component('photo-card',         PhotoCard)
app.component('photo-modal',        PhotoModal)
app.component('filter-bar',         FilterBar)
app.component('favorites-panel',    FavoritesPanel)
app.component('toast-notification', ToastNotification)

// ─── MONTAR ────────────────────────────────────────────────
app.mount('#app')
