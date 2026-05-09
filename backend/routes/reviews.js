import { Router } from 'express'
import { readFileSync, writeFileSync, existsSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dir = dirname(fileURLToPath(import.meta.url))
const REVIEWS_FILE = join(__dir, '../data/reviews.json')
const router = Router()

function loadReviews() {
    if (!existsSync(REVIEWS_FILE)) return {}
    return JSON.parse(readFileSync(REVIEWS_FILE, 'utf-8'))
}

function saveReviews(data) {
    writeFileSync(REVIEWS_FILE, JSON.stringify(data, null, 2))
}

// GET /api/reviews/:recipeKey
router.get('/:recipeKey', (req, res) => {
    const reviews = loadReviews()
    res.json(reviews[req.params.recipeKey] || [])
})

// POST /api/reviews/:recipeKey
router.post('/:recipeKey', (req, res) => {
    const { rating, content, author } = req.body
    if (!content?.trim()) return res.status(400).json({ error: 'Le contenu est requis' })
    if (!rating || rating < 1 || rating > 5) return res.status(400).json({ error: 'Note invalide (1–5)' })

    const reviews = loadReviews()
    const key = req.params.recipeKey
    if (!reviews[key]) reviews[key] = []

    const review = {
        id: Date.now(),
        rating: parseInt(rating),
        content: content.trim(),
        author: author?.trim() || 'Anonyme',
        date: new Date().toISOString().split('T')[0]
    }

    reviews[key].unshift(review)
    saveReviews(reviews)
    res.status(201).json(review)
})

// DELETE /api/reviews/:recipeKey/:reviewId
router.delete('/:recipeKey/:reviewId', (req, res) => {
    const reviews = loadReviews()
    const key = req.params.recipeKey
    const id = parseInt(req.params.reviewId)
    if (!reviews[key]) return res.status(404).json({ error: 'Recette non trouvée' })
    reviews[key] = reviews[key].filter(r => r.id !== id)
    saveReviews(reviews)
    res.json({ success: true })
})

export default router