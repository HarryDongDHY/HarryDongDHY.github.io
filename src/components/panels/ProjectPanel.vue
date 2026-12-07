<template>
  <div class="panel">
    <h2>{{ $t('projects') }}</h2>
    <div class="project-card" v-for="(item, idx) in projectList" :key="idx">
      <h3>{{ item.title }}</h3>
      <div style="color:#718096; font-size:15px; margin-bottom:8px;">
        <span v-if="item.projectNo">{{ item.projectNo }} &nbsp;|&nbsp; </span>
        <span v-if="item.role">{{ item.role }} &nbsp;|&nbsp; </span>
        <span v-if="item.time">{{ item.time }}</span>
      </div>
      <p>{{ item.desc }}</p>
    </div>
  </div>
</template>

<script setup>
import { useSiteData } from '@/composables/useSiteData.js'
const { projectList } = useSiteData()
</script>