<script setup lang="ts">
definePageMeta({
  layout: false,
});
const { $supabase } = useNuxtApp();

const email = ref('');
const password = ref('');
const loading = ref(false);
const errorMessage = ref('');

async function handleLogin() {
  if (loading.value) return;

  loading.value = true;
  errorMessage.value = '';

  try {
    const { error } = await $supabase.auth.signInWithPassword({
      email: email.value.trim(),
      password: password.value,
    });

    if (error) {
      errorMessage.value = 'Ugyldig e-post eller passord.';
      return;
    }

    await navigateTo('/');
  } catch {
    errorMessage.value = 'Kunne ikke logge inn. Prøv igjen.';
  } finally {
    loading.value = false;
  }
}
</script>
<template>
  <main class="flex min-h-screen items-center justify-center bg-slate-100 px-4">
    <div class="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm">

      <p class="mb-2 text-sm font-semibold text-emerald-700">
        BarnehageHub
      </p>

      <h1 class="text-3xl font-bold text-slate-900">
        Logg inn
      </h1>

      <p class="mb-8 mt-2 text-sm text-slate-500">
        Medlemsadministrasjon for barnehager
      </p>

      <form class="space-y-5" @submit.prevent="handleLogin">
        <div>
          <label for="email" class="mb-2 block text-sm font-medium">
            E-postadresse
          </label>

          <input
            id="email"
            v-model.trim="email"
            type="email"
            autocomplete="username"
            required
            class="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <div>
          <label for="password" class="mb-2 block text-sm font-medium">
            Passord
          </label>

          <input
            id="password"
            v-model="password"
            type="password"
            autocomplete="current-password"
            required
            class="w-full rounded-lg border border-slate-300 px-4 py-3 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-100"
          />
        </div>

        <p
          v-if="errorMessage"
          role="alert"
          class="rounded-lg bg-red-50 p-3 text-sm text-red-700"
        >
          {{ errorMessage }}
        </p>

        <button
          type="submit"
          :disabled="loading"
          class="w-full rounded-lg bg-emerald-700 px-4 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:opacity-50"
        >
          {{ loading ? 'Logger inn...' : 'Logg inn' }}
        </button>
      </form>

    </div>
  </main>
</template>