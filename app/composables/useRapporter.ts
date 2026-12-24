import type { FylkeRapport } from '#shared/types/rapport';

export function useRapporter() {
    const {
        data: fylkeRapport,
        pending,
        error,
        refresh,
    } = useFetch<FylkeRapport[]>('/api/rapporter/fylker', {
        key: 'fylke-rapport',
        default: () => [],
    });

    return {
        fylkeRapport,
        pending,
        error,
        refresh,
    };
}