<script setup lang="ts">
const base = `${useRuntimeConfig().app.baseURL}background/`;
const sizes = "max(104vw, clamp(29rem, 155vw, 58rem))";

// The scenery exports share the bottom edge of the 4096px artboard.
const layers = [
  { name: "sky", height: 1536 },
  { name: "rainbow", height: 1104 },
  { name: "mountains", height: 480 },
  { name: "city", height: 696 },
];
</script>

<template>
  <div class="backdrop" aria-hidden="true">
    <div class="stage">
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
  position: absolute;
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
  background: linear-gradient(transparent 66%, #102651a6);
  content: "";
}

.artboard {
  position: absolute;
  inset-block-end: calc(100% - var(--scene-floor));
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
  transform-origin: 50% 85%;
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
  position: absolute;
  inset-inline-start: 20.3125%;
  inset-block-end: 3.515625%;
  inline-size: 32.03125%;
  block-size: auto;
  transform-origin: 50% 100%;
}

@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: scroll(root)) {
    .scenery,
    .mascot {
      /* Ease gently at the ends without rushing the middle of the scroll. */
      animation: scene-travel auto cubic-bezier(0.22, 0, 0.78, 1) both;
      animation-timeline: scroll(root);
    }

    .scenery {
      --pan-x: min(7vw, 5rem);
      --pan-y: max(0px, 87dvh - var(--scene-floor));
      --zoom: 1.24;
    }

    .mascot {
      --pan-x: clamp(-3.5rem, -6vw, -1rem);
      --pan-y: calc(70dvh - var(--scene-floor));
      --zoom: 0.52;
    }

    @media (min-width: 60rem) and (orientation: landscape) {
      .scenery {
        --pan-x: min(9vw, 8rem);
      }

      .mascot {
        --pan-x: clamp(-24rem, -23vw, -13rem);
        --pan-y: calc(100dvh - 12rem - var(--scene-floor));
      }
    }
  }
}

@keyframes scene-travel {
  from {
    transform: translate(0, 0) scale(1);
  }

  to {
    transform: translate(var(--pan-x), var(--pan-y)) scale(var(--zoom));
  }
}
</style>
