<template>
  <article class="card recipe-card">
    <div class="recipe-body">
      <div class="recipe-info">
        <div class="recipe-header">
          <h3>{{ recipe.name }}</h3>
          <span class="badge">{{ recipe.category }}</span>
        </div>
        <div class="recipe-meta">
          <span v-if="recipe.cookingTime">⏱ {{ recipe.cookingTime }}</span>
          <span v-if="recipe.temperature">🌡 {{ recipe.temperature }}</span>
          <span>👥 {{ store.peopleCount }} pers.</span>
        </div>
        <p class="recipe-description">{{ recipe.description }}</p>
        <div class="ingredients">
          <h4>Ingrédients</h4>
          <ul class="ingredients-grid">
            <li v-for="(ing, i) in recipe.ingredients" :key="i" class="ingredient-item">
              <span class="qty">{{ store.calculateQty(ing, recipe.servings || 4) }}</span>
              <span>{{ store.getIngredientName(ing) }}</span>
            </li>
          </ul>
        </div>
      </div>
      <div v-if="recipe.image" class="recipe-img-wrap">
        <img :src="recipe.image" :alt="recipe.name" class="recipe-img" loading="lazy" />
      </div>
    </div>
    <ReviewSection :recipe-id="recipe.id" :recipe-name="recipe.name" />
  </article>
</template>

<script setup>
import { useRecipesStore } from '../stores/recipes.js'
import ReviewSection from './ReviewSection.vue'

defineProps({ recipe: Object, country: String })
const store = useRecipesStore()
</script>

<style scoped>
.recipe-card { padding: 24px; }
.recipe-body { display: flex; gap: 24px; }
.recipe-info { flex: 1; min-width: 0; }
.recipe-header { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; margin-bottom: 10px; }
.recipe-header h3 { font-size: 20px; font-weight: 700; }
.recipe-meta { display: flex; flex-wrap: wrap; gap: 14px; margin-bottom: 12px; font-size: 13px; color: var(--text-muted); }
.recipe-description { color: var(--text-muted); font-size: 14px; line-height: 1.6; margin-bottom: 16px; }
.ingredients h4 { font-weight: 600; margin-bottom: 10px; }
.ingredients-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; list-style: none; }
.ingredient-item { display: flex; align-items: center; gap: 8px; padding: 7px 10px; background: color-mix(in srgb, var(--primary) 8%, var(--bg)); border-radius: var(--radius-sm); font-size: 13px; }
.qty { font-weight: 700; color: var(--primary); min-width: fit-content; }
.recipe-img-wrap { flex: 0 0 220px; }
.recipe-img { width: 100%; height: 170px; object-fit: cover; border-radius: var(--radius-sm); border: 1px solid var(--border); }

@media (max-width: 640px) {
  .recipe-body { flex-direction: column-reverse; }
  .recipe-img-wrap { flex: none; }
  .recipe-img { height: 180px; }
  .ingredients-grid { grid-template-columns: 1fr; }
}
</style>