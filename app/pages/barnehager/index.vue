<script setup lang="ts">
const {
  filteredBarnehager,
  deleteBarnehage,
  searchQuery,
  statusFilter,
  addBarnehage
} = useBarnehager();

</script>

<template>
  <h1>Medlemsbarnehager</h1>

  <input
    v-model="searchQuery"
    type="text"
    placeholder="Søk etter barnehage..."
  />

  <select v-model="statusFilter">
    <option value="alle">Alle</option>
    <option value="aktive">Aktive</option>
    <option value="inaktive">Inaktive</option>
  </select>

<BarnehageForm @add="addBarnehage" />

  <BarnehageList
    :barnehager="filteredBarnehager"
    @delete="deleteBarnehage"
  />
</template>