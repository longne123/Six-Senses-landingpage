import { createApp } from 'vue'
import App from './App.vue'
import '../src/style/landing-page.css'

// Thêm observer để phát hiện khi scroll
const app = createApp(App)

// Global mixin để thêm scroll animation
app.mixin({
  mounted() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    }
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, observerOptions)
    
    // Observe tất cả các section
    const sections = document.querySelectorAll('.section-intro, .section-experiences, .section-villas, .section-wellness, .section-testimonial, .section-contact')
    sections.forEach(section => observer.observe(section))
  }
})

app.mount('#app')