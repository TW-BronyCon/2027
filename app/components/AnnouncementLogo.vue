<script setup lang="ts">
const { t } = useI18n();
const base = useRuntimeConfig().app.baseURL;
</script>

<template>
  <img
    class="announcement-logo"
    :src="`${base}background/title-800.webp`"
    :alt="t('announcement.logoAlt')"
    width="800"
    height="643"
  />
</template>

<style scoped>
.announcement-logo {
  display: block;
  inline-size: clamp(8.5rem, 26vw, 18.5rem);
  block-size: auto;
}
</style>
