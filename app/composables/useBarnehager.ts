import { ref, computed } from 'vue';

interface BarnehageInput {
  navn: string;
  kommune: string;
  antallAnsatte: number;
  aktiv: boolean;
}

export function useBarnehager() {
  const barnehager = useState('barnehager', () => [
    {
      id: 1,
      navn: 'Solstua Barnehage',
      kommune: 'Bodø',
      antallAnsatte: 12,
      aktiv: true
    },
    {
      id: 2,
      navn: 'Fjelltoppen Barnehage',
      kommune: 'Oslo',
      antallAnsatte: 8,
      aktiv: false
    },
    {
      id: 3,
      navn: 'Skogstua Barnehage',
      kommune: 'Trondheim',
      antallAnsatte: 15,
      aktiv: true
    }
  ]);

  const nextId = useState('barnehager-next-id', () => 4);

  const count = computed(() => barnehager.value.length);

  const activeCount = computed(() =>
    barnehager.value.filter(b => b.aktiv).length
  );

  const inactiveCount = computed(() =>
    count.value - activeCount.value
  );

  const antallAnsatte = computed(() =>
    barnehager.value.reduce((sum, b) => sum + b.antallAnsatte, 0)
  );

  const deleteBarnehage = (id: number) => {
    const index = barnehager.value.findIndex(b => b.id === id);

    if (index !== -1) {
      barnehager.value.splice(index, 1);
    }
  };

  const searchQuery = ref('');
  const statusFilter = ref('alle');

  const filteredBarnehager = computed(() => {
    return barnehager.value.filter(b => {
      const matchesSearch = b.navn
        .toLowerCase()
        .includes(searchQuery.value.toLowerCase());

      const matchesStatus =
        statusFilter.value === 'alle' ||
        (statusFilter.value === 'aktive' && b.aktiv) ||
        (statusFilter.value === 'inaktive' && !b.aktiv);

      return matchesSearch && matchesStatus;
    });
  });

  const addBarnehage = (data: BarnehageInput) => {
    const newBarnehage = {
      id: nextId.value++,
      navn: data.navn,
      kommune: data.kommune,
      antallAnsatte: data.antallAnsatte,
      aktiv: data.aktiv
    };

    barnehager.value.push(newBarnehage);
  };
const updateBarnehage = (id: number, data: BarnehageInput) => {
    const index = barnehager.value.findIndex(b => b.id === id);
    if (index !== -1) {
      barnehager.value[index] = { ...barnehager.value[index], ...data };
    }
  };
  return {
    barnehager,
    count,
    activeCount,
    inactiveCount,
    antallAnsatte,
    deleteBarnehage,
    searchQuery,
    statusFilter,
    filteredBarnehager,
    addBarnehage,
    updateBarnehage
  };
}