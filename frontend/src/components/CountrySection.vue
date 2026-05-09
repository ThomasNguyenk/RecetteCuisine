<template>
  <section class="country-section">
    <div class="country-header">
      <img :src="flagUrl" :alt="country" class="flag" loading="lazy" />
      <h2>{{ country }}</h2>
      <span class="badge">{{ recipes.length }} recette{{ recipes.length > 1 ? 's' : '' }}</span>
    </div>
    <div class="recipes-list">
      <RecipeCard v-for="recipe in recipes" :key="recipe.id" :recipe="recipe" :country="country" />
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import RecipeCard from './RecipeCard.vue'

const props = defineProps({ country: String, recipes: Array })

const FLAGS = {
  France: 'fr', Italie: 'it', Espagne: 'es', Japon: 'jp',
  'Thaïlande': 'th', Inde: 'in', Mexique: 'mx', Maroc: 'ma',
  Liban: 'lb', 'Grèce': 'gr', Chine: 'cn', Vietnam: 'vn',
  'États-Unis': 'us', 'Brésil': 'br', 'Éthiopie': 'et',
  'Sénégal': 'sn', Mali: 'ml', 'Corée du Sud': 'kr', 'Indonésie': 'id'
}

const flagUrl = computed(() =>
    FLAGS[props.country] ? `https://flagcdn.com/w40/${FLAGS[props.country]}.png` : ''
)
</script>

<style scoped>
.country-section { margin-bottom: 48px; }
.country-header { display: flex; align-items: center; gap: 12px; margin-bottom: 20px; padding-bottom: 12px; border-bottom: 2px solid var(--primary); }
.country-header h2 { font-size: 22px; font-weight: 700; }
.flag { width: 36px; height: 24px; object-fit: cover; border-radius: 2px; border: 1px solid var(--border); }
.recipes-list { display: flex; flex-direction: column; gap: 20px; }
</style>