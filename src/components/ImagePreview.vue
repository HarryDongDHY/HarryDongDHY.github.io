<template>
  <transition name="preview-fade">
    <div v-if="preview.show" class="preview-overlay" @click.self="closePreview">
      <div class="preview-container">
        <img :src="preview.images[preview.index]" class="preview-img" alt="大图预览" />
        <button class="preview-btn prev" @click.stop="prevImage" v-if="preview.images.length > 1">‹</button>
        <button class="preview-btn next" @click.stop="nextImage" v-if="preview.images.length > 1">›</button>
        <button class="preview-close" @click.stop="closePreview">×</button>
      </div>
    </div>
  </transition>
</template>

<script setup>
import { ref, provide, onMounted, onUnmounted } from 'vue'

const preview = ref({ show: false, images: [], index: 0 })

const openPreview = (images, idx) => {
  preview.value = { show: true, images, index: idx }
  document.body.style.overflow = 'hidden'
}
const closePreview = () => {
  preview.value.show = false
  document.body.style.overflow = ''
}
const prevImage = () => {
  preview.value.index =
    preview.value.index <= 0 ? preview.value.images.length - 1 : preview.value.index - 1
}
const nextImage = () => {
  preview.value.index =
    preview.value.index >= preview.value.images.length - 1 ? 0 : preview.value.index + 1
}
const handleKeydown = (e) => {
  if (e.key === 'Escape') closePreview()
}

provide('openPreview', openPreview)

onMounted(() => window.addEventListener('keydown', handleKeydown))
onUnmounted(() => window.removeEventListener('keydown', handleKeydown))
</script>