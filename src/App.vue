<template>
  <div class="container" ref="containerRef">
    <HeaderTabs v-model="activeTab" @height-change="setContainerPadding" />

    <div class="main-wrap">
      <SideBar />

      <div class="content-wrap">
        <div class="tab-panel">
          <!-- 主页：Home + 新闻/项目/科研成果/联系方式（横向三项 + 更多） -->
          <template v-if="activeTab === 'home'">
            <section id="home" class="home-section">
              <HomePanel />
            </section>

            <section id="news" class="home-section">
              <div class="home-section-head">
                <h2>{{ $t('news') }}</h2>
                <button class="more-btn" @click="activeTab = 'news'">{{ $t('more') }} <Icon icon="lucide:arrow-right" style="margin-left: 4px; vertical-align: middle;" /></button>
              </div>
              <NewsPanel :limit="3" horizontal />
            </section>

            <section id="project" class="home-section home-project">
              <div class="home-section-head">
                <h2>{{ $t('projects') }}</h2>
                <button class="more-btn" @click="activeTab = 'project'">{{ $t('more') }} <Icon icon="lucide:arrow-right" style="margin-left: 4px; vertical-align: middle;" /></button>
              </div>
              <ProjectPanel :limit="3" horizontal/>
            </section>

            <section id="contact" class="home-section">
              <div class="home-section-head">
                <h2>{{ $t('contact') }}</h2>
                <button class="more-btn" @click="activeTab = 'contact'">{{ $t('more') }} <Icon icon="lucide:arrow-right" style="margin-left: 4px; vertical-align: middle;" /></button>
              </div>
              <div class="home-contact">
                <div class="home-contact-left">
                  <p class="home-contact-title">{{ $t('contactWelcome') }}</p>
                  <p class="home-contact-desc">{{ $t('contactWelcomeDesc') }}</p>
                </div>
                <div class="home-contact-right">
                  <ContactPanel :limit="3" horizontal/>
                </div>
              </div>
            </section>
          </template>

          <!-- 其他 Tab：仍然单独显示对应模块，完整列表 -->
          <NewsPanel v-else-if="activeTab === 'news'" />
          <ProjectPanel v-else-if="activeTab === 'project'" />
          <ResearchPanel v-else-if="activeTab === 'research'" />
          <HonorPanel v-else-if="activeTab === 'honor'" />
          <LifePanel v-else-if="activeTab === 'life'" />
          <ContactPanel v-else-if="activeTab === 'contact'" />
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

import { Icon } from '@iconify/vue'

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