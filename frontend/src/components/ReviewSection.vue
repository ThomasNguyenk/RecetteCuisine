<template>
  <div class="reviews">
    <hr class="divider" />
    <h4 class="section-title" @click="open = !open">
      💬 Avis ({{ reviews.length }}) {{ open ? '▲' : '▼' }}
    </h4>

    <transition name="fade">
      <div v-if="open">
        <div v-if="reviews.length" class="avg-row">
          <span class="avg-score">{{ avgRating }}</span>
          <span class="stars">{{ starDisplay(avgRating) }}</span>
          <span class="review-count">{{ reviews.length }} avis</span>
        </div>

        <form class="review-form" @submit.prevent="submitReview">
          <div class="form-row">
            <input v-model="form.author" placeholder="Votre nom (optionnel)" />
            <select v-model="form.rating">
              <option value="5">★★★★★ Excellent</option>
              <option value="4">★★★★☆ Très bon</option>
              <option value="3">★★★☆☆ Bon</option>
              <option value="2">★★☆☆☆ Moyen</option>
              <option value="1">★☆☆☆☆ Décevant</option>
            </select>
          </div>
          <textarea v-model="form.content" placeholder="Partagez votre expérience…" rows="3" />
          <div class="form-actions">
            <span v-if="submitError" class="form-error">{{ submitError }}</span>
            <button class="btn btn-primary btn-sm" :disabled="submitting" type="submit">
              {{ submitting ? 'Envoi…' : 'Soumettre' }}
            </button>
          </div>
        </form>

        <div class="reviews-list">
          <div v-for="review in reviews" :key="review.id" class="review-item">
            <div class="review-header">
              <strong>{{ review.author }}</strong>
              <span class="stars">{{ starDisplay(review.rating) }}</span>
              <span class="review-date">{{ formatDate(review.date) }}</span>
            </div>
            <p class="review-body">{{ review.content }}</p>
          </div>
          <p v-if="!reviews.length" class="no-reviews">Aucun avis. Soyez le premier !</p>
        </div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'

const props = defineProps({ recipeId: String, recipeName: String })

const reviews = ref([])
const open = ref(false)
const submitting = ref(false)
const submitError = ref('')
const form = ref({ author: '', rating: '5', content: '' })

const avgRating = computed(() => {
  if (!reviews.value.length) return 0
  const sum = reviews.value.reduce((s, r) => s + r.rating, 0)
  return (sum / reviews.value.length).toFixed(1)
})

function starDisplay(n) {
  const r = Math.round(parseFloat(n))
  return '★'.repeat(r) + '☆'.repeat(5 - r)
}

function formatDate(d) {
  return new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

async function loadReviews() {
  try {
    const { data } = await axios.get(`/api/reviews/${props.recipeId}`)
    reviews.value = data
  } catch { /* silent */ }
}

async function submitReview() {
  if (!form.value.content.trim()) { submitError.value = 'Veuillez écrire un commentaire.'; return }
  submitting.value = true; submitError.value = ''
  try {
    const { data } = await axios.post(`/api/reviews/${props.recipeId}`, {
      rating: form.value.rating,
      content: form.value.content.trim(),
      author: form.value.author.trim()
    })
    reviews.value.unshift(data)
    form.value = { author: '', rating: '5', content: '' }
  } catch (e) {
    submitError.value = e?.response?.data?.error || 'Erreur lors de l\'envoi.'
  } finally {
    submitting.value = false
  }
}

onMounted(loadReviews)
</script>

<style scoped>
.reviews { margin-top: 20px; }
.divider { border: none; border-top: 1px solid var(--border); margin-bottom: 16px; }
.section-title { font-size: 15px; font-weight: 600; margin-bottom: 14px; cursor: pointer; user-select: none; }
.avg-row { display: flex; align-items: center; gap: 10px; margin-bottom: 16px; }
.avg-score { font-size: 22px; font-weight: 700; }
.review-count { color: var(--text-muted); font-size: 13px; }
.review-form { background: color-mix(in srgb, var(--primary) 5%, var(--bg)); border-radius: var(--radius-sm); padding: 14px; margin-bottom: 16px; display: flex; flex-direction: column; gap: 10px; }
.form-row { display: flex; gap: 10px; }
.form-row input, .form-row select { flex: 1; }
.form-actions { display: flex; justify-content: flex-end; align-items: center; gap: 10px; }
.form-error { color: var(--danger); font-size: 13px; }
.reviews-list { display: flex; flex-direction: column; gap: 12px; }
.review-item { padding: 12px 14px; background: var(--bg-input); border-radius: var(--radius-sm); border: 1px solid var(--border); }
.review-header { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; flex-wrap: wrap; }
.review-date { color: var(--text-muted); font-size: 12px; margin-left: auto; }
.review-body { font-size: 14px; color: var(--text-muted); }
.no-reviews { color: var(--text-muted); font-style: italic; font-size: 14px; }
</style>