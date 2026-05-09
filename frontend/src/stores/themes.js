import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useThemeStore = defineStore('theme', () => {
    const theme = ref(localStorage.getItem('theme') || 'light')

    function setTheme(t) {
        theme.value = t
        document.documentElement.setAttribute('data-theme', t)
        localStorage.setItem('theme', t)
    }

    setTheme(theme.value)

    return { theme, setTheme }
})