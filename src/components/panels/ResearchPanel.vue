<template>
  <div class="panel">
    <h2>{{ $t('research') }}</h2>
    <section class="research-section">
      <h3 class="research-subtitle">{{ $t('papers') }}</h3>
      <div class="pub-list">
        <div class="project-card" v-for="(item, idx) in pubList" :key="idx">
          <div v-html="item.content"></div>
        </div>
      </div>
    </section>
    <section class="research-section">
      <h3 class="research-subtitle">{{ $t('patents') }}</h3>
      <div class="pub-list">
        <div class="project-card" v-for="(item, idx) in patentList" :key="idx">
          <div v-html="item.content"></div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { useSiteData } from '@/composables/useSiteData.js'
const { pubList, patentList } = useSiteData()
</script>