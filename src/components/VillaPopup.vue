<!-- components/VillaPopup.vue -->
<template>
    <div v-if="visible" class="villa-popup-overlay" @click.self="$emit('close')">
        <div class="villa-popup">
            <!-- Close -->
            <button class="popup-close" @click="$emit('close')">
                ✕
            </button>

            <h2 class="popup-title">Luxury Villas</h2>

            <div class="villa-room-grid">
                <div v-for="room in rooms" :key="room.id" class="villa-room-card" @click="openGallery(room)">
                    <img :src="room.images?.[0]" :alt="room.name" class="villa-room-image">

                    <div class="villa-room-content">
                        <h3>{{ room.name }}</h3>
                        <p>{{ room.description }}</p>

                        <span class="villa-room-price">
                            {{ room.price }}
                        </span>
                    </div>
                </div>
            </div>
        </div>
        <RoomGalleryPopup :visible="showGallery" :room="selectedRoom" @close="closeGallery" />
    </div>
</template>

<script setup>
import { ref } from 'vue'
import RoomGalleryPopup from './RoomGalleryPopup.vue'

defineProps({
  visible: Boolean,
  rooms: Array
})

defineEmits(['close'])

const selectedRoom = ref(null)
const showGallery = ref(false)

const openGallery = (room) => {
  selectedRoom.value = room
  showGallery.value = true
}

const closeGallery = () => {
  showGallery.value = false
}
</script>

<style scoped>
.villa-popup-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    z-index: 9999;

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 20px;
}

.villa-popup {
    position: relative;
    width: 100%;
    max-width: 1200px;
    max-height: 90vh;

    overflow-y: auto;

    background: #fff;
    border-radius: 24px;
    padding: 40px;
}

.popup-close {
    position: absolute;
    top: 16px;
    right: 16px;

    border: none;
    background: transparent;
    font-size: 28px;
    cursor: pointer;
}

.popup-title {
    text-align: center;
    font-size: 36px;
    margin-bottom: 32px;
    color: #1f2937;
}

.villa-room-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 24px;
}

.villa-room-card {
    overflow: hidden;
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);

    transition: 0.3s;
}

.villa-room-card:hover {
    transform: translateY(-6px);
}

.villa-room-image {
    width: 100%;
    height: 220px;
    object-fit: cover;
}

.villa-room-content {
    padding: 20px;
}

.villa-room-content h3 {
    font-size: 22px;
    margin-bottom: 10px;
    color: #111827;
}

.villa-room-content p {
    color: #6b7280;
    line-height: 1.6;
    margin-bottom: 14px;
}

.villa-room-price {
    font-weight: bold;
    color: #c59d5f;
    font-size: 18px;
}
</style>