<template>
  <div class="panel">
    <h2>{{ $t('contact') }}</h2>
    <div class="contact-card-list">
      <div class="contact-card" v-for="(item, idx) in contactList" :key="idx">
        <div class="contact-label">
          <Icon :icon="item.icon" class="contact-icon" />
          {{ item.label }}
        </div>
        <div class="contact-value">
          <a v-if="item.link" :href="item.link" target="_blank" rel="noopener noreferrer">
            {{ item.value }}
          </a>
          <span v-else>{{ item.value }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue'
import { useSiteData } from '@/composables/useSiteData.js'
const { contactList } = useSiteData()
</script>