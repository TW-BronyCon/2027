<script setup lang="ts">
const { locale, t } = useI18n();
const title = computed(() => t("announcement.title"));
const description = computed(() => t("announcement.description"));
const shareUrl = computed(() =>
  locale.value === "en"
    ? "https://twbronycon.org/2027/en/"
    : "https://twbronycon.org/2027/",
);
const shareImage = "https://twbronycon.org/2027/og-2027.png";
const imageAlt = computed(() => t("announcement.shareImageAlt"));

useSeoMeta({
  title,
  description,
  ogType: "website",
  ogTitle: title,
  ogUrl: shareUrl,
  ogDescription: description,
  ogImage: shareImage,
  ogImageType: "image/png",
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageAlt: imageAlt,
  twitterCard: "summary_large_image",
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: shareImage,
  twitterImageAlt: imageAlt,
});
</script>

<template>
  <div class="page">
    <main class="teaser">
      <header class="hero">
        <h1 class="headline">{{ t("announcement.headline") }}</h1>
        <time class="event-datetime" datetime="2027-08-14T09:00:00+08:00">
          <span class="event-date">{{ t("announcement.date") }}</span>
          <span class="event-time">{{ t("announcement.time") }}</span>
        </time>
      </header>
      <EventCountdown
        target-date="2027-08-14"
        target-time="09:00:00"
        time-zone="Asia/Taipei"
      />
      <EventLocation />
    </main>
    <SiteFooter />
  </div>
</template>

<style scoped>
.page {
  display: grid;
  grid-template-rows: 1fr auto;
  min-block-size: 100vh;
  min-block-size: 100dvh;
  background: linear-gradient(to bottom left, #1742b070, #4dd0ff82);
}

.teaser {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: clamp(1.5rem, 3vw, 2.5rem);
  padding: clamp(2.5rem, 6vw, 4.5rem) 1.5rem;
  text-align: center;
}

.hero {
  display: grid;
  justify-items: center;
  gap: 0.85rem;
}

.headline {
  max-inline-size: 24ch;
  margin: 0;
  font-size: clamp(1.75rem, 1.25rem + 2vw, 3.5rem);
  line-height: 1.2;
  text-wrap: balance;
  text-shadow: 0 1px 3px #0a235c;
}

.event-datetime {
  display: inline-flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: baseline;
  gap: 0.35rem 0.65rem;
  font-size: clamp(1.15rem, 1rem + 0.85vw, 1.75rem);
  font-weight: 600;
  color: #ffffff;
  text-shadow: 0 1px 3px #0a235c;
}

.event-time {
  font-size: 0.82em;
  color: #d0f4ff;
}
</style>
