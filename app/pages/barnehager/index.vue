<script setup lang="ts">
const { isAdmin } = useAuth();

const {
  filteredBarnehager,
  deleteBarnehage,
  searchQuery,
  statusFilter,
  sortBy,
  addBarnehage,
  pending,
  error,
} = useBarnehager();

const deleteError = ref('');
const deleting = ref(false);

const handleDelete = async (id: number) => {
  if (!isAdmin.value || deleting.value) return;

  if (!window.confirm('Vil du slette denne barnehagen?')) {
    return;
  }

  deleteError.value = '';
  deleting.value = true;

  try {
    await deleteBarnehage(id);
  } catch {
    deleteError.value = 'Kunne ikke slette barnehagen.';
  } finally {
    deleting.value = false;
  }
};
</script>

<template>
  <h1>Medlemsbarnehager</h1>

  <BarnehageFilters
    v-model:search-query="searchQuery"
    v-model:status-filter="statusFilter"
    v-model:sort-by="sortBy"
  />

  <BarnehageForm
    v-if="isAdmin"
    :on-save="addBarnehage"
  />

  <p v-if="deleteError" role="alert" class="text-red-600">
    {{ deleteError }}
  </p>

  <p v-if="pending">
    Laster barnehager...
  </p>

  <p v-else-if="error" role="alert" class="text-red-600">
    Kunne ikke hente barnehager.
  </p>

  <BarnehageList
    v-else
    :barnehager="filteredBarnehager"
    :can-delete="isAdmin"
    @delete="handleDelete"
  />
</template>
