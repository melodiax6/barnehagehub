import type { Kommune } from '#shared/types/barnehage';

export function useKommuner() {
  const {
    data: kommuner,
    pending,
    error,
  } = useFetch<Kommune[]>('/api/kommuner', {
    key: 'kommuner',
    default: () => [],
  });

  return {
    kommuner,
    pending,
    error,
  };
}