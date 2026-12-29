
<script setup lang="ts">
import type { Barnehage } from '#shared/types/barnehage';

defineProps<{
  barnehager: Barnehage[];
  canDelete?: boolean;
  deleting?: boolean;
}>();

const emit = defineEmits<{
  delete: [id: number];
}>();
</script>

<template>
  <div class="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
    <div
      v-if="barnehager.length === 0"
      class="px-6 py-14 text-center"
    >
      <p class="font-semibold text-slate-900">
        Ingen barnehager funnet
      </p>

      <p class="mt-2 text-sm text-slate-500">
        Prøv et annet søkeord eller endre filtrene.
      </p>
    </div>

    <div v-else class="overflow-x-auto">
      <table class="w-full min-w-[640px] text-left text-sm">
        <caption class="sr-only">
          Oversikt over medlemsbarnehager
        </caption>

        <thead class="border-b border-slate-200 bg-slate-50 text-slate-600">
          <tr>
            <th scope="col" class="px-5 py-4 font-semibold">
              Navn
            </th>

            <th scope="col" class="px-5 py-4 font-semibold">
              Kommune
            </th>

            <th scope="col" class="px-5 py-4 text-right font-semibold">
              Ansatte
            </th>

            <th scope="col" class="px-5 py-4 text-right font-semibold">
              Barn
            </th>

            <th scope="col" class="px-5 py-4 font-semibold">
              Status
            </th>

            <th
              v-if="canDelete"
              scope="col"
              class="px-5 py-4 text-right font-semibold"
            >
              Handlinger
            </th>
          </tr>
        </thead>

        <tbody class="divide-y divide-slate-100">
          <tr
            v-for="item in barnehager"
            :key="item.id"
            class="transition-colors hover:bg-slate-50"
          >
            <td class="px-5 py-4">
              <NuxtLink
                :to="`/barnehager/${item.id}`"
                class="font-semibold text-blue-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {{ item.navn }}
              </NuxtLink>

              <p class="mt-1 text-xs text-slate-500">
                {{ item.organisasjonsnummer }}
              </p>
            </td>

            <td class="px-5 py-4 text-slate-600">
              {{ item.kommuner?.navn ?? 'Ukjent kommune' }}
            </td>

            <td class="px-5 py-4 text-right tabular-nums text-slate-700">
              {{ item.antall_ansatte }}
            </td>

            <td class="px-5 py-4 text-right tabular-nums text-slate-700">
              {{ item.antall_barn }}
            </td>

            <td class="px-5 py-4">
              <span
                class="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium"
                :class="item.aktiv
                  ? 'bg-emerald-50 text-emerald-800'
                  : 'bg-slate-100 text-slate-600'"
              >
                <span
                  aria-hidden="true"
                  class="h-2 w-2 rounded-full"
                  :class="item.aktiv
                    ? 'bg-emerald-500'
                    : 'bg-slate-400'"
                />

                {{ item.aktiv ? 'Aktiv' : 'Inaktiv' }}
              </span>
            </td>

            <td v-if="canDelete" class="px-5 py-4 text-right">
              <button
                type="button"
                :disabled="deleting"
                :aria-label="`Slett ${item.navn}`"
                class="cursor-pointer rounded-md px-3 py-2 text-xs font-medium text-red-700 transition-colors hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-50"
                @click="emit('delete', item.id)"
              >
                Slett
              </button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
