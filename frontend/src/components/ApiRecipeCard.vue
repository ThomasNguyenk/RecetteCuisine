<template>
  <div class="api-card card">
    <img :src="recipe.strMealThumb" :alt="recipe.strMeal" class="api-img" loading="lazy" />
    <div class="api-body">
      <h3 class="api-title">{{ recipe.strMeal }}</h3>
      <p class="api-meta">{{ recipe.strArea }} · {{ recipe.strCategory }}</p>
      <div class="api-actions">
        <button class="btn btn-accent btn-sm" @click="$emit('view-details', recipe)">Voir la recette</button>
        <button class="fav-btn" :class="{ active: isFavorite }" @click="$emit('toggle-favorite', recipe)">♥</button>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({ recipe: Object, isFavorite: Boolean })
defineEmits(['toggle-favorite', 'view-details'])
</script>

<style scoped>
.api-card { display: flex; flex-direction: column; transition: transform 0.2s; }
.api-card:hover { transform: translateY(-4px); }
.api-img { width: 100%; height: 180px; object-fit: cover; }
.api-body { padding: 14px; flex: 1; display: flex; flex-direction: column; gap: 8px; }
.api-title { font-size: 15px; font-weight: 700; line-height: 1.3; }
.api-meta { color: var(--text-muted); font-size: 13px; }
.api-actions { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
.fav-btn { background: none; border: none; font-size: 22px; cursor: pointer; color: var(--border); transition: color 0.2s, transform 0.15s; }
.fav-btn:hover { transform: scale(1.2); }
.fav-btn.active { color: var(--danger); }
</style>