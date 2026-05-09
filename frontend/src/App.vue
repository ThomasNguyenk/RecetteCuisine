<template>
  <div>
    <nav class="navbar">
      <div class="container nav-inner">
        <router-link to="/" class="brand">🌍 Recettes du Monde</router-link>
        <div class="nav-links">
          <router-link to="/" class="nav-link">Recettes</router-link>
          <router-link to="/explorer" class="nav-link">Explorer</router-link>
        </div>
        <div class="nav-actions">
          <div class="lang-switcher">
            <button
                v-for="lang in langs" :key="lang.code"
                class="btn btn-sm btn-ghost"
                :class="{ active: currentLang === lang.code }"
                @click="switchLang(lang.code)"
            >{{ lang.label }}</button>
          </div>
          <button class="btn btn-sm btn-ghost" @click="toggleTheme">
            {{ theme === 'dark' ? '☀️' : '🌙' }}
          </button>
        </div>
      </div>
    </nav>

    <main class="main-content">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="footer">
      <div class="container">
        <p>🌍 Recettes du Monde — Explorez les saveurs de la planète</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from './stores/theme.js'
import { useRecipesStore } from './stores/recipes.js'

const themeStore = useThemeStore()
const recipesStore = useRecipesStore()

const theme = computed(() => themeStore.theme)
const currentLang = computed(() => recipesStore.currentLang)

const langs = [
  { code: 'fr', label: 'FR' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
  { code: 'pt', label: 'PT' }
]

function toggleTheme() {
  themeStore.setTheme(theme.value === 'dark' ? 'light' : 'dark')
}

function switchLang(code) {
  recipesStore.currentLang = code
}
</script>

<style scoped>
.navbar {
  background: var(--bg-card);
  border-bottom: 1px solid var(--border);
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}
.nav-inner {
  display: flex;
  align-items: center;
  gap: 20px;
  height: 60px;
}
.brand {
  font-size: 18px;
  font-weight: 700;
  color: var(--primary);
  white-space: nowrap;
}
.nav-links { display: flex; gap: 4px; }
.nav-link {
  padding: 6px 14px;
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  font-weight: 500;
  transition: all 0.2s;
}
.nav-link:hover, .nav-link.router-link-active {
  color: var(--primary);
  background: color-mix(in srgb, var(--primary) 10%, transparent);
}
.nav-actions { margin-left: auto; display: flex; align-items: center; gap: 10px; }
.lang-switcher { display: flex; gap: 4px; }
.main-content { min-height: calc(100vh - 120px); padding: 32px 0; }
.footer {
  background: var(--bg-card);
  border-top: 1px solid var(--border);
  padding: 20px 0;
  text-align: center;
  color: var(--text-muted);
  font-size: 14px;
}
</style>