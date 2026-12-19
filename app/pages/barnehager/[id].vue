<script setup lang="ts">
const route = useRoute();

const { barnehager, updateBarnehage } = useBarnehager();

const barnehage = computed(() => {
  return barnehager.value.find(
    b => b.id === Number(route.params.id)
  );
});

const handleUpdate = (data: Parameters<typeof updateBarnehage>[1]) => {
  if (barnehage.value) {
    updateBarnehage(barnehage.value.id, data);
  }
};
</script>

<template>
  <div v-if="barnehage">
<h1>{{ barnehage.navn }}</h1>
<p>Kommune: {{ barnehage.kommune }}</p> 
<p>Antall ansatte: {{ barnehage.antallAnsatte }}</p>
<p>Medlemsstatus: {{ barnehage.aktiv ? 'Aktiv' : 'Inaktiv' }}</p>

<BarnehageForm
  :key="barnehage.id"
  :initial-data="barnehage"
  @update="handleUpdate"
/>
  </div>

  <div v-else>
    <p>Barnehagen finnes ikke.</p>
  </div>
  
 <NuxtLink to="/barnehager" class="text-blue-600 hover:underline">
  Tilbake til medlemsoversikten
</NuxtLink>
</template>