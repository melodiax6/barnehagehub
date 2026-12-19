<script setup lang="ts">
interface Barnehage {
  id: number;
  navn: string;
  kommune: string;
  antallAnsatte: number;
  aktiv: boolean;
}
defineProps<{
  barnehager: Barnehage[];
}>();

const emit = defineEmits<{
  delete: [id: number];
}>();

</script>

<template>
    <ul>
<li v-for="item in barnehager" :key="item.id">
  <p>Navn: 
    <NuxtLink
  :to="`/barnehager/${item.id}`"
  class="text-blue-600 hover:underline"
>
  {{ item.navn }}
</NuxtLink>
  </p>
  <p>Kommune: {{ item.kommune }}</p>
  <p>Antall ansatte: {{ item.antallAnsatte }}</p>
  <p>Medlemsstatus: {{ item.aktiv ? 'Aktiv' : 'Inaktiv' }}</p>
<button @click="emit('delete', item.id)">Slett</button>
</li>
</ul>
  </template> 
  
  <style scoped>
  </style>