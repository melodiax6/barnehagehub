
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
  refresh,
} = useBarnehager();

const deleteError = ref('');
const deleting = ref(false);
const showForm = ref(false);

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
  <div class="space-y-6">
    <header
      class="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
    >
      <div>
        <p class="mb-1 text-sm font-medium text-blue-600">
          BarnehageHub
        </p>

        <h1 class="text-3xl font-bold tracking-tight text-slate-900">
          Medlemsbarnehager
        </h1>

        <p class="mt-2 text-sm text-slate-600">
          Søk, filtrer og administrer medlemsregisteret.
        </p>
      </div>

      <button
        v-if="isAdmin"
        type="button"
        :aria-expanded="showForm"
        aria-controls="new-barnehage-form"
        class="shrink-0 cursor-pointer rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
        :class="showForm
          ? 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
          : 'bg-blue-600 text-white hover:bg-blue-700'"
        @click="showForm = !showForm"
      >
        {{ showForm ? 'Lukk skjema' : '+ Ny barnehage' }}
      </button>
    </header>

    <section
      v-if="isAdmin"
      v-show="showForm"
      id="new-barnehage-form"
    >
      <BarnehageForm :on-save="addBarnehage" />
    </section>

    <BarnehageFilters
      v-model:search-query="searchQuery"
      v-model:status-filter="statusFilter"
      v-model:sort-by="sortBy"
    />

    <p
      v-if="deleteError"
      role="alert"
      class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
    >
      {{ deleteError }}
    </p>

    <div
      v-if="pending"
      role="status"
      class="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500"
    >
      Laster barnehager...
    </div>

    <div
      v-else-if="error"
      role="alert"
      class="rounded-xl border border-red-200 bg-red-50 p-6"
    >
      <p class="text-sm text-red-700">
        Kunne ikke hente barnehager.
      </p>

      <button
        type="button"
        class="mt-3 cursor-pointer rounded-lg bg-white px-4 py-2 text-sm font-medium text-red-700 ring-1 ring-red-200 hover:bg-red-100"
        @click="refresh()"
      >
        Prøv igjen
      </button>
    </div>

    <section v-else class="space-y-3">
      <p
        aria-live="polite"
        class="text-sm font-medium text-slate-500"
      >
        {{ filteredBarnehager.length }} barnehager funnet
      </p>

      <BarnehageList
        :barnehager="filteredBarnehager"
        :can-delete="isAdmin"
        :deleting="deleting"
        @delete="handleDelete"
      />
    </section>
  </div>
</template>

