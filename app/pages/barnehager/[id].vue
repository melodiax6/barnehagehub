<script setup lang="ts">
import type {
  Barnehage,
  BarnehageInput,
} from '#shared/types/barnehage';

const route = useRoute();
const { isAdmin } = useAuth();

const {
  data: barnehage,
  pending,
  error,
  refresh,
} = useFetch<Barnehage>(
  () => `/api/barnehager/${route.params.id}`
);

const handleUpdate = async (data: BarnehageInput) => {
  if (!isAdmin.value) {
    throw new Error('Ingen tilgang');
  }

  await $fetch(`/api/barnehager/${route.params.id}`, {
    method: 'PATCH',
    body: data,
  });

  await refresh();
  await refreshNuxtData('barnehager');
};
</script>

<template>
  <div class="space-y-6">
    <p v-if="pending">
      Laster barnehage...
    </p>

    <p v-else-if="error" role="alert" class="text-red-600">
      {{
        error.statusCode === 404
          ? 'Barnehagen finnes ikke.'
          : 'Kunne ikke hente barnehagen.'
      }}
    </p>

    <div v-else-if="barnehage" class="space-y-6">
      <div class="space-y-2">
        <h1 class="text-2xl font-bold">
          {{ barnehage.navn }}
        </h1>

        <p>Organisasjonsnummer: {{ barnehage.organisasjonsnummer }}</p>
        <p>Kommune: {{ barnehage.kommuner?.navn }}</p>
        <p>Antall ansatte: {{ barnehage.antall_ansatte }}</p>
        <p>Antall barn: {{ barnehage.antall_barn }}</p>
        <p>E-post: {{ barnehage.email ?? 'Ikke registrert' }}</p>
        <p>Medlem siden: {{ barnehage.medlem_siden }}</p>
        <p>Medlemsstatus: {{ barnehage.aktiv ? 'Aktiv' : 'Inaktiv' }}</p>
      </div>

      <BarnehageForm
        v-if="isAdmin"
        :key="barnehage.id"
        :initial-data="barnehage"
        :on-save="handleUpdate"
      />
    </div>

    <NuxtLink
      to="/barnehager"
      class="text-blue-600 hover:underline"
    >
      Tilbake til medlemsoversikten
    </NuxtLink>
  </div>
</template>