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
    } catch {
      error.value = 'Kunne ikke generere AI-analyse.';
    } finally {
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