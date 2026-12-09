<template>
  <div class="panel" :class="{ 'panel-horizontal': horizontal }">
    <h2 v-if="!horizontal">{{ $t('projects') }}</h2>
    <div class="project-card-list" :class="{ 'card-list-horizontal': horizontal }">
      <div class="project-card" v-for="(item, idx) in displayedProjects" :key="idx">
        <h3 :title="item.title">{{ item.title }}</h3>
        <div
          style="color:#718096; font-size:15px; margin-bottom:8px;"
          :title="[item.projectNo, item.role, item.time].filter(Boolean).join(' | ')"
        >
          <span v-if="item.projectNo">{{ item.projectNo }} &nbsp;|&nbsp; </span>
          <span v-if="item.role">{{ item.role }} &nbsp;|&nbsp; </span>
          <span v-if="item.time">{{ item.time }}</span>
        </div>
        <p :title="item.desc">{{ item.desc }}</p>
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

const { projectList } = useSiteData()

const displayedProjects = computed(() => {
  const list = projectList.value ?? projectList
  return props.limit > 0 ? list.slice(0, props.limit) : list
})
</script>