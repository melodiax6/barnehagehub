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

<BarnehageFilters
  v-model:search-query="searchQuery"
  v-model:status-filter="statusFilter"
/>  

<BarnehageForm @add="addBarnehage" />

  <BarnehageList
    :barnehager="filteredBarnehager"
    @delete="deleteBarnehage"
  />
</template>