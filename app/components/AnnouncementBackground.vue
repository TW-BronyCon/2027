<script setup lang="ts">
const base = `${useRuntimeConfig().app.baseURL}background/`;
const sizes = "max(104vw, clamp(29rem, 155vw, 58rem))";
const backdrop = useTemplateRef("backdrop");
const stage = useTemplateRef("stage");
const canTravel = shallowRef(false);
let observer: ResizeObserver | undefined;

onMounted(() => {
  if (
    !backdrop.value ||
    !stage.value ||
    !CSS.supports(
      "(animation-timeline: scroll(root)) and (animation-range: 0px)",
    )
  ) {
    return;
  }

  const root = document.documentElement;
  const update = () => {
    // Keep the destination framing when there is too little room for a gentle pan.
    canTravel.value =
      root.scrollHeight - root.clientHeight >= root.clientHeight / 4;
  };

  observer = new ResizeObserver(update);
  observer.observe(backdrop.value);
  observer.observe(stage.value);
  update();
});

onUnmounted(() => observer?.disconnect());

// The scenery exports share the bottom edge of the 4096px artboard.
const layers = [
  { name: "sky", height: 1536 },
  { name: "rainbow", height: 1104 },
  { name: "mountains", height: 480 },
  { name: "city", height: 696 },
];
</script>

<template>
  <div
    ref="backdrop"
    class="backdrop"
    :class="{ 'backdrop--travel': canTravel }"
    aria-hidden="true"
  >
    <div ref="stage" class="stage">
      <div class="artboard">
        <div class="scenery">
          <div class="horizon">
            <img
              v-for="{ name, height } in layers"
              :key="name"
              class="layer"
              :class="name"
              :src="`${base}${name}-1536.webp`"
              :srcset="`${base}${name}-768.webp 768w, ${base}${name}-1536.webp 1536w`"
              :sizes="sizes"
              alt=""
              width="1536"
              :height="height"
            />
          </div>
          <img
            class="road"
            :src="`${base}road-1536.webp`"
            :srcset="`${base}road-768.webp 768w, ${base}road-1536.webp 1536w`"
            :sizes="sizes"
            alt=""
            width="1536"
            height="1794"
          />
        </div>
        <img
          class="mascot"
          :src="`${base}mascot-984.webp`"
          :srcset="`${base}mascot-492.webp 492w, ${base}mascot-984.webp 984w`"
          sizes="max(33.32vw, clamp(9.29rem, 49.65vw, 18.58rem))"
          alt=""
          width="984"
          height="1092"
        />
      </div>
    </div>
  </div>
</template>

<style scoped>
.backdrop {
  --floor: var(--scene-floor, 76dvh);
  position: absolute;
  z-index: -1;
  inset: 0;
  pointer-events: none;
}

.stage {
  position: sticky;
  inset-block-start: 0;
  block-size: 100vh;
  block-size: 100dvh;
  overflow: hidden;
  background: linear-gradient(#194b6d, #234779 62%, #102651);
}

.stage::after {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 50% 45%, transparent 28%, #100b2c4d 100%),
    linear-gradient(#0b173c73, #0b173c59 58%, #0c163d99 100%);
  content: "";
}

.artboard {
  --scene-zoom: var(--scene-rest-zoom, 1.24);
  --pivot-from-floor: -15cqw;
  /* Landing point on the painted road, measured from the scenery's zoom pivot. */
  --road-from-pivot: 6cqw;
  --road-offset: calc(
    var(--pivot-from-floor) + var(--road-from-pivot) * var(--scene-zoom)
  );
  --preferred-pan-y: max(0px, 87dvh - var(--floor));
  --road-limit: 70dvh;
  --scenery-pan-y: min(
    var(--preferred-pan-y),
    var(--road-limit) - var(--floor) - var(--road-offset)
  );
  position: absolute;
  container-type: inline-size;
  inset-block-end: calc(100% - var(--floor));
  inset-inline-start: 50%;
  /* Crop in toward the mascot and Taipei 101 on narrow, tall screens. */
  inline-size: max(104%, clamp(29rem, 155vw, 58rem));
  aspect-ratio: 1;
  translate: -50% 0;
}

.scenery,
.horizon {
  position: absolute;
  inset: 0;
}

.scenery {
  --pan-x: min(7vw, 5rem);
  --pan-y: var(--scenery-pan-y);
  --zoom: var(--scene-zoom);
  transform-origin: 50% calc(100% + var(--pivot-from-floor));
}

.horizon {
  mask-image: linear-gradient(#000 92%, transparent);
}

.layer,
.road {
  position: absolute;
  inline-size: 100%;
  block-size: auto;
}

.layer {
  inset: auto 0 0;
}

/* The road starts at y=3408 and extends past the common 4096px artboard. */
.road {
  inset: 83.203125% 0 auto;
}

.sky {
  mask-image: linear-gradient(transparent, #000 14%);
}

.rainbow {
  opacity: 0.52;
}

/* This crop starts at x=832 and ends 144px above the artboard's bottom. */
.mascot {
  --mascot-inset: 3.515625cqw;
  --pan-x: clamp(-3.5rem, -6vw, -1rem);
  --pan-y: calc(
    var(--scenery-pan-y) + var(--road-offset) + var(--mascot-inset)
  );
  --zoom: 0.52;
  position: absolute;
  inset-inline-start: 20.3125%;
  inset-block-end: var(--mascot-inset);
  inline-size: 32.03125%;
  block-size: auto;
  transform-origin: 50% 100%;
}

.sky,
.rainbow {
  /* Ease the distant sky against the camera move so it travels less than the city. */
  --pan-x: max(-2.5vw, -2rem);
  --pan-y: 0px;
  --zoom: 1;
}

.scenery,
.mascot,
.sky,
.rainbow {
  --destination: translate(var(--pan-x), var(--pan-y)) scale(var(--zoom));
  transform: var(--destination);
}

@media (max-width: 40rem) {
  .artboard {
    --preferred-pan-y: calc(56dvh - var(--floor));
    --road-limit: 49dvh;
  }
}

@media (min-width: 60rem) and (orientation: landscape) {
  .artboard {
    --road-from-pivot: 3.5cqw;
    --road-limit: max(52dvh, 100dvh - 15rem);
  }

  .scenery {
    --pan-x: min(9vw, 8rem);
  }

  .mascot {
    --pan-x: clamp(-24rem, -23vw, -13rem);
  }
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll(root)) and (animation-range: 0px) {
    .backdrop--travel :is(.scenery, .mascot, .sky, .rainbow) {
      /* Ease gently at the ends without rushing the middle of the scroll. */
      animation: scene-travel auto cubic-bezier(0.22, 0, 0.78, 1) both;
      animation-timeline: scroll(root);
    }
  }
}

@keyframes scene-travel {
  from {
    transform: translate(0, 0) scale(1);
  }

  to {
    transform: var(--destination);
  }
}
</style>
