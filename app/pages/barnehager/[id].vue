<script setup lang="ts">
const route = useRoute();

const { barnehager, updateBarnehage } = useBarnehager();

const barnehage = computed(() => {
  return barnehager.value.find(b => b.id === Number(route.params.id))
});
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
  @update="(data) => updateBarnehage(barnehage.id, data)"
/>
  </div>

  <div v-else>
    <p>Barnehagen finnes ikke.</p>
  </div>
  
 <NuxtLink to="/barnehager" class="text-blue-600 hover:underline">
  Tilbake til medlemsoversikten
</NuxtLink>
</template>