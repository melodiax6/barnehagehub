<script setup lang="ts">
defineProps<{
  count: number;
  activeCount: number;
  inactiveCount: number;
  antallAnsatte: number;
}>();
</script>

<template>
<div>
  <p>Totalt antall barnehager: {{ count }}</p>
  <p>Aktive barnehager: {{ activeCount }}</p>
  <p>Inaktive barnehager: {{ inactiveCount }}</p>
  <p>Totalt antall ansatte: {{ antallAnsatte }}</p>
</div>
</template>

<style scoped>

</style>