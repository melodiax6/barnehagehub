<script setup lang="ts">
import type { DatakvalitetRapport } from '#shared/types/rapport';

const props = defineProps<{
  rapport: DatakvalitetRapport;
}>();

const indicators = computed(() => [
  {
    label: 'Manglende e-post',
    value: props.rapport.manglende_email,
  },
  {
    label: 'Ugyldig e-post',
    value: props.rapport.ugyldig_email,
  },
  {
    label: 'Utdaterte opplysninger',
    value: props.rapport.utdaterte_opplysninger,
  },
  {
    label: 'Mulige duplikater',
    value: props.rapport.mulige_duplikater,
  },
]);
</script>

<template>
  <section class="space-y-6">
    <div>
      <h2 class="text-xl font-semibold text-slate-900">
        Datakvalitet
      </h2>
      <p class="text-sm text-slate-500">
        Kontroll av medlemsdata og datakvalitet
      </p>
    </div>

    <div class="rounded-xl border border-slate-200 bg-white p-6">
      <p class="text-sm text-slate-500">
        E-postfullstendighet
      </p>

      <p class="mt-2 text-3xl font-bold text-slate-900">
        {{
          rapport.email_fullstendighet === null
            ? 'Ingen data'
            : `${rapport.email_fullstendighet.toLocaleString('nb-NO')} %`
        }}
      </p>

      <div
        v-if="rapport.email_fullstendighet !== null"
        class="mt-4 h-3 overflow-hidden rounded-full bg-slate-100"
        role="progressbar"
        aria-label="E-postfullstendighet"
        :aria-valuenow="rapport.email_fullstendighet"
        :aria-valuemin="0"
        :aria-valuemax="100"
      >
        <div
          class="h-full rounded-full bg-blue-600"
          :style="{
            width: `${rapport.email_fullstendighet}%`
          }"
        />
      </div>
    </div>

    <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <article
        v-for="item in indicators"
        :key="item.label"
        class="rounded-xl border border-slate-200 bg-white p-5"
      >
        <p class="text-sm text-slate-500">
          {{ item.label }}
        </p>

        <p
          class="mt-2 text-3xl font-semibold"
          :class="item.value > 0
            ? 'text-amber-600'
            : 'text-emerald-600'"
        >
          {{ item.value }}
        </p>

        <p class="mt-2 text-xs text-slate-500">
          {{
            item.value > 0
              ? 'Bør kontrolleres'
              : 'Ingen avvik funnet'
          }}
        </p>
      </article>
    </div>
  </section>
</template>