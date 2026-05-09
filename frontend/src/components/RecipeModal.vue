<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-box card">
      <button class="close-btn" @click="$emit('close')">✕</button>
      <div class="modal-header">
        <img :src="recipe.strMealThumb" :alt="recipe.strMeal" class="modal-img" />
        <div class="modal-title-area">
          <h2>{{ recipe.strMeal }}</h2>
          <p class="modal-meta">{{ recipe.strArea }} · {{ recipe.strCategory }}</p>
          <button
              class="btn btn-sm"
              :class="isFavorite ? 'btn-danger' : 'btn-ghost'"
              @click="$emit('toggle-favorite', recipe)"
          >{{ isFavorite ? '♥ Retirer des favoris' : '♡ Ajouter aux favoris' }}</button>
        </div>
      </div>
      <div class="modal-body">
        <div class="modal-section">
          <h3>🧂 Ingrédients</h3>
          <ul class="modal-ingredients">
            <li v-for="(ing, i) in ingredientsList" :key="i">
              <span class="qty">{{ ing.measure }}</span>
              <span>{{ ing.ingredient }}</span>
            </li>
          </ul>
        </div>
        <div class="modal-section">
          <h3>📋 Instructions</h3>
          <p class="instructions-text">{{ recipe.strInstructions }}</p>
        </div>
      </div>
      <div v-if="recipe.strYoutube" class="modal-footer">
        <a :href="recipe.strYoutube" target="_blank" class="btn btn-danger btn-sm">▶ Voir sur YouTube</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({ recipe: Object, isFavorite: Boolean })
defineEmits(['close', 'toggle-favorite'])

const ingredientsList = computed(() => {
  const list = []
  for (let i = 1; i <= 20; i++) {
    const ing = props.recipe[`strIngredient${i}`]
    const meas = props.recipe[`strMeasure${i}`]
    if (ing?.trim()) list.push({ ingredient: ing, measure: meas || '' })
  }
  return list
})
</script>

<style scoped>
.modal-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.6); z-index: 999; display: flex; align-items: center; justify-content: center; padding: 20px; overflow-y: auto; }
.modal-box { width: 100%; max-width: 800px; max-height: 90vh; overflow-y: auto; padding: 28px; position: relative; }
.close-btn { position: absolute; top: 16px; right: 16px; background: none; border: none; font-size: 20px; cursor: pointer; color: var(--text-muted); }
.close-btn:hover { color: var(--text); }
.modal-header { display: flex; gap: 20px; margin-bottom: 24px; flex-wrap: wrap; }
.modal-img { width: 160px; height: 130px; object-fit: cover; border-radius: var(--radius-sm); flex-shrink: 0; }
.modal-title-area { flex: 1; min-width: 200px; }
.modal-title-area h2 { font-size: 22px; font-weight: 700; margin-bottom: 6px; }
.modal-meta { color: var(--text-muted); margin-bottom: 12px; }
.modal-body { display: grid; grid-template-columns: 1fr 2fr; gap: 24px; }
@media (max-width: 600px) { .modal-body { grid-template-columns: 1fr; } }
.modal-section h3 { font-weight: 600; margin-bottom: 12px; }
.modal-ingredients { list-style: none; display: flex; flex-direction: column; gap: 6px; }
.modal-ingredients li { display: flex; gap: 8px; font-size: 14px; padding: 6px 8px; background: var(--bg); border-radius: var(--radius-sm); }
.qty { font-weight: 600; color: var(--primary); min-width: 60px; }
.instructions-text { font-size: 14px; line-height: 1.7; color: var(--text-muted); white-space: pre-line; }
.modal-footer { margin-top: 20px; padding-top: 16px; border-top: 1px solid var(--border); }
</style>