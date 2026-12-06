<script setup lang="ts">
const { t } = useI18n();
</script>

<template>
  <section class="location-card" aria-labelledby="location-title">
    <h2 id="location-title" class="location-title">
      {{ t("location.title") }}
    </h2>
    <p class="location-name">{{ t("location.name") }}</p>
    <p class="location-address">{{ t("location.address") }}</p>
    <iframe
      class="location-map"
      :title="t('location.mapTitle')"
      loading="lazy"
      allowfullscreen
      referrerpolicy="no-referrer-when-downgrade"
      src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d903.4343855604266!2d121.4858447!3d25.0768833!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3442a8d751f69539%3A0x3363e968c8ea913!2zQXNpIFNwYWNlIFJlbnRhbCDpmL_mlq_nlJ_mtLvnqbrplpPloLTlnLDlh7rnp58!5e0!3m2!1szh-TW!2stw!4v1777220130926!5m2!1szh-TW!2stw"
    />
  </section>
</template>

<style scoped>
.location-card {
  box-sizing: border-box;
  inline-size: 100%;
  max-inline-size: 46rem;
  padding: clamp(1.25rem, 3vw, 1.75rem);
  /* background: #10265180; */
  /* border: 1px solid #ffffff2e; */
  /* border-radius: 1rem; */
  /* backdrop-filter: blur(8px); */
  /* box-shadow: 0 12px 32px #0a235c40; */
  text-align: center;
}

.location-title {
  margin: 0;
  font-size: clamp(1.25rem, 1.1rem + 0.8vw, 1.65rem);
  color: #ffffff;
  text-shadow: 0 1px 3px #0a235c;
}

.location-name {
  margin: 0.75rem 0 0;
  font-size: clamp(1.05rem, 1rem + 0.4vw, 1.25rem);
  font-weight: 600;
  color: #d0f4ff;
}

.location-address {
  margin: 0.35rem 0 0;
  font-size: clamp(0.9rem, 0.85rem + 0.25vw, 1rem);
  color: #f4f4f5e0;
  text-wrap: balance;
}

.location-map {
  display: block;
  inline-size: 100%;
  block-size: clamp(16rem, 42vw, 24rem);
  margin-block-start: 1.25rem;
  border: 0;
  border-radius: 0.75rem;
  background: #0a235c66;
}
</style>
