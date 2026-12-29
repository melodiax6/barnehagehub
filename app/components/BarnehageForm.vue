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
    class="space-y-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    novalidate
    @submit.prevent="handleSubmit"
  >
    <header class="border-b border-slate-100 pb-5">
      <h2 class="text-xl font-semibold text-slate-900">
        {{ isEditing ? 'Rediger barnehage' : 'Ny barnehage' }}
      </h2>

      <p class="mt-1 text-sm text-slate-500">
        {{
          isEditing
            ? 'Oppdater informasjonen i medlemsregisteret.'
            : 'Registrer en ny barnehage i medlemsregisteret.'
        }}
      </p>

      <p class="mt-2 text-xs text-slate-500">
        Felter merket med * er obligatoriske.
      </p>
    </header>

    <fieldset :disabled="saving" class="space-y-6">
      <section class="space-y-4">
        <h3 class="text-sm font-semibold text-slate-900">
          Grunnleggende informasjon
        </h3>

        <div class="grid gap-5 md:grid-cols-2">
          <label class="form-field">
            <span>Navn *</span>
            <input
              v-model.trim="barnehage.navn"
              type="text"
              placeholder="Barnehagens navn"
              :aria-invalid="!!errors.navn"
              required
            />
            <span v-if="errors.navn" class="field-error" role="alert">
              {{ errors.navn }}
            </span>
          </label>

          <label class="form-field">
            <span>Organisasjonsnummer *</span>
            <input
              v-model.trim="barnehage.organisasjonsnummer"
              type="text"
              placeholder="Organisasjonsnummer"
              :aria-invalid="!!errors.organisasjonsnummer"
              required
            />
            <span
              v-if="errors.organisasjonsnummer"
              class="field-error"
              role="alert"
            >
              {{ errors.organisasjonsnummer }}
            </span>
          </label>

          <label class="form-field">
            <span>Kommune *</span>
            <select
              v-model="barnehage.kommune_id"
              :disabled="kommunerPending || !!kommunerError"
              :aria-invalid="!!errors.kommune_id"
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

            <span
              v-if="kommunerPending"
              role="status"
              class="text-xs text-slate-500"
            >
              Laster kommuner...
            </span>

            <span v-if="kommunerError" class="field-error" role="alert">
              Kunne ikke hente kommuner.
            </span>

            <span v-if="errors.kommune_id" class="field-error" role="alert">
              {{ errors.kommune_id }}
            </span>
          </label>

          <label class="form-field">
            <span>
              E-post
              <span class="font-normal text-slate-500">(valgfritt)</span>
            </span>
            <input
              v-model.trim="barnehage.email"
              type="email"
              placeholder="kontakt@example.com"
              :aria-invalid="!!errors.email"
            />
            <span v-if="errors.email" class="field-error" role="alert">
              {{ errors.email }}
            </span>
          </label>
        </div>
      </section>

      <section class="space-y-4 border-t border-slate-100 pt-5">
        <h3 class="text-sm font-semibold text-slate-900">
          Kapasitet
        </h3>

        <div class="grid gap-5 sm:grid-cols-2">
          <label class="form-field">
            <span>Antall ansatte *</span>
            <input
              v-model.number="barnehage.antall_ansatte"
              type="number"
              min="0"
              step="1"
              :aria-invalid="!!errors.antall_ansatte"
              required
            />
            <span
              v-if="errors.antall_ansatte"
              class="field-error"
              role="alert"
            >
              {{ errors.antall_ansatte }}
            </span>
          </label>

          <label class="form-field">
            <span>Antall barn *</span>
            <input
              v-model.number="barnehage.antall_barn"
              type="number"
              min="0"
              step="1"
              :aria-invalid="!!errors.antall_barn"
              required
            />
            <span
              v-if="errors.antall_barn"
              class="field-error"
              role="alert"
            >
              {{ errors.antall_barn }}
            </span>
          </label>
        </div>
      </section>

      <section class="space-y-4 border-t border-slate-100 pt-5">
        <h3 class="text-sm font-semibold text-slate-900">
          Medlemskap
        </h3>

        <div class="grid items-start gap-5 md:grid-cols-2">
          <label class="form-field">
            <span>Medlem siden *</span>
            <input
              v-model="barnehage.medlem_siden"
              type="date"
              :aria-invalid="!!errors.medlem_siden"
              required
            />
            <span
              v-if="errors.medlem_siden"
              class="field-error"
              role="alert"
            >
              {{ errors.medlem_siden }}
            </span>
          </label>

          <label
            class="flex cursor-pointer items-center gap-3 rounded-lg border border-slate-200 bg-slate-50 p-4"
          >
            <input
              v-model="barnehage.aktiv"
              type="checkbox"
              class="h-5 w-5 shrink-0 accent-blue-600"
            />

            <span>
              <span class="block text-sm font-medium text-slate-800">
                Aktivt medlemskap
              </span>
              <span class="mt-1 block text-xs text-slate-500">
                Barnehagen er et aktivt medlem.
              </span>
            </span>
          </label>
        </div>
      </section>
    </fieldset>

    <p
      v-if="submitError"
      role="alert"
      class="rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
    >
      {{ submitError }}
    </p>

    <p
      v-if="successMessage"
      role="status"
      class="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800"
    >
      {{ successMessage }}
    </p>

    <footer class="flex justify-end border-t border-slate-100 pt-5">
      <button
        type="submit"
        :disabled="saving || kommunerPending || !!kommunerError"
        class="w-full cursor-pointer rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
      >
        {{
          saving
            ? 'Lagrer...'
            : isEditing
              ? 'Oppdater barnehage'
              : 'Legg til barnehage'
        }}
      </button>
    </footer>
  </form>
</template>

<style scoped>
.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  min-width: 0;
  font-size: 0.875rem;
  font-weight: 500;
  color: #334155;
}

.form-field input,
.form-field select {
  width: 100%;
  min-width: 0;
  min-height: 44px;
  padding: 0.625rem 0.75rem;
  border: 1px solid #cbd5e1;
  border-radius: 0.5rem;
  background: white;
  color: #0f172a;
  font-size: 0.875rem;
  font-weight: 400;
  transition: border-color 150ms, box-shadow 150ms;
}

.form-field input::placeholder {
  color: #64748b;
}

.form-field input:focus,
.form-field select:focus {
  outline: none;
  border-color: #2563eb;
  box-shadow: 0 0 0 3px #dbeafe;
}

.form-field [aria-invalid='true'] {
  border-color: #dc2626;
}

.form-field input:disabled,
.form-field select:disabled {
  background: #f8fafc;
  cursor: not-allowed;
  opacity: 0.7;
}

.field-error {
  color: #b91c1c;
  font-size: 0.75rem;
  font-weight: 400;
}
</style>
