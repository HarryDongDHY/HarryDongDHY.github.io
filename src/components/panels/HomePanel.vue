<template>
  <div class="panel">
    <h2>{{ $t('home') }}</h2>
    <div v-for="(item, idx) in aboutList" :key="idx" v-html="item.content"></div>
  </div>
</template>

<script setup>
import { useSiteData } from '@/composables/useSiteData.js'
const { aboutList } = useSiteData()
</script>