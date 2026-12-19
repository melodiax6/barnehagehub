<script setup lang="ts">
const {
  filteredBarnehager,
  deleteBarnehage,
  searchQuery,
  statusFilter,
  sortBy,
  addBarnehage,
} = useBarnehager();

</script>

<template>
  <h1>Medlemsbarnehager</h1>

<BarnehageFilters
  v-model:search-query="searchQuery"
  v-model:status-filter="statusFilter"
  v-model:sort-by="sortBy"
/>  

<BarnehageForm @add="addBarnehage" />

  <BarnehageList
    :barnehager="filteredBarnehager"
    @delete="deleteBarnehage"
  />
</template>