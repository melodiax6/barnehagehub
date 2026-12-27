import type { DatakvalitetRapport } from '#shared/types/rapport';

export function useDatakvalitet() {
  const {
    data: datakvalitet,
    pending,
    error,
    refresh,
  } = useFetch<DatakvalitetRapport>(
    '/api/rapporter/datakvalitet',
    {
      key: 'datakvalitet-rapport',
    }
  );

  return {
    datakvalitet,
    pending,
    error,
    refresh,
  };
}