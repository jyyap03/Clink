<template>
  <div class="flex">
    <aside class="w-56 bg-slate-100 shrink-0">
      <div class="flex flex-col justify-between h-full">
        <div class="flex flex-col justify-start items-start">
          <div class="p-4">
            <button
              @click="goHome"
              class="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-violet-600 hover:cursor-pointer"
            >
              Clink
            </button>
          </div>

          <!--Navigation-->
          <div class="w-full flex flex-col gap-3 p-2">
            <div class="">
              <button
                @click="goHome"
                class="w-full flex text-lg font-semibold items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-200 hover:cursor-pointer"
                :class="page.url === '/' ? 'bg-indigo-100' : ''"
              >
                <span
                  ><svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-6"
                  >
                    <path
                      d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z"
                    />
                    <path
                      d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"
                    />
                  </svg>
                </span>
                Home
              </button>
            </div>

            <div class="">
              <button
                @click="goCreatePost"
                class="w-full flex text-lg font-semibold items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-200 hover:cursor-pointer"
                :class="page.url === '/create-post' ? 'bg-indigo-100' : ''"
              >
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-6"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </span>
                Create
              </button>
            </div>

            <div class="">
              <button
                class="w-full flex text-lg font-semibold items-center gap-2 px-2 py-1 rounded-full hover:bg-gray-200 hover:cursor-pointer"
                :class="page.url === '/settings' ? 'bg-indigo-100' : ''"
              >
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-6"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </span>
                Settings
              </button>
            </div>
          </div>
        </div>
        <div class="p-2">
          <button
            class="w-full flex gap-2 px-2 py-1 text-lg font-semibold items-center rounded-full hover:bg-gray-200"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="size-6 shrink-0"
            >
              <path
                fill-rule="evenodd"
                d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                clip-rule="evenodd"
              />
            </svg>

            <span class="truncate">{{ userName }}</span>
          </button>
        </div>
      </div>
    </aside>

    <div class="flex-1 flex flex-col min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
      <header
        class="sticky top-0 z-50 flex items-center justify-between h-16 bg-slate-100 px-[0.8rem]"
      >
        <div v-if="page.url === '/'" class="flex gap-12 font-semibold m-3 mt-12">
          <div>Discover</div>
          <div>Chain</div>
          <div>Connect</div>
        </div>

        <div class="flex items-center gap-2">
          <button
            @click="logout"
            class="inline-flex items-center justify-center w-10 h-10 mr-2 text-gray-500 rounded-full hover:bg-red-50 hover:text-red-500 hover:cursor-pointer transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="1.5"
              stroke="currentColor"
              class="size-6 rotate-180"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"
              />
            </svg>
          </button>
        </div>
      </header>

      <main class="flex-1 p-6 overflow-y-auto bg-slate-100 overflow-x-hidden">
        <div class="mx-auto">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup>
import { router, usePage } from '@inertiajs/vue3'
import { ref, onMounted, onUnmounted, computed } from 'vue'
import axios from 'axios'

const userName = ref('')

const windowWidth = ref(window.innerWidth)

const isMobile = computed(() => {
  return windowWidth.value <= 768
})

function handleResize() {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', handleResize)

  getUserName()
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

const page = usePage()

function logout() {
  router.post('/logout')
}

function goHome() {
  router.get('/')
}

function goCreatePost() {
  router.get('/create-post')
}

async function getUserName() {
  const res = await axios.get('/api/get-username')
  const fullName = res.data.fullName
  const capUserName = fullName
    .split(' ')
    .map((name) => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase())
    .join(' ')
  userName.value = capUserName
}
</script>

<style lang="scss" scoped></style>
