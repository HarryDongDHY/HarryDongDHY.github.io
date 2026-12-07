<template>
  <div class="panel">
    <h2>{{ $t('news') }}</h2>
    <div class="news-card-list">
      <div class="news-card" v-for="(item, idx) in newsList" :key="idx">
        <div class="news-img-wrap">
          <img class="news-img" :src="item.img" alt="news" />
        </div>
        <div class="news-body">
          <h3 class="news-title">{{ item.title }}</h3>
          <div class="news-date">{{ item.date }}</div>
          <p class="news-desc">{{ item.desc }}</p>
          <a v-if="item.link" class="news-link" :href="item.link" target="_blank" rel="noopener noreferrer">
            {{ $t('viewDetail') }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSiteData } from '@/composables/useSiteData.js'
const { newsList } = useSiteData()
</script>