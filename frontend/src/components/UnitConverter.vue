<template>
  <div class="converter-wrap">
    <button class="btn btn-ghost btn-sm toggle-btn" @click="open = !open">
      ⚖️ Convertisseur d'unités {{ open ? '▲' : '▼' }}
    </button>
    <transition name="fade">
      <div v-if="open" class="converter-body card">
        <h4>Convertisseur de mesures culinaires</h4>
        <div class="converter-row">
          <input v-model.number="value" type="number" min="0" placeholder="Valeur" style="flex:1" />
          <select v-model="from" style="flex:1">
            <option v-for="u in units" :key="u.id" :value="u.id">{{ u.label }}</option>
          </select>
          <span class="arrow">→</span>
          <select v-model="to" style="flex:1">
            <option v-for="u in units" :key="u.id" :value="u.id">{{ u.label }}</option>
          </select>
          <button class="btn btn-primary" @click="convert">Convertir</button>
        </div>
        <div v-if="result !== null" class="result">
          <strong>{{ value }} {{ labelFor(from) }}</strong> =
          <strong class="result-value">{{ result }} {{ labelFor(to) }}</strong>
        </div>
        <div v-if="convError" class="conv-error">{{ convError }}</div>
      </div>
    </transition>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const open = ref(false)
const value = ref('')
const from = ref('g')
const to = ref('kg')
const result = ref(null)
const convError = ref('')

const units = [
  { id: 'g',    label: 'Gramme (g)' },
  { id: 'kg',   label: 'Kilogramme (kg)' },
  { id: 'oz',   label: 'Once (oz)' },
  { id: 'lb',   label: 'Livre (lb)' },
  { id: 'mL',   label: 'Millilitre (mL)' },
  { id: 'cL',   label: 'Centilitre (cL)' },
  { id: 'dL',   label: 'Décilitre (dL)' },
  { id: 'L',    label: 'Litre (L)' },
  { id: 'tsp',  label: 'Cuillère à café' },
  { id: 'tbsp', label: 'Cuillère à soupe' },
  { id: 'cup',  label: 'Tasse (240ml)' }
]

const toBase = {
  g: 1, kg: 1000, oz: 28.3495, lb: 453.592,
  mL: 1, L: 1000, dL: 100, cL: 10,
  tsp: 4.92892, tbsp: 14.7868, cup: 240
}

const massUnits = new Set(['g', 'kg', 'oz', 'lb'])
const volUnits  = new Set(['mL', 'L', 'dL', 'cL', 'tsp', 'tbsp', 'cup'])

function convert() {
  convError.value = ''; result.value = null
  if (value.value === '' || isNaN(value.value) || value.value < 0) {
    convError.value = 'Entrez une valeur positive.'; return
  }
  if (from.value === to.value) { result.value = value.value; return }
  const sameDomain = (massUnits.has(from.value) && massUnits.has(to.value)) ||
      (volUnits.has(from.value) && volUnits.has(to.value))
  if (!sameDomain) { convError.value = 'Impossible de convertir masse ↔ volume.'; return }
  result.value = parseFloat((value.value * toBase[from.value] / toBase[to.value]).toFixed(4))
}

function labelFor(id) {
  return units.find(u => u.id === id)?.label.match(/\((.+)\)/)?.[1] || id
}
</script>

<style scoped>
.converter-wrap { margin-bottom: 24px; }
.toggle-btn { margin-bottom: 8px; }
.converter-body { padding: 20px; }
.converter-body h4 { margin-bottom: 14px; font-weight: 600; }
.converter-row { display: flex; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; }
.arrow { font-size: 18px; color: var(--primary); }
.result { padding: 12px 16px; background: color-mix(in srgb, var(--primary) 10%, var(--bg)); border-radius: var(--radius-sm); font-size: 16px; }
.result-value { color: var(--primary); font-size: 18px; }
.conv-error { color: var(--danger); font-size: 14px; margin-top: 8px; }
</style>