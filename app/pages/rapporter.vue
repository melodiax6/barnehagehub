<script setup lang="ts">
const { isAdmin } = useAuth();
const { fylkeRapport, pending, error, refresh } = useRapporter();

const {
    datakvalitet,
    pending: kvalitetPending,
    error: kvalitetError,
    refresh: refreshKvalitet,
} = useDatakvalitet();

const maxAntall = computed(() =>
    Math.max(1, ...fylkeRapport.value.map(f => f.antall_barnehager))
);

const formatNumber = (value: number) =>
    value.toLocaleString('nb-NO');
</script>

<template>
    <div class="space-y-8">
        <header>
            <h1 class="text-3xl font-bold text-slate-900">
                Rapporter
            </h1>
            <p class="mt-2 text-slate-500">
                Medlemsstatistikk og analyse av datakvalitet.
            </p>
        </header>

        <!-- Fylkesrapport -->

        <p v-if="pending" role="status">
            Laster rapporter...
        </p>

        <div v-else-if="error" role="alert">
            <p class="text-red-600">
                Kunne ikke hente rapporter.
            </p>
            <button
                class="mt-2 underline"
                @click="refresh()"
            >
                Prøv igjen
            </button>
        </div>

        <p v-else-if="!fylkeRapport.length" class="text-slate-500">
            Ingen fylkesstatistikk tilgjengelig.
        </p>

        <template v-else>
            <section class="rounded-xl border border-slate-200 bg-white p-6">
                <h2 class="mb-6 text-xl font-semibold">
                    Barnehager per fylke
                </h2>

                <div class="space-y-5">
                    <div
                        v-for="fylke in fylkeRapport"
                        :key="fylke.fylke_id"
                    >
                        <div class="mb-2 flex justify-between text-sm">
                            <span>{{ fylke.fylke }}</span>
                            <span class="font-semibold">
                                {{ fylke.antall_barnehager }}
                            </span>
                        </div>

                        <div class="h-3 overflow-hidden rounded-full bg-slate-100">
                            <div
                                class="h-full rounded-full bg-blue-600"
                                :style="{
                                    width: `${fylke.antall_barnehager / maxAntall * 100}%`
                                }"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <section class="rounded-xl border border-slate-200 bg-white p-6">
                <h2 class="mb-6 text-xl font-semibold">
                    Fylkesstatistikk
                </h2>

                <div class="overflow-x-auto">
                    <table class="w-full text-left text-sm">
                        <thead class="border-b bg-slate-50 text-slate-600">
                            <tr>
                                <th scope="col" class="p-3">Fylke</th>
                                <th scope="col" class="p-3">Barnehager</th>
                                <th scope="col" class="p-3">Ansatte</th>
                                <th scope="col" class="p-3">Barn</th>
                                <th scope="col" class="p-3">Aktive</th>
                            </tr>
                        </thead>

                        <tbody>
                            <tr
                                v-for="fylke in fylkeRapport"
                                :key="fylke.fylke_id"
                                class="border-b border-slate-100"
                            >
                                <th scope="row" class="p-3 font-medium">
                                    {{ fylke.fylke }}
                                </th>
                                <td class="p-3">
                                    {{ formatNumber(fylke.antall_barnehager) }}
                                </td>
                                <td class="p-3">
                                    {{ formatNumber(fylke.antall_ansatte) }}
                                </td>
                                <td class="p-3">
                                    {{ formatNumber(fylke.antall_barn) }}
                                </td>
                                <td class="p-3">
                                    {{ formatNumber(fylke.aktive) }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>
        </template>

        <!-- Datakvalitetsrapport -->

        <p v-if="kvalitetPending" role="status">
            Laster datakvalitetsrapport...
        </p>

        <div v-else-if="kvalitetError" role="alert">
            <p class="text-red-600">
                Kunne ikke hente datakvalitetsrapport.
            </p>

            <button
                class="mt-2 underline"
                @click="refreshKvalitet()"
            >
                Prøv igjen
            </button>
        </div>

        <DatakvalitetStats
            v-else-if="datakvalitet"
            :rapport="datakvalitet"
        />

        <p v-else class="text-slate-500">
            Ingen datakvalitetsrapport tilgjengelig.
        </p>
        <AIAnalyse v-if="isAdmin" />
    </div>
</template>