
<script setup lang="ts">
const { $supabase } = useNuxtApp();
const { user } = useAuth();
const route = useRoute();

const isLoggingOut = ref(false);
const menuOpen = ref(false);

const navigation = [
  { label: 'Oversikt', to: '/' },
  { label: 'Barnehager', to: '/barnehager' },
  { label: 'Rapporter', to: '/rapporter' },
];

const roleLabel = computed(() => {
  if (user.value?.role === 'admin') return 'Administrator';
  if (user.value?.role === 'employee') return 'Ansatt';
  return '';
});

function isActive(path: string) {
  if (path === '/') return route.path === '/';

  return route.path === path ||
    route.path.startsWith(`${path}/`);
}

watch(
  () => route.path,
  () => {
    menuOpen.value = false;
  },
);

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
  <div class="min-h-screen bg-slate-50 text-slate-900">
    <a
      href="#main-content"
      class="sr-only z-50 rounded-lg bg-white px-4 py-3 text-blue-700 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >
      Hopp til hovedinnhold
    </a>

    <!-- Desktop sidebar -->
    <aside
      class="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col overflow-y-auto bg-slate-900 p-6 text-white lg:flex"
    >
      <NuxtLink
        to="/"
        class="rounded focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
      >
        <span class="block text-xl font-bold tracking-tight">
          BarnehageHub
        </span>

        <span class="mt-1 block text-xs text-slate-400">
          Medlemsadministrasjon
        </span>
      </NuxtLink>

      <div class="mb-4 mt-10 text-xs font-semibold uppercase tracking-wider text-slate-400">
        Navigasjon
      </div>

      <nav aria-label="Hovedmeny" class="flex flex-col gap-2">
        <NuxtLink
          v-for="item in navigation"
          :key="item.to"
          :to="item.to"
          :aria-current="isActive(item.to) ? 'page' : undefined"
          class="rounded-lg px-4 py-3 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          :class="isActive(item.to)
            ? 'bg-slate-700 text-white'
            : 'text-slate-300 hover:bg-slate-800 hover:text-white'"
        >
          {{ item.label }}
        </NuxtLink>
      </nav>

      <div class="mt-auto space-y-4 pt-10">
        <div class="rounded-lg border border-slate-700 bg-slate-800/50 p-4">
          <p class="text-xs text-slate-400">
            Demoversjon
          </p>

          <p class="mt-1 text-sm font-medium text-slate-200">
            Fiktive medlemsdata
          </p>
        </div>

        <div
          v-if="user"
          class="border-t border-slate-700 pt-4"
        >
          <p class="text-sm font-semibold text-white">
            {{ roleLabel }}
          </p>

          <p class="mt-1 break-all text-xs text-slate-400">
            {{ user.email }}
          </p>
        </div>

        <button
          type="button"
          :disabled="isLoggingOut"
          class="w-full cursor-pointer rounded-lg border border-slate-700 px-4 py-3 text-left text-sm font-medium text-slate-300 transition-colors hover:bg-slate-800 hover:text-white focus-visible:outline-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-50"
          @click="handleLogout"
        >
          {{ isLoggingOut ? 'Logger ut...' : 'Logg ut' }}
        </button>
      </div>
    </aside>

    <!-- Mobile header -->
    <header class="sticky top-0 z-30 bg-slate-900 text-white lg:hidden">
      <div class="flex items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <NuxtLink
          to="/"
          class="text-lg font-bold tracking-tight"
          @click="menuOpen = false"
        >
          BarnehageHub
        </NuxtLink>

        <button
          type="button"
          :aria-expanded="menuOpen"
          :aria-label="menuOpen ? 'Lukk meny' : 'Åpne meny'"
          aria-controls="mobile-navigation"
          class="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-slate-700 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-white"
          @click="menuOpen = !menuOpen"
        >
          <svg
            aria-hidden="true"
            class="h-6 w-6"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
          >
            <path
              v-if="menuOpen"
              d="M6 6l12 12M18 6L6 18"
            />
            <path
              v-else
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      <div
        v-show="menuOpen"
        id="mobile-navigation"
        class="space-y-4 border-t border-slate-700 px-4 pb-5 pt-4 sm:px-6"
      >
        <nav aria-label="Mobilmeny" class="flex flex-col gap-2">
          <NuxtLink
            v-for="item in navigation"
            :key="item.to"
            :to="item.to"
            :aria-current="isActive(item.to) ? 'page' : undefined"
            class="rounded-lg px-4 py-3 text-sm font-medium focus-visible:outline-2 focus-visible:outline-white"
            :class="isActive(item.to)
              ? 'bg-slate-700 text-white'
              : 'text-slate-300 hover:bg-slate-800'"
            @click="menuOpen = false"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>

        <div class="border-t border-slate-700 pt-4">
          <p class="text-sm font-semibold">
            {{ roleLabel }}
          </p>

          <p class="mt-1 break-all text-xs text-slate-400">
            {{ user?.email }}
          </p>

          <p class="mt-2 text-xs text-slate-400">
            Demoversjon · Fiktive medlemsdata
          </p>
        </div>

        <button
          type="button"
          :disabled="isLoggingOut"
          class="w-full cursor-pointer rounded-lg border border-slate-700 px-4 py-3 text-left text-sm font-medium text-slate-300 hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-white disabled:opacity-50"
          @click="handleLogout"
        >
          {{ isLoggingOut ? 'Logger ut...' : 'Logg ut' }}
        </button>
      </div>
    </header>

    <!-- Main content -->
    <main
      id="main-content"
      tabindex="-1"
      class="min-w-0 lg:ml-64"
    >
      <div class="mx-auto w-full max-w-[1600px] p-4 sm:p-6 xl:p-8">
        <slot />
      </div>
    </main>
  </div>
</template>
