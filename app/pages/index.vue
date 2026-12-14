<script setup lang="ts">
const { locale, t } = useI18n();
const {
  app: { baseURL },
  public: { siteOrigin },
} = useRuntimeConfig();
const siteBase = siteOrigin
  ? new URL(baseURL.replace(/\/?$/, "/"), siteOrigin)
  : new URL("https://twbronycon.org/2027/");
const title = computed(() => t("announcement.title"));
const description = computed(() => t("announcement.description"));
const shareUrl = computed(() =>
  locale.value === "en" ? new URL("en/", siteBase).href : siteBase.href,
);
const shareImage = new URL("og-2027.png", siteBase).href;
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
    <AnnouncementBackground />
    <main class="page-content">
      <header class="hero">
        <div class="announcement">
          <div class="event-heading">
            <h1 class="event-logo"><AnnouncementLogo /></h1>
            <time class="event-datetime" datetime="2027-08-14T09:00:00+08:00">
              <span class="event-date">{{ t("announcement.date") }}</span>
              <span class="event-time">{{ t("announcement.time") }}</span>
            </time>
          </div>
          <EventCountdown
            target-date="2027-08-14"
            target-time="09:00:00"
            time-zone="Asia/Taipei"
          />
        </div>
      </header>
      <div class="venue">
        <EventLocation class="venue-panel" />
      </div>
    </main>
    <SiteFooter class="page-footer" />
  </div>
</template>

<style scoped>
.page {
  --scene-floor: clamp(39rem, 165vw, 45rem);
  position: relative;
  isolation: isolate;
  display: grid;
  grid-template-rows: 1fr auto;
  min-block-size: 100vh;
  min-block-size: 100dvh;
  background: #102651;
}

.page-content,
.page-footer {
  position: relative;
}

.hero {
  position: relative;
  display: grid;
  align-items: start;
  justify-items: center;
  box-sizing: border-box;
  min-block-size: var(--scene-floor);
  padding: clamp(2.5rem, 6vw, 4.5rem) 1rem clamp(8rem, 38vw, 18rem);
  text-align: center;
}

.hero::before {
  position: absolute;
  inset: 0;
  background: linear-gradient(#0b2146bf, #0b2146a6 43%, transparent 78%);
  pointer-events: none;
  content: "";
}

.announcement,
.event-heading {
  display: grid;
  justify-items: center;
}

.announcement {
  position: relative;
  gap: clamp(1.5rem, 3vw, 2.5rem);
  min-inline-size: 0;
}

.event-heading {
  gap: 0.85rem;
}

.event-logo {
  margin: 0;
}

.venue {
  display: grid;
  justify-items: center;
  padding: clamp(1.5rem, 4vw, 3.5rem) 1rem;
}

.venue-panel {
  border-radius: 1rem;
  background: #0b2146b8;
}

@media (max-width: 28rem) {
  .announcement {
    max-inline-size: 17rem;
  }
}

@media (min-width: 60rem) and (orientation: landscape) {
  .page {
    --scene-floor: max(31rem, 49vw);
  }

  .hero {
    grid-template-columns: 1fr minmax(0, 1fr);
    align-items: center;
    padding: 0 2rem;
  }

  .hero::before {
    background:
      radial-gradient(
        ellipse 43% 55% at 75% 50%,
        #0b2146e6 38%,
        #0b2146a6 68%,
        transparent
      ),
      linear-gradient(90deg, transparent 44%, #0b21464d 64%, #0b21465c);
    mask-image: linear-gradient(#000 80%, transparent);
  }

  .announcement {
    grid-column: 2;
    inline-size: 100%;
    padding-block: 3rem;
  }

  @media (width < 75rem) {
    .announcement {
      max-inline-size: 21rem;
    }
  }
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
