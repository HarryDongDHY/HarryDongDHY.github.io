// src/composables/useImagePreview.js
import { ref } from 'vue'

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
    preview.value.index <= 0
      ? preview.value.images.length - 1
      : preview.value.index - 1
}
const nextImage = () => {
  preview.value.index =
    preview.value.index >= preview.value.images.length - 1
      ? 0
      : preview.value.index + 1
}

export function useImagePreview() {
  return { preview, openPreview, closePreview, prevImage, nextImage }
}
