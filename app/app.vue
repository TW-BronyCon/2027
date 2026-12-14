<script setup lang="ts">
import type Lenis from "lenis";

const router = useRouter();
const localeHead = useLocaleHead({ seo: true });
const baseURL = useRuntimeConfig().app.baseURL;
const icon = `${baseURL}favicon.ico`;
const googleTag = "G-QN69QWDCDV";

useHead(() => ({
  ...localeHead.value,
  link: [
    ...(localeHead.value.link ?? []).map((link) =>
      link.href === `https://twbronycon.org${baseURL.slice(0, -1)}`
        ? { ...link, href: `${link.href}/` }
        : link,
    ),
    { rel: "icon", href: icon },
  ],
}));

if (baseURL === "/2027/") {
  useHead({
    script: [
      {
        innerHTML: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${googleTag}');
        `,
      },
      {
        src: `https://www.googletagmanager.com/gtag/js?id=${googleTag}`,
        async: true,
        fetchpriority: "low",
      },
    ],
  });
}

let disposeWheelSmoothing: (() => void) | undefined;

onMounted(() => {
  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const lifetime = new AbortController();
  const { signal } = lifetime;
  let lenis: Lenis | undefined;

  async function updateWheelSmoothing() {
    if (!motion.matches) {
      lenis?.destroy();
      lenis = undefined;
      return;
    }

    const { default: Lenis } = await import("lenis");
    if (!signal.aborted && motion.matches && !lenis) {
      // Keep the document as the scroller and the map iframe interactive.
      lenis = new Lenis({
        autoRaf: true,
        lerp: 0.26,
        smoothWheel: true,
        syncTouch: false,
        anchors: false,
      });
    }
  }

  // Native keyboard scrolling, fragment jumps, and history restoration
  // should take over even if the last wheel gesture is still settling.
  function resetWheel() {
    if (lenis?.isScrolling === "smooth") lenis.reset();
  }

  const scrollKeys = new Set([
    "ArrowDown",
    "ArrowUp",
    "End",
    "Home",
    "PageDown",
    "PageUp",
    " ",
    "Tab",
  ]);
  window.addEventListener(
    "keydown",
    (event) => {
      if (scrollKeys.has(event.key)) resetWheel();
    },
    { capture: true, signal },
  );
  window.addEventListener(
    "click",
    (event) => {
      if (event.target instanceof Element && event.target.closest("a[href]")) {
        resetWheel();
      }
    },
    { capture: true, signal },
  );
  const removeNavigationGuard = router.beforeEach(resetWheel);
  motion.addEventListener("change", updateWheelSmoothing, { signal });
  void updateWheelSmoothing();

  disposeWheelSmoothing = () => {
    lifetime.abort();
    removeNavigationGuard();
    lenis?.destroy();
  };
});

onBeforeUnmount(() => disposeWheelSmoothing?.());
</script>

<template>
  <div class="site-shell">
    <AnnouncementBackground />
    <NuxtPage />
  </div>
</template>

<style scoped>
.site-shell {
  --scene-floor: clamp(39rem, 165vw, 45rem);
  position: relative;
  isolation: isolate;
  min-block-size: 100vh;
  min-block-size: 100dvh;
  background: #102651;
}

@media (min-width: 60rem) and (orientation: landscape) {
  .site-shell {
    --scene-floor: max(31rem, 49vw);
  }
}
</style>

<style>
:root {
  color-scheme: dark;
  font-family: system-ui, sans-serif;
  color: #f4f4f5;
  background: #151517;
}

body {
  margin: 0;
}
</style>
