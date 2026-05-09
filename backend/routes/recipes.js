import { Router } from 'express'
import { readFileSync } from 'fs'
import { fileURLToPath } from 'url'
import { dirname, join } from 'path'

const __dir = dirname(fileURLToPath(import.meta.url))
const router = Router()

function loadRecipes() {
    const raw = readFileSync(join(__dir, '../data/recipes.json'), 'utf-8')
    return JSON.parse(raw)
}

// GET /api/recipes — toutes les recettes (filtres: search, category, country)
router.get('/', (req, res) => {
    const { search, category, country } = req.query
    let data = loadRecipes()

    if (country) {
        data = Object.fromEntries(
            Object.entries(data).filter(([c]) => c.toLowerCase() === country.toLowerCase())
        )
    }

    if (category) {
        for (const c in data) {
            data[c] = data[c].filter(r => r.category === category)
            if (!data[c].length) delete data[c]
        }
    }

    if (search) {
        const q = search.toLowerCase()
        for (const c in data) {
            data[c] = data[c].filter(r =>
                r.name.toLowerCase().includes(q) ||
                r.description.toLowerCase().includes(q) ||
                c.toLowerCase().includes(q) ||
                r.ingredients.some(i => i.toLowerCase().includes(q))
            )
            if (!data[c].length) delete data[c]
        }
    }

    res.json(data)
})

// GET /api/recipes/categories
router.get('/categories', (req, res) => {
    const data = loadRecipes()
    const cats = new Set()
    for (const c in data) data[c].forEach(r => r.category && cats.add(r.category))
    res.json([...cats].sort())
})

// GET /api/recipes/countries
router.get('/countries', (req, res) => {
    res.json(Object.keys(loadRecipes()))
})

export default router