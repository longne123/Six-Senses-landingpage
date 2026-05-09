<template>
  <transition name="fade">
    <div v-if="visible" class="gallery-overlay" @click.self="$emit('close')">
      <div class="gallery-modal" @click.stop>
        <button type="button" class="close-btn" @click.stop="$emit('close')"> ✕
        </button>

        <div class="gallery-content">

          <button class="nav-btn left" @click="prevSlide">
            ‹
          </button>

          <img :src="room.images[currentIndex]" class="gallery-image" />

          <button class="nav-btn right" @click="nextSlide">
            ›
          </button>

        </div>

        <div class="thumbs">
          <img v-for="(img, index) in room.images" :key="index" :src="img" :class="{ active: index === currentIndex }"
            @click="currentIndex = index" />
        </div>

      </div>
    </div>
  </transition>
</template>

<script>
export default {
  props: {
    visible: Boolean,
    room: Object
  },

  data() {
    return {
      currentIndex: 0
    }
  },

  methods: {
    nextSlide() {
      this.currentIndex =
        (this.currentIndex + 1) %
        this.room.images.length
    },

    prevSlide() {
      this.currentIndex =
        (this.currentIndex - 1 +
          this.room.images.length) %
        this.room.images.length
    }
  },

  watch: {
    visible(val) {
      if (val) {
        this.currentIndex = 0
      }
    }
  }
}
</script>

<style scoped>
.gallery-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);

  display: flex;
  justify-content: center;
  align-items: center;

  z-index: 9999;
}

.gallery-modal {
  width: 70vw;
  height: 70vh;

  background: #fff;
  border-radius: 24px;

  overflow: hidden;

  position: relative;

  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.35);

  animation: popup .3s ease;
}

.gallery-content {
  width: 100%;
  height: 85%;
  position: relative;
}

.gallery-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.close-btn {
  position: absolute;
  top: 14px;
  right: 14px;

  width: 42px;
  height: 42px;

  border: none;
  border-radius: 50%;

  background: white;
  cursor: pointer;

  z-index: 10;

  font-size: 18px;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);

  width: 50px;
  height: 50px;

  border: none;
  border-radius: 50%;

  background: rgba(255, 255, 255, 0.85);

  cursor: pointer;

  font-size: 34px;

  z-index: 10;
}

.left {
  left: 20px;
}

.right {
  right: 20px;
}

.thumbs {
  height: 15%;

  display: flex;
  gap: 10px;

  padding: 10px;

  background: #f5f5f5;

  overflow-x: auto;
}

.thumbs img {
  width: 90px;
  height: 60px;

  object-fit: cover;

  border-radius: 10px;

  cursor: pointer;

  opacity: 0.6;

  transition: .3s;
}

.thumbs img.active {
  opacity: 1;
  border: 3px solid #c8a97e;
}

@keyframes popup {
  from {
    transform: scale(.9);
    opacity: 0;
  }

  to {
    transform: scale(1);
    opacity: 1;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: .3s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>