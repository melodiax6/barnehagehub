<template>
  <div class="flex min-h-screen">
    <aside class="w-64 shrink-0 bg-slate-900 p-6 text-white">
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
    </aside>

    <main class="min-w-0 flex-1 bg-slate-50 p-8">
      <slot />
    </main>
  </div>
</template>