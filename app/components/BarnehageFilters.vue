
<script setup lang="ts">
const searchQuery = defineModel<string>('searchQuery', {
  required: true,
});

const statusFilter = defineModel<string>('statusFilter', {
  required: true,
});

const sortBy = defineModel<string>('sortBy', {
  required: true,
});

function resetFilters() {
  searchQuery.value = '';
  statusFilter.value = 'alle';
  sortBy.value = 'navn-asc';
}
</script>

<template>
  <section
    aria-label="Søk og filtrering"
    class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
  >
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:items-end">
      <div class="sm:col-span-2">
        <label
          for="barnehage-search"
          class="mb-2 block text-sm font-medium text-slate-700"
        >
          Søk
        </label>

        <div class="relative">
          <svg
            aria-hidden="true"
            class="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            stroke-width="1.8"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" stroke-linecap="round" />
          </svg>

          <input
            id="barnehage-search"
            v-model="searchQuery"
            type="search"
            placeholder="Søk etter barnehage..."
            class="h-11 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      <div>
        <label
          for="status-filter"
          class="mb-2 block text-sm font-medium text-slate-700"
        >
          Medlemsstatus
        </label>

        <select
          id="status-filter"
          v-model="statusFilter"
          class="h-11 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
        >
          <option value="alle">Alle statuser</option>
          <option value="aktive">Aktive</option>
          <option value="inaktive">Inaktive</option>
        </select>
      </div>

      <div>
        <label
          for="sort-by"
          class="mb-2 block text-sm font-medium text-slate-700"
        >
          Sorter etter
        </label>

        <select
          id="sort-by"
          v-model="sortBy"
          class="h-11 w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-100"
        >
          <option value="navn-asc">Navn (A–Å)</option>
          <option value="navn-desc">Navn (Å–A)</option>
          <option value="ansatte-asc">Ansatte (lav til høy)</option>
          <option value="ansatte-desc">Ansatte (høy til lav)</option>
        </select>
      </div>
    </div>

    <div class="mt-4 flex justify-end">
      <button
        type="button"
        class="cursor-pointer rounded text-sm font-medium text-slate-600 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
        @click="resetFilters"
      >
        Nullstill filtre
      </button>
    </div>
  </section>
</template>
