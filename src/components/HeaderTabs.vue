<template>
  <div class="tabs-wrap" ref="tabsWrapRef" :class="{ scrolled: isScrolled }">
    <div class="header-brand-group" @click="emit('update:modelValue', 'home')">
      <img class="header-logo" src="/logo.png" alt="logo" />
      <div class="tab-brand">{{ $t('fullName') }}</div>
    </div>

    <div class="tabs">
      <button
        v-for="item in tabList"
        :key="item.key"
        :class="{ tabItem: true, active: modelValue === item.key }"
        @click="emit('update:modelValue', item.key)"
      >
        {{ $t(item.labelKey) }}
      </button>
    </div>

    <div class="lang-switch">
      <button :class="{ active: $i18n.locale === 'zh' }" @click="changeLang('zh')">中文</button>
      <button :class="{ active: $i18n.locale === 'en' }" @click="changeLang('en')">English</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue'
import { useI18n } from 'vue-i18n'

const props = defineProps({
  modelValue: { type: String, required: true }
})
const emit = defineEmits(['update:modelValue', 'height-change'])

const { t, locale } = useI18n()

const tabList = [
  { key: 'home', labelKey: 'tabHome' },
  { key: 'news', labelKey: 'tabNews' },
  { key: 'project', labelKey: 'tabProject' },
  { key: 'research', labelKey: 'tabResearch' },
  { key: 'honor', labelKey: 'tabHonor' },
  { key: 'life', labelKey: 'tabLife' },
  { key: 'contact', labelKey: 'tabContact' },
]

const changeLang = (lang) => {
  locale.value = lang
  localStorage.setItem('siteLang', lang)
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en'
  document.title = t('title')
}

const isScrolled = ref(false)
const handleScroll = () => {
  isScrolled.value = window.scrollY > 10
}

const tabsWrapRef = ref(null)
const reportHeight = () => {
  if (!tabsWrapRef.value) return
  emit('height-change', tabsWrapRef.value.offsetHeight)
}

onMounted(async () => {
  await nextTick()
  reportHeight()
  window.addEventListener('resize', reportHeight)
  window.addEventListener('scroll', handleScroll)
})
onUnmounted(() => {
  window.removeEventListener('resize', reportHeight)
  window.removeEventListener('scroll', handleScroll)
})
</script>