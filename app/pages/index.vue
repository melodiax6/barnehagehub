<script setup lang="ts">
const {
  count,
  activeCount,
  inactiveCount,
  antallAnsatte,
  antallBarn,
  manglendeEmail,
  aktivProsent,
  kommuneStats,
  pending,
  error,
  refresh,
} = useBarnehager();
</script>

<template>
  <div class="space-y-6">
    <header>
      <p class="text-sm font-medium text-blue-600">
        BarnehageHub
      </p>

      <h1 class="mt-1 text-3xl font-bold text-slate-900">
        Medlemsoversikt
      </h1>

      <p class="mt-2 text-sm text-slate-500">
        Oversikt over medlemsbarnehager, medlemsstatus
        og datakvalitet.
      </p>
    </header>

    <p v-if="pending" role="status" class="text-slate-500">
      Laster medlemsdata...
    </p>

    <div
      v-else-if="error"
      role="alert"
      class="rounded-xl border border-red-200 bg-red-50 p-5"
    >
      <p class="text-red-700">
        Kunne ikke hente medlemsdata.
      </p>

      <button
        type="button"
        class="mt-3 font-medium text-red-700 underline"
        @click="refresh()"
      >
        Prøv igjen
      </button>
    </div>

    <template v-else>
      <BarnehageStats
        :count="count"
        :active-count="activeCount"
        :inactive-count="inactiveCount"
        :antall-ansatte="antallAnsatte"
        :antall-barn="antallBarn"
        :manglende-email="manglendeEmail"
      />

      <BarnehageCharts
        :count="count"
        :active-count="activeCount"
        :inactive-count="inactiveCount"
        :aktiv-prosent="aktivProsent"
        :kommune-stats="kommuneStats"
      />
    </template>
  </div>
</template>

