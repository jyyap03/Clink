<template>
  <div class="flex flex-col min-h-screen">
    <!-- Header stays OUTSIDE of drawer -->
    <header class="flex items-center justify-between bg-blue-400 font-bold w-full h-[10vh] px-4">
      <!-- Button to open drawer -->
      <label for="my-drawer-4" class="btn btn-ghost btn-circle drawer-button">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
             stroke-linejoin="round" stroke-linecap="round" stroke-width="2"
             fill="none" stroke="currentColor" class="inline-block size-8 my-1.5">
          <path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"/>
          <path d="M9 4v16"/>
          <path d="M14 10l2 2l-2 2"/>
        </svg>
      </label>

      <Button @click="goHome" class="hover:bg-gray-200 text-2xl">Clink</Button>

      <Button @click="goCreatePost" class="hover:bg-gray-200">Create Post</Button>

      <Button @click="logout" class="hover:bg-gray-200">Logout</Button>
    </header>

    <!-- Drawer BELOW the header -->
    <div class="drawer drawer-open flex-1">
      <input id="my-drawer-4" type="checkbox" class="drawer-toggle" />

      <div class="drawer-content p-4">
        <!-- Page content -->
        <slot />
      </div>

      <div class="drawer-side">
        <label for="my-drawer-4" aria-label="close sidebar" class="drawer-overlay"></label>
        <div class="is-drawer-close:w-14 is-drawer-open:w-64 bg-base-200 flex flex-col items-start min-h-full">
          <ul class="menu w-full grow">
            <li>
              <button class="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Homepage">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                     stroke-linejoin="round" stroke-linecap="round" stroke-width="2"
                     fill="none" stroke="currentColor" class="inline-block size-5 my-1.5">
                  <path d="M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"/>
                  <path d="M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
                </svg>
                <span class="is-drawer-close:hidden">Homepage</span>
              </button>
            </li>
            <li>
              <button class="is-drawer-close:tooltip is-drawer-close:tooltip-right" data-tip="Settings">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
                     stroke-linejoin="round" stroke-linecap="round" stroke-width="2"
                     fill="none" stroke="currentColor" class="inline-block size-5 my-1.5">
                  <path d="M20 7h-9"/>
                  <path d="M14 17H5"/>
                  <circle cx="17" cy="17" r="3"/>
                  <circle cx="7" cy="7" r="3"/>
                </svg>
                <span class="is-drawer-close:hidden">Settings</span>
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { router } from '@inertiajs/vue3'

function logout() {
  router.post('/logout')
}

function goHome() {
  router.get('/')
}

function goCreatePost() {
  router.get('/create-post')
}
</script>

<style lang="scss" scoped>

</style>