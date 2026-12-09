<template>
  <div class="panel" :class="{ 'panel-horizontal': horizontal }">
    <h2 v-if="!horizontal">{{ $t('contact') }}</h2>
    <div class="contact-card-list" :class="{ 'card-list-horizontal': horizontal }">
      <div class="contact-card" v-for="(item, idx) in displayedContacts" :key="idx">
        <div class="contact-label" :title="item.label">
          <Icon :icon="item.icon" class="contact-icon" />
          {{ item.label }}
        </div>
        <div class="contact-value" :title="item.value">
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
import { computed } from 'vue'
import { Icon } from '@iconify/vue'
import { useSiteData } from '@/composables/useSiteData.js'

const props = defineProps({
  limit: { type: Number, default: 0 },
  horizontal: { type: Boolean, default: false }
})

const { contactList } = useSiteData()

const displayedContacts = computed(() => {
  const list = contactList.value ?? contactList
  return props.limit > 0 ? list.slice(0, props.limit) : list
})
</script>