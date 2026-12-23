<script setup lang="ts">
import type { Barnehage } from '#shared/types/barnehage';

defineProps<{
  barnehager: Barnehage[];
  canDelete?: boolean;
}>();

const emit = defineEmits<{
  delete: [id: number];
}>();
</script>

<template>
  <ul>
    <li v-for="item in barnehager" :key="item.id">
      <p>
        Navn:
        <NuxtLink
          :to="`/barnehager/${item.id}`"
          class="text-blue-600 hover:underline"
        >
          {{ item.navn }}
        </NuxtLink>
      </p>

      <p>Kommune: {{ item.kommuner?.navn ?? 'Ukjent kommune' }}</p>
      <p>Antall ansatte: {{ item.antall_ansatte }}</p>
      <p>Medlemsstatus: {{ item.aktiv ? 'Aktiv' : 'Inaktiv' }}</p>

      <button
        v-if="canDelete"
        type="button"
        @click="emit('delete', item.id)"
      >
        Slett
      </button>
    </li>
  </ul>
</template>