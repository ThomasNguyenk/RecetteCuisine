<template>
  <div class="container">
    <section class="hero">
      <h1>Explorez les saveurs du monde 🌍</h1>
      <p>{{ Object.keys(store.recipesByCountry).length }} pays · {{ totalRecipes }} recettes</p>
    </section>

    <div class="controls-bar card">
      <div class="search-row">
        <input
            v-model="store.search"
            @input="debouncedFetch"
            placeholder="Rechercher une recette, un ingrédient, un pays…"
        />
        <button class="btn btn-primary" @click="store.fetchRecipes">🔍</button>
      </div>
      <div class="filters-row">
        <div class="categories">
          <button
              class="btn btn-sm btn-ghost"
              :class="{ active: store.selectedCategory === '' }"
              @click="setCategory('')"
          >Toutes</button>
          <button
              v-for="cat in store.categories" :key="cat"
              class="btn btn-sm btn-ghost"
              :class="{ active: store.selectedCategory === cat }"
              @click="setCategory(cat)"
          >{{ cat }}</button>
        </div>
        <div class="people-control">
          <span>👥</span>
          <button class="btn btn-sm btn-ghost" @click="store.peopleCount = Math.max(1, store.peopleCount - 1)">−</button>
          <span class="people-count">{{ store.peopleCount }}</span>
          <button class="btn btn-sm btn-ghost" @click="store.peopleCount++">+</button>
          <span>pers.</span>
        </div>
      </div>
    </div>

    <UnitConverter />

    <div v-if="store.loading" class="skeletons">
      <div v-for="i in 3" :key="i" class="skeleton" style="height:200px;margin-bottom:20px;" />
    </div>

    <div v-else-if="store.error" class="error-banner">{{ store.error }}</div>

    <template v-else>
      <CountrySection
          v-for="(recipes, country) in store.recipesByCountry"
          :key="country"
          :country="country"
          :recipes="recipes"
      />
      <div v-if="!Object.keys(store.recipesByCountry).length" class="empty-state">
        <p>😕 Aucune recette ne correspond à votre recherche.</p>
        <button class="btn btn-primary" @click="reset">Réinitialiser</button>
      </div>
    </template>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { useRecipesStore } from '../stores/recipes.js'
import CountrySection from '../components/CountrySection.vue'
import UnitConverter from '../components/UnitConverter.vue'

const store = useRecipesStore()

const totalRecipes = computed(() =>
    Object.values(store.recipesByCountry).reduce((s, r) => s + r.length, 0)
)

let debounceTimer
function debouncedFetch() {
  clearTimeout(debounceTimer)
  debounceTimer = setTimeout(() => store.fetchRecipes(), 350)
}

function setCategory(cat) {
  store.selectedCategory = cat
  store.fetchRecipes()
}

function reset() {
  store.search = ''
  store.selectedCategory = ''
  store.fetchRecipes()
}

onMounted(() => store.fetchRecipes())
</script>

<style scoped>
.hero { text-align: center; padding: 32px 0 24px; }
.hero h1 { font-size: clamp(22px, 4vw, 36px); font-weight: 700; margin-bottom: 8px; }
.hero p { color: var(--text-muted); }

.controls-bar { padding: 16px 20px; margin-bottom: 24px; display: flex; flex-direction: column; gap: 14px; }
.search-row { display: flex; gap: 10px; }
.filters-row { display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px; }
.categories { display: flex; flex-wrap: wrap; gap: 6px; }
.people-control { display: flex; align-items: center; gap: 8px; font-weight: 500; }
.people-count { min-width: 28px; text-align: center; font-weight: 700; font-size: 16px; }

.error-banner {
  background: #fee; border: 1px solid var(--danger);
  color: var(--danger); padding: 14px 20px;
  border-radius: var(--radius-sm); margin-bottom: 20px;
}
.empty-state {
  text-align: center; padding: 60px 20px;
  color: var(--text-muted); display: flex;
  flex-direction: column; align-items: center; gap: 16px;
}
</style>