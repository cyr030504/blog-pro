import DefaultTheme from 'vitepress/theme'
import './style.css'
import HomePage from './components/HomePage.vue'
import { h } from 'vue'

export default {
  ...DefaultTheme,
  Layout() {
    return h(DefaultTheme.Layout, null, {
      'home-features-after': () => h(HomePage),
    })
  },
}
