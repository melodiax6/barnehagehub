import type {
  Barnehage,
  BarnehageInput,
} from '#shared/types/barnehage';

export function useBarnehager() {
  const {
    data: barnehager,
    pending,
    error,
    refresh,
  } = useFetch<Barnehage[]>('/api/barnehager', {
    key: 'barnehager',
    default: () => [],
  });

  const searchQuery = ref('');
  const statusFilter = ref('alle');
  const sortBy = ref('navn-asc');

  const count = computed(() => barnehager.value.length);

  const activeCount = computed(() =>
    barnehager.value.filter(b => b.aktiv).length
  );

  const inactiveCount = computed(() =>
    count.value - activeCount.value
  );

  const antallAnsatte = computed(() =>
    barnehager.value.reduce(
      (sum, b) => sum + b.antall_ansatte, 0
    )
  );

  const filteredBarnehager = computed(() => {
    const filtered = barnehager.value.filter(b => {
      const matchesSearch = b.navn
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase());

      const matchesStatus =
        statusFilter.value === 'alle' ||
        (statusFilter.value === 'aktive' && b.aktiv) ||
        (statusFilter.value === 'inaktive' && !b.aktiv);

      return matchesSearch && matchesStatus;
    });

    switch (sortBy.value) {
      case 'navn-asc':
        filtered.sort((a, b) =>
          a.navn.localeCompare(b.navn, 'nb')
        );
        break;

      case 'navn-desc':
        filtered.sort((a, b) =>
          b.navn.localeCompare(a.navn, 'nb')
        );
        break;

      case 'ansatte-asc':
        filtered.sort((a, b) =>
          a.antall_ansatte - b.antall_ansatte
        );
        break;

      case 'ansatte-desc':
        filtered.sort((a, b) =>
          b.antall_ansatte - a.antall_ansatte
        );
        break;
    }

    return filtered;
  });

  const addBarnehage = async (data: BarnehageInput) => {
    await $fetch('/api/barnehager', {
      method: 'POST',
      body: data,
    });

    await refresh();
  };

  const updateBarnehage = async (
    id: number,
    data: BarnehageInput
  ) => {
    await $fetch(`/api/barnehager/${id}`, {
      method: 'PATCH',
      body: data,
    });

    await refresh();
  };

  const deleteBarnehage = async (id: number) => {
    await $fetch(`/api/barnehager/${id}`, {
      method: 'DELETE',
    });

    await refresh();
  };

  return {
    barnehager,
    pending,
    error,
    refresh,
    count,
    activeCount,
    inactiveCount,
    antallAnsatte,
    searchQuery,
    statusFilter,
    sortBy,
    filteredBarnehager,
    addBarnehage,
    updateBarnehage,
    deleteBarnehage,
  };
}