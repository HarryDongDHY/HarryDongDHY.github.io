<template>
  <div class="panel">
    <h2>{{ $t('honor') }}</h2>
    <div class="honor-list-wrap">
      <div class="project-card" v-for="(item, idx) in honorList" :key="idx">
        {{ item.title }}（{{ item.year }}）
      </div>
    </div>
  </div>
</template>

<script setup>
import { useSiteData } from '@/composables/useSiteData.js'
const { honorList } = useSiteData()
</script>