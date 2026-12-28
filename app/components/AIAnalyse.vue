<script setup lang="ts">
const {
    analyse,
    pending,
    error,
    generateAnalyse,
} = useAIAnalyse();
</script>

<template>
    <section class="space-y-6 rounded-xl border border-slate-200 bg-white p-6">
        <div>
            <span class="text-xs font-semibold uppercase tracking-wider text-blue-600">
                Kunstig intelligens
            </span>

            <h2 class="mt-2 text-xl font-semibold text-slate-900">
                AI-analyse
            </h2>

            <p class="mt-2 text-sm text-slate-500">
                Analyser medlemsstatistikk og datakvalitet,
                og få forslag til konkrete forbedringstiltak.
            </p>
        </div>

        <button
            type="button"
            :disabled="pending"
            class="rounded-lg bg-blue-600 px-5 py-3 text-sm font-medium
                   text-white hover:bg-blue-700 disabled:cursor-not-allowed
                   disabled:opacity-50"
            @click="generateAnalyse()"
        >
            {{ pending ? 'Analyserer...' : 'Generer AI-analyse' }}
        </button>

        <p
            v-if="pending"
            role="status"
            class="text-sm text-slate-500"
        >
            Analyserer tilgjengelig statistikk. Vennligst vent.
        </p>

        <p
            v-if="error"
            role="alert"
            class="rounded-lg bg-red-50 p-4 text-sm text-red-700"
        >
            {{ error }}
        </p>

        <div v-if="analyse" class="space-y-6">
            <div class="rounded-lg bg-slate-50 p-5">
                <h3 class="mb-3 font-semibold">
                    Oppsummering
                </h3>

                <p class="text-sm leading-relaxed text-slate-700">
                    {{ analyse.oppsummering }}
                </p>
            </div>

            <div>
                <h3 class="mb-3 font-semibold">
                    Observasjoner
                </h3>

                <ul class="list-disc space-y-2 pl-5 text-sm text-slate-700">
                    <li
                        v-for="(item, index) in analyse.observasjoner"
                        :key="index"
                    >
                        {{ item }}
                    </li>
                </ul>
            </div>

            <div>
                <h3 class="mb-3 font-semibold">
                    AI-genererte anbefalinger
                </h3>

                <ol
                    v-if="analyse.anbefalte_tiltak.length > 0"
                    class="list-decimal space-y-2 pl-5 text-sm text-slate-700"
                >
                    <li
                        v-for="(item, index) in analyse.anbefalte_tiltak"
                        :key="index"
                    >
                        {{ item }}
                    </li>
                </ol>

                <p
                    v-else
                    role="status"
                    class="rounded-lg bg-emerald-50 p-4 text-sm text-emerald-800"
                >
                    Ingen registrerte avvik krever anbefalte tiltak.
                </p>
            </div>
        </div>

        <p class="border-t border-slate-100 pt-4 text-xs leading-relaxed text-slate-500">
            Statistikk og observasjoner beregnes fra medlemsregisteret.
            Anbefalingene genereres av kunstig intelligens basert på
            aggregerte kvalitetsindikatorer.
            Ingen personopplysninger sendes til AI-tjenesten.
            Anbefalingene bør kvalitetssikres før bruk.
        </p>
    </section>
</template>