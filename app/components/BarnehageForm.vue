<script setup lang="ts">
import type { BarnehageInput } from '#shared/types/barnehage';

const props = defineProps<{
  initialData?: BarnehageInput;
  onSave: (data: BarnehageInput) => Promise<void>;
}>();

const {
  kommuner,
  pending: kommunerPending,
  error: kommunerError,
} = useKommuner();

const createEmptyForm = (): BarnehageInput => ({
  navn: '',
  organisasjonsnummer: '',
  kommune_id: 0,
  antall_ansatte: 0,
  antall_barn: 0,
  email: null,
  aktiv: true,
  medlem_siden: '',
});

const barnehage = reactive<BarnehageInput>({
  ...createEmptyForm(),
  ...props.initialData,
});

const isEditing = computed(() => !!props.initialData);
const saving = ref(false);
const submitError = ref('');
const successMessage = ref('');

const errors = reactive({
  navn: '',
  organisasjonsnummer: '',
  kommune_id: '',
  antall_ansatte: '',
  antall_barn: '',
  email: '',
  medlem_siden: '',
});

const validateForm = () => {
  Object.keys(errors).forEach(key => {
    errors[key as keyof typeof errors] = '';
  });

  if (barnehage.navn.trim().length < 2) {
    errors.navn = 'Navnet må inneholde minst 2 tegn.';
  }

  if (!/^(?:\d{9}|TEST\d{5})$/.test(
    barnehage.organisasjonsnummer.trim()
  )) {
    errors.organisasjonsnummer =
      'Ugyldig organisasjonsnummer.';
  }

  if (!kommuner.value.some(k => k.id === barnehage.kommune_id)) {
    errors.kommune_id = 'Velg en kommune.';
  }

  if (
    !Number.isInteger(barnehage.antall_ansatte) ||
    barnehage.antall_ansatte < 0
  ) {
    errors.antall_ansatte = 'Oppgi et gyldig antall ansatte.';
  }

  if (
    !Number.isInteger(barnehage.antall_barn) ||
    barnehage.antall_barn < 0
  ) {
    errors.antall_barn = 'Oppgi et gyldig antall barn.';
  }

  if (
    barnehage.email &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(barnehage.email.trim())
  ) {
    errors.email = 'Ugyldig e-postadresse.';
  }

  if (!barnehage.medlem_siden) {
    errors.medlem_siden = 'Velg en medlemsdato.';
  }

  return !Object.values(errors).some(Boolean);
};

const handleSubmit = async () => {
  submitError.value = '';
  successMessage.value = '';

  if (saving.value || !validateForm()) return;

  saving.value = true;

  try {
    await props.onSave({
      navn: barnehage.navn.trim(),
      organisasjonsnummer: barnehage.organisasjonsnummer.trim(),
      kommune_id: barnehage.kommune_id,
      antall_ansatte: barnehage.antall_ansatte,
      antall_barn: barnehage.antall_barn,
      email: barnehage.email?.trim() || null,
      aktiv: barnehage.aktiv,
      medlem_siden: barnehage.medlem_siden,
    });

    successMessage.value = isEditing.value
      ? 'Barnehagen er oppdatert.'
      : 'Barnehagen er lagt til.';

    if (!isEditing.value) {
      Object.assign(barnehage, createEmptyForm());
    }
  } catch (error: unknown) {
    const fetchError = error as {
      data?: { statusMessage?: string };
    };

    submitError.value =
      fetchError?.data?.statusMessage ||
      'Kunne ikke lagre barnehagen.';
  } finally {
    saving.value = false;
  }
};
</script>

<template>
  <form
    class="space-y-4 rounded-lg border border-slate-200 bg-white p-6"
    novalidate
    @submit.prevent="handleSubmit"
  >
    <h2 class="text-xl font-semibold">
      {{ isEditing ? 'Rediger barnehage' : 'Ny barnehage' }}
    </h2>

    <div class="grid gap-4 md:grid-cols-2">
      <label class="flex flex-col gap-1">
        Navn
        <input
          v-model.trim="barnehage.navn"
          class="rounded border p-2"
          type="text"
          required
        />
        <span class="text-sm text-red-600">
          {{ errors.navn }}
        </span>
      </label>

      <label class="flex flex-col gap-1">
        Organisasjonsnummer
        <input
          v-model.trim="barnehage.organisasjonsnummer"
          class="rounded border p-2"
          type="text"
          required
        />
        <span class="text-sm text-red-600">
          {{ errors.organisasjonsnummer }}
        </span>
      </label>

      <label class="flex flex-col gap-1">
        Kommune
        <select
          v-model="barnehage.kommune_id"
          class="rounded border p-2"
          :disabled="kommunerPending || !!kommunerError"
          required
        >
          <option :value="0" disabled>
            Velg kommune
          </option>

          <option
            v-for="kommune in kommuner"
            :key="kommune.id"
            :value="kommune.id"
          >
            {{ kommune.navn }}
          </option>
        </select>

        <span v-if="kommunerPending" class="text-sm">
          Laster kommuner...
        </span>

        <span v-if="kommunerError" class="text-sm text-red-600">
          Kunne ikke hente kommuner.
        </span>

        <span class="text-sm text-red-600">
          {{ errors.kommune_id }}
        </span>
      </label>

      <label class="flex flex-col gap-1">
        E-post
        <input
          v-model.trim="barnehage.email"
          class="rounded border p-2"
          type="email"
        />
        <span class="text-sm text-red-600">
          {{ errors.email }}
        </span>
      </label>

      <label class="flex flex-col gap-1">
        Antall ansatte
        <input
          v-model.number="barnehage.antall_ansatte"
          class="rounded border p-2"
          type="number"
          min="0"
          step="1"
        />
        <span class="text-sm text-red-600">
          {{ errors.antall_ansatte }}
        </span>
      </label>

      <label class="flex flex-col gap-1">
        Antall barn
        <input
          v-model.number="barnehage.antall_barn"
          class="rounded border p-2"
          type="number"
          min="0"
          step="1"
        />
        <span class="text-sm text-red-600">
          {{ errors.antall_barn }}
        </span>
      </label>

      <label class="flex flex-col gap-1">
        Medlem siden
        <input
          v-model="barnehage.medlem_siden"
          class="rounded border p-2"
          type="date"
          required
        />
        <span class="text-sm text-red-600">
          {{ errors.medlem_siden }}
        </span>
      </label>
    </div>

    <label class="flex items-center gap-2">
      <input
        v-model="barnehage.aktiv"
        type="checkbox"
      />
      Aktivt medlemskap
    </label>

    <p
      v-if="submitError"
      role="alert"
      class="text-sm text-red-600"
    >
      {{ submitError }}
    </p>

    <p
      v-if="successMessage"
      role="status"
      class="text-sm text-green-700"
    >
      {{ successMessage }}
    </p>

    <button
      type="submit"
      :disabled="saving || kommunerPending || !!kommunerError"
      class="rounded bg-slate-900 px-4 py-2 text-white disabled:opacity-50"
    >
      {{
        saving
          ? 'Lagrer...'
          : isEditing
            ? 'Oppdater barnehage'
            : 'Legg til barnehage'
      }}
    </button>
  </form>
</template>