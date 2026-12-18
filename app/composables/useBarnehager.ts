import { ref, reactive, computed } from 'vue';

interface BarnehageInput {
  navn: string;
  kommune: string;
  antallAnsatte: number;
  aktiv: boolean;
}

export function useBarnehager() {
const barnehager = reactive([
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
  }])

let nextId = 4;
const count = computed(() => barnehager.length);

const activeCount = computed(() => barnehager.filter(b => b.aktiv).length);
const inactiveCount = computed(() => count.value - activeCount.value);

const antallAnsatte = computed(() => barnehager.reduce((sum, b) => sum + b.antallAnsatte, 0));
const deleteBarnehage = (id: number) => {
  console.log('Delete ID:', id);

  const index = barnehager.findIndex(b => b.id === id);

  if (index !== -1) {
    barnehager.splice(index, 1);
  }
};
const searchQuery = ref('');

const statusFilter = ref('alle');

const filteredBarnehager = computed(() => {
  return barnehager.filter(b => {
    const matchesSearch = b.navn.toLowerCase().includes(searchQuery.value.toLowerCase());
    const matchesStatus = statusFilter.value === 'alle' ||
      (statusFilter.value === 'aktive' && b.aktiv) ||
      (statusFilter.value === 'inaktive' && !b.aktiv);
    return matchesSearch && matchesStatus;
  });
});
const addBarnehage = (data: BarnehageInput) => {
const newBarnehage = {
  id: nextId++,
  navn: data.navn,
  kommune: data.kommune,
  antallAnsatte: data.antallAnsatte,
  aktiv: data.aktiv
};
barnehager.push(newBarnehage);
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
  addBarnehage
};
}