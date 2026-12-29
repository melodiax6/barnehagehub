
<script setup lang="ts">
import type {
  Barnehage,
  BarnehageInput,
} from '#shared/types/barnehage';

const route = useRoute();
const { isAdmin } = useAuth();

const showEditForm = ref(false);

const {
  data: barnehage,
  pending,
  error,
  refresh,
} = useFetch<Barnehage>(
  () => `/api/barnehager/${route.params.id}`
);

const handleUpdate = async (data: BarnehageInput) => {
  if (!isAdmin.value) {
    throw new Error('Ingen tilgang');
  }

  await $fetch(`/api/barnehager/${route.params.id}`, {
    method: 'PATCH',
    body: data,
  });

  await refresh();
  await refreshNuxtData('barnehager');
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat('nb-NO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(value));
}

function formatNumber(value: number) {
  return new Intl.NumberFormat('nb-NO').format(value);
}
</script>

<template>
  <div class="space-y-6">
    <NuxtLink
      to="/barnehager"
      class="inline-flex items-center gap-2 rounded text-sm font-medium text-slate-600 hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
    >
      <span aria-hidden="true">←</span>
      Tilbake til medlemsoversikten
    </NuxtLink>

    <div
      v-if="pending && !barnehage"
      role="status"
      class="rounded-xl border border-slate-200 bg-white p-10 text-center text-slate-500"
    >
      Laster barnehage...
    </div>

    <div
      v-else-if="error"
      role="alert"
      class="rounded-xl border border-red-200 bg-red-50 p-6"
    >
      <p class="font-medium text-red-700">
        {{
          error.statusCode === 404
            ? 'Barnehagen finnes ikke.'
            : 'Kunne ikke hente barnehagen.'
        }}
      </p>

      <button
        v-if="error.statusCode !== 404"
        type="button"
        class="mt-3 cursor-pointer rounded-lg bg-white px-4 py-2 text-sm font-medium text-red-700 ring-1 ring-red-200 hover:bg-red-100"
        @click="refresh()"
      >
        Prøv igjen
      </button>
    </div>

    <div v-else-if="barnehage" class="space-y-6">
      <header
        class="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"
      >
        <div class="min-w-0">
          <p class="mb-2 text-sm font-medium text-blue-600">
            Medlemsregister
          </p>

          <h1 class="break-words text-3xl font-bold tracking-tight text-slate-900">
            {{ barnehage.navn }}
          </h1>

          <p class="mt-2 text-sm text-slate-500">
            {{ barnehage.kommuner?.navn ?? 'Ukjent kommune' }}
            · Org.nr. {{ barnehage.organisasjonsnummer }}
          </p>
        </div>

        <button
          v-if="isAdmin"
          type="button"
          :aria-expanded="showEditForm"
          aria-controls="edit-barnehage-form"
          class="shrink-0 cursor-pointer rounded-lg px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          :class="showEditForm
            ? 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100'
            : 'bg-blue-600 text-white hover:bg-blue-700'"
          @click="showEditForm = !showEditForm"
        >
          {{ showEditForm ? 'Lukk skjema' : 'Rediger barnehage' }}
        </button>
      </header>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm font-medium text-slate-500">
            Antall ansatte
          </p>

          <p class="mt-3 text-3xl font-bold tabular-nums text-slate-900">
            {{ formatNumber(barnehage.antall_ansatte) }}
          </p>
        </article>

        <article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm font-medium text-slate-500">
            Antall barn
          </p>

          <p class="mt-3 text-3xl font-bold tabular-nums text-slate-900">
            {{ formatNumber(barnehage.antall_barn) }}
          </p>
        </article>

        <article class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <p class="text-sm font-medium text-slate-500">
            Medlemsstatus
          </p>

          <span
            class="mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-semibold"
            :class="barnehage.aktiv
              ? 'bg-emerald-50 text-emerald-800'
              : 'bg-slate-100 text-slate-600'"
          >
            <span
              aria-hidden="true"
              class="h-2 w-2 rounded-full"
              :class="barnehage.aktiv
                ? 'bg-emerald-500'
                : 'bg-slate-400'"
            />

            {{ barnehage.aktiv ? 'Aktiv' : 'Inaktiv' }}
          </span>
        </article>
      </div>

      <section class="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
        <h2 class="text-lg font-semibold text-slate-900">
          Barnehageinformasjon
        </h2>

        <dl class="mt-5 grid gap-6 border-t border-slate-100 pt-5 sm:grid-cols-2">
          <div>
            <dt class="text-sm text-slate-500">
              Organisasjonsnummer
            </dt>
            <dd class="mt-1 font-medium text-slate-900">
              {{ barnehage.organisasjonsnummer }}
            </dd>
          </div>

          <div>
            <dt class="text-sm text-slate-500">
              Kommune
            </dt>
            <dd class="mt-1 font-medium text-slate-900">
              {{ barnehage.kommuner?.navn ?? 'Ukjent kommune' }}
            </dd>
          </div>

          <div>
            <dt class="text-sm text-slate-500">
              E-post
            </dt>
            <dd class="mt-1 break-all font-medium">
              <span v-if="barnehage.email" class="text-slate-900">
                {{ barnehage.email }}
              </span>

              <span
                v-else
                class="inline-flex rounded-full bg-amber-50 px-3 py-1 text-xs text-amber-800"
              >
                Ikke registrert
              </span>
            </dd>
          </div>

          <div>
            <dt class="text-sm text-slate-500">
              Medlem siden
            </dt>
            <dd class="mt-1 font-medium text-slate-900">
              {{ formatDate(barnehage.medlem_siden) }}
            </dd>
          </div>

          <div>
            <dt class="text-sm text-slate-500">
              Sist oppdatert
            </dt>
            <dd class="mt-1 font-medium text-slate-900">
              {{ formatDate(barnehage.updated_at) }}
            </dd>
          </div>
        </dl>
      </section>

      <section
        v-if="isAdmin"
        v-show="showEditForm"
        id="edit-barnehage-form"
      >
        <BarnehageForm
          :key="barnehage.id"
          :initial-data="barnehage"
          :on-save="handleUpdate"
        />
      </section>
    </div>
  </div>
</template>
