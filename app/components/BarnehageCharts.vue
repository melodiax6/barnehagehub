
<script setup lang="ts">
const props = defineProps<{
  count: number;
  activeCount: number;
  inactiveCount: number;
  aktivProsent: number;
  kommuneStats: {
    navn: string;
    antall: number;
  }[];
}>();

const maxAntall = computed(() =>
  Math.max(1, ...props.kommuneStats.map(k => k.antall))
);

const chartBackground = computed(() =>
  props.count === 0
    ? '#e2e8f0'
    : `conic-gradient(
        #059669 0% ${props.aktivProsent}%,
        #cbd5e1 ${props.aktivProsent}% 100%
      )`
);
</script>

<template>
  <section class="grid grid-cols-1 gap-6 xl:grid-cols-2">

    <!-- Membership status -->
    <article
      class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 class="text-lg font-semibold text-slate-900">
        Medlemsstatus
      </h2>

      <p class="mt-1 text-sm text-slate-500">
        Fordeling av aktive og inaktive medlemmer
      </p>

      <div
        class="mt-8 flex flex-wrap items-center justify-center gap-8"
      >
        <div
          aria-hidden="true"
          class="relative flex h-44 w-44 shrink-0 items-center justify-center rounded-full"
          :style="{ background: chartBackground }"
        >
          <div
            class="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white"
          >
            <span class="text-3xl font-bold text-slate-900">
              {{ aktivProsent }}%
            </span>

            <span class="text-xs text-slate-500">
              Aktive
            </span>
          </div>
        </div>

        <div class="space-y-4">
          <div class="flex items-center gap-3">
            <span class="h-3 w-3 rounded-full bg-emerald-600"></span>
            <span class="text-sm text-slate-600">Aktive</span>
            <strong>{{ activeCount }}</strong>
          </div>

          <div class="flex items-center gap-3">
            <span class="h-3 w-3 rounded-full bg-slate-300"></span>
            <span class="text-sm text-slate-600">Inaktive</span>
            <strong>{{ inactiveCount }}</strong>
          </div>

          <p class="text-sm text-slate-600">
            {{ aktivProsent }} % aktive medlemmer
          </p>

          <p class="border-t border-slate-200 pt-3 text-sm text-slate-500">
            Totalt: {{ count }}
          </p>
        </div>
      </div>
    </article>

    <!-- Municipality statistics -->
    <article
      class="rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
    >
      <h2 class="text-lg font-semibold text-slate-900">
        Barnehager per kommune
      </h2>

      <p class="mt-1 text-sm text-slate-500">
        Geografisk fordeling av medlemsbarnehager
      </p>

      <p
        v-if="kommuneStats.length === 0"
        class="mt-6 text-sm text-slate-500"
      >
        Ingen data tilgjengelig.
      </p>

      <div v-else class="mt-6 space-y-4">
        <div
          v-for="kommune in kommuneStats"
          :key="kommune.navn"
        >
          <div class="mb-1 flex justify-between text-sm">
            <span class="font-medium text-slate-700">
              {{ kommune.navn }}
            </span>

            <span class="font-semibold text-slate-900">
              {{ kommune.antall }}
            </span>
          </div>

          <div
            aria-hidden="true"
            class="h-3 overflow-hidden rounded-full bg-slate-100"
          >
            <div
              class="h-full rounded-full bg-blue-600 transition-all duration-300"
              :style="{
                width: `${(kommune.antall / maxAntall) * 100}%`
              }"
            ></div>
          </div>
        </div>
      </div>
    </article>

  </section>
</template>
