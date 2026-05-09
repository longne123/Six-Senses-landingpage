<template>
  <div>
    <div>
      <!-- Navigation / Header -->
      <nav class="navigation">
        <div class="container nav-container">
          <div class="logo-wrapper">
            <i class="fas fa-leaf logo-icon"></i>
            <span class="logo-text">Six Senses</span>
            <span class="logo-sub">Ninh Van Bay</span>
          </div>
          <div class="nav-links">
            <a href="#experiences" class="nav-link">{{ t('nav.experiences') }}</a>
            <a href="#villas" class="nav-link">{{ t('nav.villas') }}</a>
            <a href="#wellness" class="nav-link">{{ t('nav.wellness') }}</a>
            <a href="#contact" class="nav-link">{{ t('nav.reserve') }}</a>
          </div>
          <div class="nav-right">
            <button class="lang-switch" @click="toggleLanguage">
              <i class="fas fa-globe"></i> {{ currentLanguage === 'vi' ? 'EN' : 'VI' }}
            </button>
            <button class="btn-outline-luxury btn-small">{{ t('nav.book') }}</button>
          </div>
        </div>
      </nav>

      <!-- Hero Section -->
      <!-- <section class="hero">
      <div class="hero-overlay">
        <div class="hero-content">
          <div class="hero-badge">{{ t('hero.badge') }}</div>
          <h1 class="hero-title">{{ t('hero.title') }}<br>{{ t('hero.titleCont') }}</h1>
          <p class="hero-sub">{{ t('hero.subtitle') }}</p>
          <div class="hero-buttons">
            <button class="btn-solid-luxury">{{ t('hero.btn1') }}</button>
            <button class="btn-outline-white">{{ t('hero.btn2') }}</button>
          </div>
        </div>
      </div>
    </section> -->
      <section class="hero">
        <!-- Video Background -->
        <div class="hero-video-wrapper">
          <video ref="heroVideo" class="hero-video" autoplay muted loop playsinline :src="currentVideo"></video>
          <div class="hero-video-overlay"></div>
        </div>

        <!-- Nút chuyển video -->
        <button class="video-switch-btn" @click="toggleVideo" aria-label="Switch video">
          <i class="fas fa-sync-alt"></i>
        </button>

        <div class="hero-overlay">
          <div class="hero-content">
            <div class="hero-badge">{{ t('hero.badge') }}</div>
            <h1 class="hero-title">
              <span class="hero-title-line">{{ t('hero.title') }}</span>
              <span class="hero-title-line">{{ t('hero.titleCont') }}</span>
            </h1>
            <div class="hero-divider"></div>
            <p class="hero-sub">{{ t('hero.subtitle') }}</p>

            <!-- Scroll indicator -->
            <div class="scroll-indicator">
              <span class="scroll-text">{{ currentLanguage === 'vi' ? 'Khám phá' : 'Explore' }}</span>
              <i class="fas fa-chevron-down scroll-icon"></i>
            </div>
          </div>
        </div>
      </section>

      <!-- Intro Section -->
      <section class="section-intro wood-bg" id="intro">
        <div class="container">
          <div class="intro-grid">
            <div class="intro-content" data-animate="fade-up">
              <span class="section-label">{{ t('intro.label') }}</span>
              <h2 class="section-title-large">{{ t('intro.title') }}</h2>
              <p class="intro-text">{{ t('intro.desc') }}</p>
              <div class="intro-features">
                <div><i class="fas fa-umbrella-beach feature-icon"></i>
                  <p class="feature-text">{{ t('intro.beach') }}</p>
                </div>
                <div><i class="fas fa-spa feature-icon"></i>
                  <p class="feature-text">{{ t('intro.spa') }}</p>
                </div>
                <div><i class="fas fa-water feature-icon"></i>
                  <p class="feature-text">{{ t('intro.pool') }}</p>
                </div>
              </div>
            </div>
            <div class="intro-image" data-animate="fade-up">
              <img
                src="https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Luxury wooden villa" class="rounded-image shadow-2xl">
            </div>
          </div>
        </div>
      </section>

      <!-- Experiences Section -->
      <section id="experiences" class="section-experiences">
        <div class="container text-center">
          <span class="section-label">{{ t('experiences.label') }}</span>
          <h2 class="section-title-centered">{{ t('experiences.title') }}</h2>
          <div class="experiences-grid">
            <div v-for="(exp, index) in experiences" :key="index" class="card-resort text-center"
              data-animate="fade-up">
              <i :class="exp.icon" class="amenity-icon"></i>
              <h3 class="card-title">{{ t(`experiences.items.${index}.title`) }}</h3>
              <p class="card-desc">{{ t(`experiences.items.${index}.desc`) }}</p>
            </div>
          </div>
        </div>
      </section>

      <!-- Villas Section -->
      <section id="villas" class="section-villas">
        <div class="container">
          <div class="section-header">
            <span class="section-label">{{ t('villas.label') }}</span>
            <h2 class="section-title-centered">{{ t('villas.title') }}</h2>
            <p class="section-subtitle">{{ t('villas.subtitle') }}</p>
          </div>
          <div class="gallery-grid">
            <div v-for="(img, index) in villaImages" :key="img.id" class="gallery-item" data-animate="fade-up">
              <img :src="img.url" :alt="img.caption" class="gallery-img">
              <div class="gallery-caption">
                <p class="gallery-caption-text">{{ t(`villas.captions.${index}`) }}</p>
              </div>
            </div>
          </div>
          <div class="text-center mt-12">
            <button class="btn-outline-luxury" @click="showVillaPopup = true"> {{ t('villas.btn') }} →</button>
          </div>
        </div>
      </section>

      <!-- Wellness Section -->
     <!-- Wellness Section -->
<section id="wellness" class="section-wellness wood-bg">
  <div class="container">
    <div class="wellness-grid">

      <!-- IMAGE SLIDER -->
      <div class="wellness-image" data-animate="fade-up">

        <img
          :src="spaImages[currentSpaIndex]"
          alt="Spa treatment"
          class="spa-slider-image"
        >

        <!-- arrows -->
        <button class="spa-nav spa-prev" @click="prevSpa">
          ❮
        </button>

        <button class="spa-nav spa-next" @click="nextSpa">
          ❯
        </button>

      </div>

      <!-- TEXT -->
      <div class="wellness-content" data-animate="fade-up">
        <i class="fas fa-seedling wellness-icon"></i>

        <h2 class="section-title-large">
          {{ t('wellness.title') }}
        </h2>

        <div class="gold-divider"></div>

        <p class="wellness-text">
          {{ t('wellness.desc') }}
        </p>

        <ul class="wellness-list">
          <li>
            <i class="fas fa-check-circle check-icon"></i>
            {{ t('wellness.item1') }}
          </li>

          <li>
            <i class="fas fa-check-circle check-icon"></i>
            {{ t('wellness.item2') }}
          </li>

          <li>
            <i class="fas fa-check-circle check-icon"></i>
            {{ t('wellness.item3') }}
          </li>
        </ul>
      </div>

    </div>
  </div>
</section>

      <!-- Testimonial -->
      <div class="section-testimonial" id="testimonial">
        <div class="container text-center">
          <i class="fas fa-quote-left quote-icon"></i>
          <div class="testimonial-card-wrapper">
            <div class="testimonial-card">
              <p class="testimonial-text">“{{ t('testimonial.text') }}”</p>
              <div class="testimonial-author">
                <div class="author-avatar">EK</div>
                <div class="author-info">
                  <p class="author-name">{{ t('testimonial.name') }}</p>
                  <p class="author-location">{{ t('testimonial.location') }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Contact Section -->
      <section id="contact" class="section-contact">
        <div class="container contact-container">
          <div class="contact-grid">
            <div class="contact-info" data-animate="fade-up">
              <h2 class="contact-title">{{ t('contact.title') }}</h2>
              <div class="gold-divider"></div>
              <p class="contact-text">{{ t('contact.desc') }}</p>
              <div class="contact-details">
                <div><i class="fas fa-phone-alt contact-icon"></i> +84 363 636 1818</div>
                <div><i class="fas fa-envelope contact-icon"></i> DangThuyTrang@sixsenses.com</div>
              </div>
            </div>
            <div class="contact-form-wrapper" data-animate="fade-up">
              <form @submit.prevent="submitInquiry" class="contact-form">
                <input type="text" v-model="form.name" :placeholder="t('contact.namePlaceholder')" class="form-input">
                <input type="email" v-model="form.email" :placeholder="t('contact.emailPlaceholder')"
                  class="form-input">
                <input type="text" v-model="form.date" :placeholder="t('contact.datePlaceholder')" class="form-input">
                <textarea rows="2" v-model="form.message" :placeholder="t('contact.messagePlaceholder')"
                  class="form-textarea"></textarea>
                <button type="submit" class="form-submit">{{ t('contact.submit') }}</button>
                <p v-if="submittedMsg" class="form-success">{{ submittedMsg }}</p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <!-- Footer -->
      <footer class="footer">
        <div class="container">
          <div class="footer-top">
            <div>
              <div class="footer-logo">
                <i class="fas fa-water footer-logo-icon"></i>
                <span class="footer-logo-text">Six Senses Ninh Van Bay</span>
              </div>
              <p class="footer-address">Ninh Van Bay, Ninh Hoa, Khanh Hoa, Vietnam</p>
            </div>
            <div class="footer-links">
              <a href="#" class="footer-link">{{ t('footer.privacy') }}</a>
              <a href="#" class="footer-link">{{ t('footer.sustainability') }}</a>
              <a href="#" class="footer-link">{{ t('footer.press') }}</a>
            </div>
          </div>
          <div class="footer-bottom">
            {{ t('footer.copyright') }}
          </div>
        </div>
      </footer>
    </div>

    <VillaPopup
  :visible="showVillaPopup"
  :rooms="villaRooms"
  @close="showVillaPopup = false"
/>

  </div>
</template>

<script>
import VillaPopup from './VillaPopup.vue'

export default {

  name: 'LandingPage',
  components: {
    VillaPopup
  },
  data() {
    return {
      currentLanguage: 'vi',
      form: {
        name: '',
        email: '',
        date: '',
        message: ''
      },
      currentVideoIndex: 0,
      submittedMsg: '',
      villaImages: [
        { id: 1, url: "/DT/dt1.jpg", caption: "Water Pool Villa" },
        { id: 2, url: "/DT/dt3.jpg", caption: "Beachfront Duplex" },
        { id: 3, url: "/DT/dt2.jpg", caption: "Hilltop Retreat" },
        { id: 4, url: "/DT/dt4.jpg", caption: "Overwater Serenity" }
      ],
      videos: [
        '/video/video1.mp4',
        '/video/video2.mp4'
      ],
      spaImages: [
  '/Phong/spa1.jpg',
  '/Phong/spa2.jpg',
  '/Phong/gym.jpg'
],

currentSpaIndex: 0,
      showVillaPopup: false,
selectedRoom: null,
      villaRooms: [
        {
          id: 1,
          name: 'Biệt thự Hill Top Pool Villa',
          description: 'Khu biệt thự này nằm trên đỉnh đồi thơ mộng, có bể bơi thư giãn và nhìn ra khung cảnh tráng lệ của Biển Đông.',
          price: '$1,200 / night',
          images: [
            '/Phong/p1.jpg'
          ]
        },
        {
          id: 2,
          name: 'Biệt thự Beachfront Pool Villa',
          description: 'Quý khách sẽ mê đắm không gian riêng tư, thoáng đãng với hồ bơi riêng và có đường ra thẳng bãi biển.',
          price: '$1,500 / night',
          images: [
            '/Phong/p2.jpg'
          ]
        },
        {
          id: 3,
          name: 'Biệt thự Rock Pool Villa',
          description: 'Nằm ở vị trí ấn tượng giữa các khối đá kỳ vĩ phía Tây Vịnh Ninh Vân.',
          price: '$1,350 / night',
          images: [
            '/Phong/p3.jpg',
            '/Phong/p3.1.jpg'
          ]
        },
        {
          id: 4,
          name: 'Biệt thự Water Pool Villa',
          description: 'Tọa lạc rất gần biển, ngay trên mép nước nhìn ra rạn san hô của Vịnh Ninh Vân.',
          price: '$1,350 / night',
          images: [
            '/Phong/p4.jpg',
            '/Phong/p4.2.jpg',
            '/Phong/p4.1.jpg'
          ]
        },
        {
          id: 5,
          name: 'Biệt thự Family Beach Pool Villa',
          description: 'Có không gian thoáng đãng cho cả gia đình với hồ bơi riêng và đường ra thẳng bãi biển.',
          price: '$1,350 / night',
          images: [
            '/Phong/p5.jpg',
            '/Phong/p5.1.jpg'
          ]
        }, {
          id: 6,
          name: 'The Water Reserve',
          description: 'Là một trong hai căn biệt thự có cầu trượt riêng độc nhất tại Việt Nam, tọa lạc trên các mõm đá thiên thiên với 3 phòng ngủ lớn.',
          price: '$1,350 / night',
          images: [
            '/Phong/p6.jpg',
            '/Phong/p6.1.jpg'
          ]
        }
      ],
    }
  },
  computed: {
    currentVideo() {
      return this.videos[this.currentVideoIndex]
    },
    experiences() {
      return [
        { icon: "fas fa-sailboat" },
        { icon: "fas fa-tree" },
        { icon: "fas fa-utensils" }
      ]
    },
    t() {
      return (key) => {
        const keys = key.split('.')
        let value = this.translations[this.currentLanguage]
        for (const k of keys) {
          if (value && value[k] !== undefined) {
            value = value[k]
          } else {
            return key
          }
        }
        return value
      }
    },
    translations() {
      return {
        vi: {
          nav: { experiences: "Trải nghiệm", villas: "Biệt thự", wellness: "Sức khỏe", reserve: "Đặt phòng", book: "Đặt ngay" },
          hero: { badge: "VIỆT NAM · VỊNH KÍN", title: "Six Senses", titleCont: "Vịnh Ninh Vân", subtitle: "Nơi thiên nhiên hoang sơ gặp gỡ sự thanh lịch vượt thời gian — những biệt thự hồ bơi riêng đổ xuống làn nước trong xanh như ngọc.", btn1: "Khám phá sự thanh bình", btn2: "Tour ảo 360°" },
          intro: { label: "Tinh hoa của vịnh", title: "Hài hòa giữa gỗ và nước", desc: "Tọa lạc trên bán đảo đá hùng vĩ, Six Senses Ninh Vân Bay chỉ có 62 biệt thự, mỗi căn được chế tác từ gỗ lũa địa phương và vật liệu tự nhiên. Giác quan của bạn thức tỉnh cùng tiếng sóng vỗ nhẹ nhàng, hương thơm của các loại thảo mộc và tầm nhìn toàn cảnh đại dương — trải nghiệm sang trọng chân thực.", beach: "Bãi biển riêng", spa: "Spa Earth Lab", pool: "Hồ bơi vô cực" },
          experiences: { label: "Hành trình tuyển chọn", title: "Trải nghiệm đắm chìm", items: [{ title: "Du thuyền & Ẩm thực lúc hoàng hôn", desc: "Hành trình bằng du thuyền riêng qua vịnh với bữa tiệc hải sản dưới ánh sao." }, { title: "Đi bộ xuyên rừng đến thác nước", desc: "Chuyến phiêu lưu có hướng dẫn qua khu rừng rậm rạp dẫn đến thác nước ẩn mình." }, { title: "Lớp học nấu ăn từ vườn đến bàn", desc: "Thu hoạch rau hữu cơ từ vườn của chúng tôi và thành thạo ẩm thực Việt Nam." }] },
          villas: { label: "Dinh thự đặc trưng", title: "Biệt thự trên mặt nước & ven biển", subtitle: "Mỗi biệt thự đều có hồ bơi riêng, nội thất bằng gỗ thủ công và tầm nhìn vịnh không bị gián đoạn.", btn: "Khám phá tất cả biệt thự", captions: ["Biệt thự hồ bơi trên mặt nước", "Biệt thự duplex ven biển", "Nơi nghỉ dưỡng trên đồi", "Biệt thự thanh bình trên mặt nước"] },
          wellness: { title: "Six Senses Spa", desc: "Hòa mình vào thiên nhiên tại thánh địa chăm sóc sức khỏe từng đoạt giải thưởng của chúng tôi. Quầy pha chế thảo dược, hành trình thanh lọc cá nhân hóa và các nghi lễ chữa bệnh Việt Nam sử dụng nguyên liệu hữu cơ địa phương — tất cả được bao bọc trong âm thanh của thác nước và chim nhiệt đới.", item1: "Massage Tre đặc trưng", item2: "Góc nhìn ra vịnh", item3: "Kiểm tra sức khỏe & chương trình trường thọ" },
          testimonial: { text: "Sự kết hợp tuyệt vời giữa sang trọng mộc mạc và xa hoa bền vững. Thức dậy đón bình minh trên vịnh Ninh Vân từ biệt thự trên mặt nước của chúng tôi thật sự kỳ diệu. Nhân viên nhớ tên bạn, kiến trúc gỗ hòa hợp liền mạch với các khối đá — sự hoàn hảo thuần khiết.", name: "LongVu.", location: "Singapore, Tháng 3, 2025" },
          contact: { title: "Đặt chốn thiên đường riêng của bạn", desc: "Ưu đãi độc quyền: nhận phòng sớm, sâm panh chào mừng, xe đưa đón bằng cano cao tốc khứ hồi từ Nha Trang.", namePlaceholder: "Họ và tên", emailPlaceholder: "Địa chỉ email", datePlaceholder: "Ngày du lịch dự kiến", messagePlaceholder: "Yêu cầu đặc biệt hoặc sở thích biệt thự", submit: "Gửi yêu cầu" },
          footer: { privacy: "Quyền riêng tư", sustainability: "Phát triển bền vững", press: "Báo chí", copyright: "© 2026 Six Senses Hotels Resorts Spas. Đón nhận nghệ thuật xa xỉ bền vững." }
        },
        en: {
          nav: { experiences: "Experiences", villas: "Villas", wellness: "Wellness", reserve: "Reserve", book: "Book Your Stay" },
          hero: { badge: "VIETNAM · HIDDEN BAY", title: "Six Senses", titleCont: "Ninh Van Bay", subtitle: "Where pristine nature meets timeless elegance — private pool villas cascading into turquoise waters.", btn1: "Discover serenity", btn2: "360° Virtual Tour" },
          intro: { label: "The essence of bay life", title: "Harmony between wood & water", desc: "Perched on a dramatic rocky peninsula, Six Senses Ninh Van Bay offers just 62 villas, each crafted from local driftwood and natural materials. Your senses awaken to the sound of gentle waves, the scent of aromatic herbs, and panoramic ocean views — an authentic barefoot luxury experience.", beach: "Private Beach", spa: "Earth Lab Spa", pool: "Infinity Pools" },
          experiences: { label: "Curated journeys", title: "Immersive Experiences", items: [{ title: "Sunset Cruise & Dining", desc: "Private yacht journey across the bay with a seafood feast under stars." }, { title: "Rainforest Trek to Waterfalls", desc: "Guided adventure through lush jungle leading to a secluded cascading waterfall." }, { title: "Earth to Table Cooking Class", desc: "Harvest organic greens from our garden and master Vietnamese cuisine." }] },
          villas: { label: "Signature Residences", title: "Overwater & Beachfront Villas", subtitle: "Each villa features a private pool, handcrafted wooden interiors, and uninterrupted bay views.", btn: "Explore all villas", captions: ["Water Pool Villa with Sundeck", "Beachfront Duplex Villa", "Hilltop Retreat Infinity Edge", "Overwater Serenity Villa"] },
          wellness: { title: "Six Senses Spa", desc: "Merge with nature in our award-winning wellness sanctuary. Alchemy bar, personalized detox journeys, and Vietnamese healing rituals using organic local ingredients — all embraced by the sound of waterfalls and tropical birds.", item1: "Signature Bamboo Massage", item2: "Yoga Pavilion over the bay", item3: "Wellness screening & longevity programs" },
          testimonial: { text: "The ultimate fusion of rustic elegance and eco-luxury. Waking up to the sunrise over Ninh Van Bay from our water villa was nothing short of magical. The staff remembers your name, the wood architecture blends seamlessly with the rock formations — pure perfection.", name: "Elena K.", location: "Singapore, March 2025" },
          contact: { title: "Reserve Your Private Haven", desc: "Exclusive benefits: early check-in, welcome champagne, round-trip speedboat transfer from Nha Trang.", namePlaceholder: "Full name", emailPlaceholder: "Email address", datePlaceholder: "Preferred travel date", messagePlaceholder: "Special requests or villa preference", submit: "Send Inquiry" },
          footer: { privacy: "Privacy", sustainability: "Sustainability", press: "Press", copyright: "© 2026 Six Senses Hotels Resorts Spas. Embrace the art of sustainable luxury." }
        }
      }
    }
  },
  mounted() {
    this.initScrollAnimations()
  },
  methods: {
    nextSpa() {
  this.currentSpaIndex =
    (this.currentSpaIndex + 1) % this.spaImages.length
},

prevSpa() {
  this.currentSpaIndex =
    (this.currentSpaIndex - 1 + this.spaImages.length)
    % this.spaImages.length
},
    toggleVideo() {
      this.currentVideoIndex = (this.currentVideoIndex + 1) % this.videos.length
      // Đảm bảo video phát lại từ đầu
      setTimeout(() => {
        const video = this.$refs.heroVideo
        if (video) {
          video.load()
          video.play()
        }
      }, 100)
    },
    toggleLanguage() {
      this.currentLanguage = this.currentLanguage === 'vi' ? 'en' : 'vi'
    },
    async submitInquiry() {
      try {

        const response = await fetch('/api/contact', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            name: this.form.name,
            email: this.form.email,
            date: this.form.date,
            message: this.form.message
          })
        })

        let data = {}

        try {
          data = await response.json()
        } catch (e) {
          data = {}
        }
        console.log(data)

        if (response.ok) {

          this.submittedMsg =
            this.currentLanguage === 'vi'
              ? 'Gửi thành công!'
              : 'Success!'

        } else {

          console.log(data)

          throw new Error(data.message || 'API Error')
        }

      } catch (error) {

        console.error(error)

        this.submittedMsg =
          this.currentLanguage === 'vi'
            ? 'Có lỗi xảy ra'
            : 'Something went wrong'
      }
    },
    initScrollAnimations() {
      const elements = document.querySelectorAll('[data-animate="fade-up"]')
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      }, { threshold: 0.1 })
      elements.forEach(el => {
        el.classList.add('fade-up')
        observer.observe(el)
      })
    }
  }
}

</script>
<style src="../style/landing-page.css" scoped></style>
