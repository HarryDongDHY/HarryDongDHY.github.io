<template>
  <div class="panel">
    <h2>{{ $t('life') }}</h2>
    <div class="friend-circle">
      <div class="moment-item" v-for="(item, idx) in lifeList" :key="idx">
        <div class="moment-header">
          <span class="moment-name">{{ $t('fullName') }}</span>
        </div>
        <div class="moment-content">{{ item.content }}</div>
        <div class="moment-img-wrap" v-if="item.images && item.images.length > 0">
          <img
            class="moment-img"
            v-for="(img, i) in item.images"
            :key="i"
            :src="img"
            alt="life photo"
            @click="openPreview(item.images, i)"
          />
        </div>
        <div class="moment-footer">
          <span class="moment-date">{{ item.date }}</span>
          <span class="moment-location" v-if="item.location"> &nbsp; {{ item.location }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useImagePreview } from '@/composables/useImagePreview.js'
import { useSiteData } from '@/composables/useSiteData.js'

const { lifeList } = useSiteData()
const { openPreview } = useImagePreview()
</script>