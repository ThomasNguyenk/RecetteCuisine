import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'

export const useRecipesStore = defineStore('recipes', () => {
    const recipesByCountry = ref({})
    const categories = ref([])
    const loading = ref(false)
    const error = ref(null)

    const search = ref('')
    const selectedCategory = ref('')
    const peopleCount = ref(4)
    const currentLang = ref('fr')

    async function fetchRecipes() {
        loading.value = true
        error.value = null
        try {
            const params = {}
            if (search.value) params.search = search.value
            if (selectedCategory.value) params.category = selectedCategory.value

            const [recipesRes, categoriesRes] = await Promise.all([
                axios.get('/api/recipes', { params }),
                axios.get('/api/recipes/categories')
            ])
            recipesByCountry.value = recipesRes.data
            categories.value = categoriesRes.data
        } catch (e) {
            error.value = 'Impossible de charger les recettes'
            console.error(e)
        } finally {
            loading.value = false
        }
    }

    function calculateQty(ingredientStr, baseServings = 4) {
        const parts = ingredientStr.split('|')
        if (!parts[0].trim()) return ''
        const base = parts[0]
        const match = base.match(/^(\d+\.?\d*)(\D*)$/)
        if (!match) return base
        const qty = parseFloat(match[1])
        const unit = match[2] || ''
        const adj = (qty * peopleCount.value / baseServings).toFixed(1)
        return (adj % 1 === 0 ? parseInt(adj) : parseFloat(adj)) + unit
    }

    function getIngredientName(ingredientStr) {
        const parts = ingredientStr.split('|')
        return parts.slice(1).join(' ').trim()
    }

    return {
        recipesByCountry, categories, loading, error,
        search, selectedCategory, peopleCount, currentLang,
        fetchRecipes, calculateQty, getIngredientName
    }
})