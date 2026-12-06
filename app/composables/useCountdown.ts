import { onMounted, onUnmounted, readonly, shallowRef } from "vue";

export type CountdownStatus = "" | "eventStarted" | "eventEnded";

export interface UseCountdownOptions {
  targetDate: string;
  targetTime: string;
  timeZone: string;
  endDate?: string;
  endTime?: string;
}

interface TemporalDurationLike {
  readonly days: number;
  readonly hours: number;
  readonly minutes: number;
  readonly seconds: number;
  total(options: { unit: "millisecond" }): number;
}

interface TemporalZonedDateTimeLike {
  until(
    other: TemporalZonedDateTimeLike,
    options: {
      largestUnit: "day";
      smallestUnit: "second";
      roundingMode: "trunc";
    },
  ): TemporalDurationLike;
}

interface TemporalInstantLike {
  add(duration: { milliseconds: number }): TemporalInstantLike;
  toZonedDateTimeISO(timeZone: string): TemporalZonedDateTimeLike;
  until(other: TemporalInstantLike): TemporalDurationLike;
}

interface TemporalApi {
  PlainDate: {
    from(item: string): {
      toPlainDateTime(time: string): {
        toZonedDateTime(timeZone: string): TemporalZonedDateTimeLike;
      };
    };
  };
  Now: {
    instant(): TemporalInstantLike;
  };
  Instant: {
    from(item: string): TemporalInstantLike;
  };
  ZonedDateTime: {
    compare(
      one: TemporalZonedDateTimeLike,
      two: TemporalZonedDateTimeLike,
    ): number;
  };
}

function getGlobalTemporal(): TemporalApi | undefined {
  return (globalThis as { Temporal?: TemporalApi }).Temporal;
}

async function loadTemporal(): Promise<TemporalApi> {
  const existing = getGlobalTemporal();
  if (existing !== undefined) {
    return existing;
  }

  const mod = await import("temporal-polyfill");
  const polyfilled = mod.Temporal as unknown as TemporalApi;
  (globalThis as { Temporal?: TemporalApi }).Temporal = polyfilled;
  return polyfilled;
}

function isAbortError(error: unknown): boolean {
  return error instanceof DOMException && error.name === "AbortError";
}

function extractDatetime(payload: unknown): string | null {
  if (
    typeof payload === "object" &&
    payload !== null &&
    "datetime" in payload &&
    typeof payload.datetime === "string"
  ) {
    return payload.datetime;
  }
  return null;
}

export function useCountdown(options: UseCountdownOptions) {
  const { targetDate, targetTime, timeZone, endDate, endTime } = options;

  const ready = shallowRef(false);
  const status = shallowRef<CountdownStatus>("");
  const days = shallowRef(0);
  const hours = shallowRef(0);
  const minutes = shallowRef(0);
  const seconds = shallowRef(0);

  let isActive = true;
  let timeOffsetMs = 0;
  let countdownTimer: ReturnType<typeof setInterval> | null = null;
  const controller = new AbortController();

  async function syncTime(temporal: TemporalApi) {
    try {
      const response = await fetch(
        `https://time.now/developer/api/timezone/${encodeURIComponent(timeZone)}`,
        { signal: controller.signal },
      );
      if (!response.ok) {
        throw new Error(
          `Time sync request failed with status ${response.status}`,
        );
      }

      const payload: unknown = await response.json();
      const datetime = extractDatetime(payload);
      if (datetime === null) {
        throw new Error("Invalid server time payload");
      }

      const serverInstant = temporal.Instant.from(datetime);
      const localInstant = temporal.Now.instant();
      timeOffsetMs = Math.round(
        localInstant.until(serverInstant).total({ unit: "millisecond" }),
      );
    } catch (error) {
      if (isAbortError(error)) return;
      timeOffsetMs = 0;
      console.warn("Failed to sync network time, using local time", error);
    }
  }

  onMounted(async () => {
    const temporal = await loadTemporal();
    if (!isActive) return;

    const target = temporal.PlainDate.from(targetDate)
      .toPlainDateTime(targetTime)
      .toZonedDateTime(timeZone);
    const end =
      endDate && endTime
        ? temporal.PlainDate.from(endDate)
            .toPlainDateTime(endTime)
            .toZonedDateTime(timeZone)
        : null;

    function updateCountdown() {
      const now = temporal.Now.instant()
        .add({ milliseconds: timeOffsetMs })
        .toZonedDateTimeISO(timeZone);

      if (end !== null && temporal.ZonedDateTime.compare(now, end) >= 0) {
        status.value = "eventEnded";
        ready.value = true;
        return;
      }

      if (temporal.ZonedDateTime.compare(now, target) >= 0) {
        status.value = "eventStarted";
        ready.value = true;
        return;
      }

      status.value = "";
      const remaining = now.until(target, {
        largestUnit: "day",
        smallestUnit: "second",
        roundingMode: "trunc",
      });

      days.value = remaining.days;
      hours.value = remaining.hours;
      minutes.value = remaining.minutes;
      seconds.value = remaining.seconds;
      ready.value = true;
    }

    updateCountdown();
    countdownTimer = setInterval(updateCountdown, 1000);

    await syncTime(temporal);
    if (!isActive) return;
    updateCountdown();
  });

  onUnmounted(() => {
    isActive = false;
    controller.abort();
    if (countdownTimer !== null) {
      clearInterval(countdownTimer);
      countdownTimer = null;
    }
  });

  return {
    ready: readonly(ready),
    status: readonly(status),
    days: readonly(days),
    hours: readonly(hours),
    minutes: readonly(minutes),
    seconds: readonly(seconds),
  };
}
