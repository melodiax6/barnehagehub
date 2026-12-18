<script setup lang="ts">
const {
  count,
  activeCount,
  inactiveCount,
  antallAnsatte
} = useBarnehager();
</script>

<template>
<h1 class="text-3xl font-bold text-blue-600">
  BarnehageHub
</h1>
<BarnehageStats
  :count="count"
  :active-count="activeCount"
  :inactive-count="inactiveCount"
  :employee-count="antallAnsatte"
/>
  <h2>Oversikt over medlemsbarnehager.</h2>
</template>