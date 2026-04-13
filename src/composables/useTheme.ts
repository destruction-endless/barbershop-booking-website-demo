import { ref, onMounted } from 'vue'

const theme = ref<'dark' | 'light'>('dark')

export function useTheme() {
  const toggleTheme = () => {
    theme.value = theme.value === 'dark' ? 'light' : 'dark'
    document.documentElement.classList.toggle('dark', theme.value === 'dark')
    localStorage.setItem('theme', theme.value)
  }

  onMounted(() => {
    const saved = localStorage.getItem('theme') as 'dark' | 'light' | null
    theme.value = saved ?? 'dark'
    document.documentElement.classList.toggle('dark', theme.value === 'dark')
  })

  return { theme, toggleTheme }
}
