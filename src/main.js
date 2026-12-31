import { createApp } from 'vue'
import { createRouter, createWebHashHistory } from 'vue-router'
import App from './App.vue'
import './style.css'

const halaman = (nama) => () => import(`./views/${nama}.vue`)
const router = createRouter({
  history: createWebHashHistory(),
  routes: [['/', 'Beranda'], ['/tour', 'Tour'], ['/profil', 'Profil'], ['/galeri', 'Galeri'], ['/tentang', 'Tentang']]
    .map(([path, n]) => ({ path, component: halaman(n) })),
  scrollBehavior: () => ({ top: 0 })
})
const reveal = {
  mounted(el, { value = 0 }) {
    el.style.setProperty('--tunda', `${value * 120}ms`)
    el.classList.add('reveal')
    new IntersectionObserver(([e], io) => {
      if (e.isIntersecting) { el.classList.add('tampil'); io.disconnect() }
    }, { threshold: 0.15 }).observe(el)
  }
}
createApp(App).use(router).directive('reveal', reveal).mount('#app')
