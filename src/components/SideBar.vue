<template>
  <div class="sidebar">
    <img class="avatar" src="/pic/HarryDong.jpg" :alt="$t('avatarAlt')" />
    <div class="name">{{ $t('name') }}</div>
    <div class="bio">{{ $t('bio') }}</div>
    <div class="links">
      <a href="https://github.com/HarryDongDHY" target="_blank">
        <Icon icon="mdi:github" class="link-icon" /> GitHub
      </a>
      <a href="mailto:mp2409035@stu.nau.edu.cn">
        <Icon icon="mdi:email-outline" class="link-icon" /> Email
      </a>
    </div>
  </div>
</template>

<script setup>
import { Icon } from '@iconify/vue'
</script>