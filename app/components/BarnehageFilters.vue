<script setup lang="ts">
const searchQuery = defineModel<string>('searchQuery', {
  required: true
});

const statusFilter = defineModel<string>('statusFilter', {
  required: true
});
</script>
<template>
  <div class="flex flex-col gap-4">
    <input
      v-model="searchQuery"
      type="text"
      placeholder="Søk etter barnehage..."
      class="border rounded p-2"
    />

    <select v-model="statusFilter" class="border rounded p-2">
      <option value="alle">Alle</option>
      <option value="aktive">Aktive</option>
      <option value="inaktive">Inaktive</option>
    </select>
  </div>
</template>