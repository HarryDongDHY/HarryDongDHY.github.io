<template>
  <div class="panel" :class="{ 'panel-horizontal': horizontal }">
    <h2 v-if="!horizontal">{{ $t('news') }}</h2>
    <div class="news-card-list" :class="{ 'card-list-horizontal': horizontal }">
      <div class="news-card" v-for="(item, idx) in displayedNews" :key="idx">
        <div class="news-img-wrap">
          <img class="news-img" :src="item.img" alt="news" />
        </div>
        <div class="news-body">
          <h3 class="news-title" :title="item.title">{{ item.title }}</h3>
          <div class="news-date" :title="item.date">{{ item.date }}</div>
          <p class="news-desc" :title="item.desc">{{ item.desc }}</p>
          <a v-if="item.link" class="news-link" :href="item.link" target="_blank" rel="noopener noreferrer">
            {{ $t('viewDetail') }}
          </a>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useSiteData } from '@/composables/useSiteData.js'

const props = defineProps({
  limit: { type: Number, default: 0 },
  horizontal: { type: Boolean, default: false }
})

const { newsList } = useSiteData()

const displayedNews = computed(() => {
  const list = newsList.value ?? newsList
  return props.limit > 0 ? list.slice(0, props.limit) : list
})
</script>