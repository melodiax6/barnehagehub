<script setup lang="ts">
const searchQuery = defineModel<string>('searchQuery', {
  required: true
});

const statusFilter = defineModel<string>('statusFilter', {
  required: true
});

const sortBy = defineModel<string>('sortBy', {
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
    <select v-model="sortBy" class="border rounded p-2">
      <option value="navn-asc">Navn (A–Å)</option>
      <option value="navn-desc">Navn (Å-A)</option>
      <option value="ansatte-asc">Antall ansatte (lav til høy)</option>
      <option value="ansatte-desc">Antall ansatte (høy til lav)</option>
    </select>
  </div>
</template>