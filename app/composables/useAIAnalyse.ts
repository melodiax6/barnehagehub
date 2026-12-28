import type { AIAnalyse } from '#shared/types/rapport';

export function useAIAnalyse() {
  const analyse = ref<AIAnalyse | null>(null);
  const pending = ref(false);
  const error = ref<string | null>(null);

  async function generateAnalyse() {
    if (pending.value) return;

    pending.value = true;
    error.value = null;
    analyse.value = null;

    try {
      analyse.value = await $fetch<AIAnalyse>(
        '/api/rapporter/analyse',
        {
          method: 'POST',
        }
      );
    } catch (err: unknown) {
    const fetchError = err as {
        statusCode?: number;
        response?: { status?: number };
    };

    const status =
        fetchError.statusCode ??
        fetchError.response?.status;

    error.value = status === 429
        ? 'Du har nådd grensen for AI-analyser. Prøv igjen senere.'
        : 'Kunne ikke generere AI-analyse. Prøv igjen senere.';
}
    finally {
      pending.value = false;
    }
  }

  return {
    analyse,
    pending,
    error,
    generateAnalyse,
  };
}