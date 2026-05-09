<template>
  <!-- Le wrapper utilise la classe du thème (light/dark) pour adapter les couleurs -->
  <div :class="['app-wrapper', theme]">
    <nav class="navbar">
      <div class="container nav-inner">
        <!-- Logo et Liens -->
        <div class="nav-left">
          <router-link to="/" class="brand">🌍 Recettes du Monde</router-link>
          <div class="nav-links">
            <router-link to="/" class="nav-link">Recettes</router-link>
            <router-link to="/explorer" class="nav-link">Explorer</router-link>
          </div>
        </div>

        <!-- Actions : Langues et Thème -->
        <div class="nav-actions">
          <div class="lang-switcher">
            <button
                v-for="lang in langs" :key="lang.code"
                class="lang-btn"
                :class="{ active: currentLang === lang.code }"
                @click="switchLang(lang.code)"
            >{{ lang.label }}</button>
          </div>
          <div class="divider"></div>
          <button class="theme-toggle" @click="toggleTheme" :title="theme === 'dark' ? 'Mode Clair' : 'Mode Sombre'">
            {{ theme === 'dark' ? '☀️' : '🌙' }}
          </button>
        </div>
      </div>
    </nav>

    <!-- Zone principale avec effet de flou sur le fond d'écran -->
    <main class="main-content container">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <footer class="footer">
      <div class="container">
        <p>© 2026 — Explorez les saveurs de la planète avec Thomas Nguyen</p>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useThemeStore } from './stores/themes.js'
import { useRecipesStore } from './stores/recipes.js'

// Utilisation des stores Pinia pour la gestion d'état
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
/* 1. MISE EN PAGE GLOBALE & FOND D'ÉCRAN */
.app-wrapper {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  transition: background-color 0.3s ease;

  /* Fond d'écran thématique avec superposition pour lisibilité */
  background-image: linear-gradient(rgba(248, 250, 252, 0.85), rgba(248, 250, 252, 0.85)),
  url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop');
  background-attachment: fixed;
  background-size: cover;
  background-position: center;
}

/* Adaptation du fond en mode sombre */
.app-wrapper.dark {
  background-image: linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)),
  url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=2000&auto=format&fit=crop');
  color: #f1f5f9;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  width: 100%;
}

/* 2. NAVBAR PROFESSIONNELLE */
.navbar {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border-bottom: 1px solid rgba(226, 232, 240, 0.8);
  position: sticky;
  top: 0;
  z-index: 100;
  height: 70px;
}

.dark .navbar {
  background: rgba(30, 41, 59, 0.8);
  border-bottom-color: rgba(51, 65, 85, 0.8);
}

.nav-inner {
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
}

.nav-left { display: flex; align-items: center; gap: 30px; }

.brand {
  font-size: 20px;
  font-weight: 800;
  color: #2563eb;
  text-decoration: none;
  letter-spacing: -0.5px;
}

.nav-link {
  padding: 8px 16px;
  border-radius: 8px;
  color: #64748b;
  text-decoration: none;
  font-weight: 500;
  transition: all 0.2s ease;
}

.nav-link:hover, .nav-link.router-link-active {
  color: #2563eb;
  background: rgba(37, 99, 235, 0.1);
}

/* 3. SÉLECTEUR DE LANGUE & THÈME */
.nav-actions { display: flex; align-items: center; gap: 15px; }

.lang-switcher {
  display: flex;
  background: rgba(226, 232, 240, 0.5);
  padding: 4px;
  border-radius: 10px;
}

.lang-btn {
  border: none;
  background: transparent;
  padding: 6px 12px;
  font-size: 12px;
  font-weight: 700;
  border-radius: 7px;
  cursor: pointer;
  color: #64748b;
}

.lang-btn.active {
  background: white;
  color: #2563eb;
  box-shadow: 0 2px 4px rgba(0,0,0,0.05);
}

.divider { width: 1px; height: 20px; background: #e2e8f0; }

.theme-toggle {
  background: transparent;
  border: 1px solid #e2e8f0;
  border-radius: 50%;
  width: 38px;
  height: 38px;
  cursor: pointer;
  font-size: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* 4. CONTENU PRINCIPAL (GLASSMORPHISM) */
.main-content {
  flex: 1;
  margin-top: 30px;
  margin-bottom: 40px;
  padding: 40px;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(10px);
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  box-shadow: 0 10px 25px rgba(0,0,0,0.03);
}

.dark .main-content {
  background: rgba(30, 41, 59, 0.5);
  border-color: rgba(255, 255, 255, 0.05);
}

/* 5. ANIMATIONS & FOOTER */
.fade-enter-active, .fade-leave-active { transition: opacity 0.25s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

.footer {
  padding: 25px 0;
  background: rgba(255, 255, 255, 0.8);
  border-top: 1px solid #e2e8f0;
  text-align: center;
  color: #64748b;
  font-size: 13px;
}

.dark .footer {
  background: rgba(15, 23, 42, 0.8);
  border-top-color: #334155;
}
</style>