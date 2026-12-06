<script setup lang="ts">
import { computed } from "vue";

interface CountdownUnit {
  key: "days" | "hours" | "minutes" | "seconds";
  value: string;
  label: string;
}

const { targetDate, targetTime, timeZone, endDate, endTime } = defineProps<{
  targetDate: string;
  targetTime: string;
  timeZone: string;
  endDate?: string;
  endTime?: string;
}>();

const { t } = useI18n();
const { ready, status, days, hours, minutes, seconds } = useCountdown({
  targetDate,
  targetTime,
  timeZone,
  endDate,
  endTime,
});

const statusMessage = computed(() =>
  status.value ? t(`countdown.${status.value}`) : "",
);

const formatNumber = (num: number): string => String(num).padStart(2, "0");

const units = computed<CountdownUnit[]>(() => {
  const list: CountdownUnit[] = [];
  if (days.value > 0) {
    list.push({
      key: "days",
      value: formatNumber(days.value),
      label: t("countdown.days"),
    });
  }
  if (days.value > 0 || hours.value > 0) {
    list.push({
      key: "hours",
      value: formatNumber(hours.value),
      label: t("countdown.hours"),
    });
  }
  if (days.value > 0 || hours.value > 0 || minutes.value > 0) {
    list.push({
      key: "minutes",
      value: formatNumber(minutes.value),
      label: t("countdown.minutes"),
    });
  }
  list.push({
    key: "seconds",
    value: formatNumber(seconds.value),
    label: t("countdown.seconds"),
  });
  return list;
});
</script>

<template>
  <section class="countdown-section" :aria-label="t('countdown.title')">
    <p v-if="!statusMessage" class="countdown-title">
      {{ t("countdown.title") }}
    </p>
    <div class="countdown-area">
      <template v-if="ready">
        <p v-if="statusMessage" class="countdown-message" role="status">
          {{ statusMessage }}
        </p>
        <div v-else class="countdown-grid" role="timer" aria-live="off">
          <div v-for="unit in units" :key="unit.key" class="countdown-card">
            <div class="countdown-number-wrapper">
              <Transition name="digit-slide">
                <span :key="unit.value" class="countdown-number">{{
                  unit.value
                }}</span>
              </Transition>
            </div>
            <span class="countdown-label">{{ unit.label }}</span>
          </div>
        </div>
      </template>
    </div>
  </section>
</template>

<style scoped>
.countdown-section {
  display: grid;
  justify-items: center;
  gap: 0.75rem;
  inline-size: 100%;
}

.countdown-title {
  margin: 0;
  font-size: clamp(1rem, 0.9rem + 0.6vw, 1.25rem);
  font-weight: 600;
  color: #d0f4ff;
  letter-spacing: 0.08em;
  text-shadow: 0 1px 3px #0a235c;
}

.countdown-area {
  display: grid;
  place-items: center;
  min-block-size: 6.5rem;
  inline-size: 100%;
}

.countdown-grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: clamp(0.5rem, 2vw, 1rem);
}

.countdown-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.35rem;
  min-inline-size: clamp(4.75rem, 14vw, 6.25rem);
  padding: clamp(0.65rem, 1.5vw, 0.9rem) clamp(0.75rem, 2vw, 1.25rem);
  /* background: #10265180; */
  /* border: 1px solid #ffffff2e; */
  /* border-radius: 0.75rem; */
  /* backdrop-filter: blur(8px); */
  /* box-shadow: 0 8px 24px #0a235c40; */
}

.countdown-number-wrapper {
  position: relative;
  overflow: hidden;
  inline-size: 100%;
  block-size: clamp(2.1rem, 5vw, 2.85rem);
}

.countdown-number {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: clamp(1.75rem, 4vw, 2.35rem);
  font-weight: 700;
  line-height: 1;
  color: #ffffff;
  font-variant-numeric: tabular-nums;
  text-shadow:
    0 0 0.5em #a5ecff99,
    0 2px 4px #0a235c;
}

.countdown-label {
  font-size: clamp(0.75rem, 1.6vw, 0.875rem);
  font-weight: 500;
  color: #d0f4ff;
  letter-spacing: 0.05em;
}

.countdown-message {
  margin: 0;
  font-size: clamp(1.25rem, 2.5vw, 1.75rem);
  font-weight: 600;
  color: #d0f4ff;
  text-shadow: 0 1px 3px #0a235c;
}

@media (prefers-reduced-motion: no-preference) {
  .countdown-card {
    opacity: 0;
    animation: fadeInUp 0.55s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
  }

  .countdown-card:nth-child(1) {
    animation-delay: 0.05s;
  }

  .countdown-card:nth-child(2) {
    animation-delay: 0.12s;
  }

  .countdown-card:nth-child(3) {
    animation-delay: 0.19s;
  }

  .countdown-card:nth-child(4) {
    animation-delay: 0.26s;
  }

  .digit-slide-enter-active,
  .digit-slide-leave-active {
    transition:
      transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
      opacity 0.35s ease;
  }

  .digit-slide-enter-from {
    transform: translateY(-100%);
    opacity: 0;
  }

  .digit-slide-leave-to {
    transform: translateY(100%);
    opacity: 0;
  }
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
