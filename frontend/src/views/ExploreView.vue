<template>
  <div class="container">
    <section class="hero">
      <h1>Explorer les recettes du monde 🍽️</h1>
      <p>Recherchez parmi des milliers de recettes via TheMealDB</p>
    </section>

    <div class="search-bar card">
      <input
          v-model="query"
          @keyup.enter="search"
          placeholder="Pâtes, poulet, sushi…"
      />
      <button class="btn btn-primary" @click="search" :disabled="loading">
        {{ loading ? '…' : '🔍 Rechercher' }}
      </button>
    </div>

    <div class="tabs">
      <button class="btn btn-ghost" :class="{ active: !showFavorites }" @click="showFavorites = false">
        Résultats ({{ recipes.length }})
      </button>
      <button class="btn btn-ghost" :class="{ active: showFavorites }" @click="showFavorites = true">
        ❤️ Favoris ({{ favorites.length }})
      </button>
    </div>

    <div v-if="error" class="error-banner">{{ error }}</div>

    <div v-if="loading" class="api-grid">
      <div v-for="i in 6" :key="i" class="skeleton api-card-skeleton" />
    </div>

    <div v-else class="api-grid">
      <ApiRecipeCard
          v-for="recipe in displayed" :key="recipe.idMeal"
          :recipe="recipe"
          :is-favorite="isFavorite(recipe)"
          @toggle-favorite="toggleFavorite"
          @view-details="selectedRecipe = recipe"
      />
    </div>

    <div v-if="!loading && !displayed.length" class="empty-state">
      <p>{{ showFavorites ? '❤️ Aucun favori pour le moment.' : '🔍 Recherchez une recette pour commencer.' }}</p>
    </div>

    <Teleport to="body">
      <RecipeModal
          v-if="selectedRecipe"
          :recipe="selectedRecipe"
          :is-favorite="isFavorite(selectedRecipe)"
          @close="selectedRecipe = null"
          @toggle-favorite="toggleFavorite"
      />
    </Teleport>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import axios from 'axios'
import ApiRecipeCard from '../components/ApiRecipeCard.vue'
import RecipeModal from '../components/RecipeModal.vue'

const query = ref('')
const recipes = ref([])
const loading = ref(false)
const error = ref(null)
const showFavorites = ref(false)
const selectedRecipe = ref(null)
const favorites = ref(JSON.parse(localStorage.getItem('mealdb-favorites') || '[]'))

const displayed = computed(() => showFavorites.value ? favorites.value : recipes.value)

async function search() {
  if (!query.value.trim()) return
  loading.value = true; error.value = null
  try {
    const { data } = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${encodeURIComponent(query.value)}`
    )
    recipes.value = data.meals || []
    if (!recipes.value.length) error.value = 'Aucune recette trouvée.'
  } catch {
    error.value = 'Erreur lors de la recherche. Vérifiez votre connexion.'
  } finally {
    loading.value = false
  }
}

function isFavorite(recipe) {
  return favorites.value.some(f => f.idMeal === recipe.idMeal)
}

function toggleFavorite(recipe) {
  const idx = favorites.value.findIndex(f => f.idMeal === recipe.idMeal)
  if (idx >= 0) favorites.value.splice(idx, 1)
  else favorites.value.push(recipe)
  localStorage.setItem('mealdb-favorites', JSON.stringify(favorites.value))
}
</script>

<style scoped>
.hero { text-align: center; padding: 32px 0 24px; }
.hero h1 { font-size: clamp(20px, 3.5vw, 32px); font-weight: 700; margin-bottom: 8px; }
.hero p { color: var(--text-muted); }
.search-bar { display: flex; gap: 10px; padding: 16px 20px; margin-bottom: 24px; }
.tabs { display: flex; gap: 8px; margin-bottom: 24px; }
.api-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 20px; }
.api-card-skeleton { height: 300px; border-radius: var(--radius); }
.error-banner { background: #fee; border: 1px solid var(--danger); color: var(--danger); padding: 12px 16px; border-radius: var(--radius-sm); margin-bottom: 20px; }
.empty-state { text-align: center; padding: 60px 20px; color: var(--text-muted); }
</style>