
<script setup lang="ts">
const props = defineProps<{
  count: number;
  activeCount: number;
  inactiveCount: number;
  antallAnsatte: number;
  antallBarn: number;
  manglendeEmail: number;
}>();

const stats = computed(() => [
  {
    label: 'Totalt antall barnehager',
    value: props.count,
    description: 'Registrerte barnehager',
    color: 'text-slate-900',
  },
  {
    label: 'Aktive medlemmer',
    value: props.activeCount,
    description: 'Aktive medlemskap',
    color: 'text-emerald-600',
  },
  {
    label: 'Inaktive medlemmer',
    value: props.inactiveCount,
    description: 'Inaktive medlemskap',
    color: 'text-slate-500',
  },
  {
    label: 'Totalt antall ansatte',
    value: props.antallAnsatte,
    description: 'Ansatte i barnehagene',
    color: 'text-blue-600',
  },
  {
    label: 'Totalt antall barn',
    value: props.antallBarn,
    description: 'Barn i barnehagene',
    color: 'text-blue-600',
  },
  {
    label: 'Manglende e-post',
    value: props.manglendeEmail,
    description: 'Barnehager uten e-postadresse',
    color: 'text-amber-600',
  },
]);
</script>

<template>
  <section
    aria-label="Nøkkeltall"
    class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
  >
    <article
      v-for="stat in stats"
      :key="stat.label"
      class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
    >
      <h2 class="text-sm font-medium text-slate-600">
        {{ stat.label }}
      </h2>

      <p
        class="mt-3 text-3xl font-bold tabular-nums"
        :class="stat.color"
      >
        {{ stat.value.toLocaleString('nb-NO') }}
      </p>

      <p class="mt-2 text-xs text-slate-500">
        {{ stat.description }}
      </p>
    </article>
  </section>
</template>
