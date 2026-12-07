<template>
  <div class="container" ref="containerRef">
    <HeaderTabs v-model="activeTab" @height-change="setContainerPadding" />

    <div class="main-wrap">
      <SideBar />

      <div class="content-wrap">
        <div class="tab-panel">
          <HomePanel v-if="activeTab === 'home'" />
          <NewsPanel v-if="activeTab === 'news'" />
          <ProjectPanel v-if="activeTab === 'project'" />
          <ResearchPanel v-if="activeTab === 'research'" />
          <HonorPanel v-if="activeTab === 'honor'" />
          <LifePanel v-if="activeTab === 'life'" />
          <ContactPanel v-if="activeTab === 'contact'" />
        </div>
      </div>
    </div>

    <div class="footer">{{ $t('footer') }}</div>

    <ImagePreview />
  </div>
</template>

<script setup>
import '@/assets/css/base.css'
import '@/assets/css/layout.css'
import '@/assets/css/components.css'

import { ref, watch, onMounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'

import HeaderTabs from '@/components/HeaderTabs.vue'
import SideBar from '@/components/SideBar.vue'
import ImagePreview from '@/components/ImagePreview.vue'
import HomePanel from '@/components/panels/HomePanel.vue'
import NewsPanel from '@/components/panels/NewsPanel.vue'
import ProjectPanel from '@/components/panels/ProjectPanel.vue'
import ResearchPanel from '@/components/panels/ResearchPanel.vue'
import HonorPanel from '@/components/panels/HonorPanel.vue'
import LifePanel from '@/components/panels/LifePanel.vue'
import ContactPanel from '@/components/panels/ContactPanel.vue'

const { t, locale } = useI18n()

const activeTab = ref(localStorage.getItem('curTab') || 'home')
watch(activeTab, () => localStorage.setItem('curTab', activeTab.value))

const containerRef = ref(null)
const setContainerPadding = (height) => {
  if (containerRef.value) {
    containerRef.value.style.paddingTop = `${height + 20}px`
  }
}

onMounted(() => {
  document.title = t('title')
  document.documentElement.lang = locale.value === 'zh' ? 'zh-CN' : 'en'
})
</script>