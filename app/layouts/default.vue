<script setup lang="ts">
const { $supabase } = useNuxtApp();

const isLoggingOut = ref(false);

async function handleLogout() {
  if (isLoggingOut.value) return;

  isLoggingOut.value = true;

  try {
    const { error } = await $supabase.auth.signOut({
      scope: 'local',
    });

    if (error) throw error;

    clearNuxtData();

    await navigateTo('/login', {
      replace: true,
    });
  } catch {
    alert('Kunne ikke logge ut. Prøv igjen.');
  } finally {
    isLoggingOut.value = false;
  }
}
</script>

<template>
  <div class="flex min-h-screen">
    <aside class="flex w-64 shrink-0 flex-col bg-slate-900 p-6 text-white">
      <NuxtLink to="/" class="mb-10 block text-xl font-bold">
        BarnehageHub
      </NuxtLink>

      <nav class="flex flex-col gap-2">
        <NuxtLink
          to="/"
          exact-active-class="bg-slate-700"
          class="rounded-lg px-4 py-3 transition-colors hover:bg-slate-800"
        >
          Oversikt
        </NuxtLink>

        <NuxtLink
          to="/barnehager"
          active-class="bg-slate-700"
          class="rounded-lg px-4 py-3 transition-colors hover:bg-slate-800"
        >
          Barnehager
        </NuxtLink>

        <NuxtLink
          to="/rapporter"
          active-class="bg-slate-700"
          class="rounded-lg px-4 py-3 transition-colors hover:bg-slate-800"
        >
          Rapporter
        </NuxtLink>
      </nav>

    <button
  type="button"
  :disabled="isLoggingOut"
  class="mt-auto w-full rounded-lg px-4 py-3 text-left text-sm text-slate-300 transition hover:bg-slate-800 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
  @click="handleLogout"
>
  {{ isLoggingOut ? 'Logger ut...' : 'Logg ut' }}
</button>
    </aside>

    <main class="min-w-0 flex-1 bg-slate-50 p-8">
      <slot />
    </main>
  </div>
</template>