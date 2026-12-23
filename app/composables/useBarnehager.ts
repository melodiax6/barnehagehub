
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

  // Dashboard statistics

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

  const antallBarn = computed(() =>
    barnehager.value.reduce(
      (sum, b) => sum + b.antall_barn, 0
    )
  );

  const manglendeEmail = computed(() =>
    barnehager.value.filter(b => b.email === null).length
  );

  const aktivProsent = computed(() =>
    count.value === 0
      ? 0
      : Math.round((activeCount.value / count.value) * 100)
  );

  const kommuneStats = computed(() => {
    const groups = new Map<string, number>();

    for (const b of barnehager.value) {
      const navn = b.kommuner?.navn ?? 'Ukjent';

      groups.set(navn, (groups.get(navn) ?? 0) + 1);
    }

    return Array.from(groups, ([navn, antall]) => ({
      navn,
      antall,
    })).sort((a, b) => b.antall - a.antall);
  });

  // Filtering and sorting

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

  // CRUD operations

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
    antallBarn,
    manglendeEmail,
    aktivProsent,
    kommuneStats,
    searchQuery,
    statusFilter,
    sortBy,
    filteredBarnehager,
    addBarnehage,
    updateBarnehage,
    deleteBarnehage,
  };
}
