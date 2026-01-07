<template>
  <div class="min-h-screen overflow-x-hidden">
    <!-- Left Nav Bar -->
    <aside
      v-if="!isMobile"
      class="fixed top-0 left-0 w-56 h-screen bg-gray-50 z-40 border-r border-gray-200/50"
    >
      <div class="flex flex-col justify-between h-full">
        <div class="flex flex-col justify-start items-start">
          <div class="py-4 px-7">
            <button
              @click="goToPage('/')"
              class="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-violet-600 hover:cursor-pointer"
            >
              Clink
            </button>
          </div>

          <!--Navigation-->
          <div class="w-full flex flex-col gap-0.5 py-2 px-4">
            <div class="">
              <button
                @click="goToPage('/')"
                class="w-full flex text-md items-center gap-6 px-3 py-2 rounded-xl hover:cursor-pointer"
                :class="page.url === '/' ? 'bg-indigo-100 font-bold' : 'hover:bg-gray-200 font-normal'"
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
                @click="goToPage('/create-post')"
                class="w-full flex text-md items-center gap-6 px-3 py-2 rounded-xl hover:cursor-pointer"
                :class="page.url === '/create-post' ? 'bg-indigo-100 font-bold' : 'hover:bg-gray-200 font-normal'"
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
                class="w-full flex text-md items-center gap-6 px-3 py-2 rounded-xl hover:cursor-pointer"
                :class="page.url === '/notifications' ? 'bg-indigo-100 font-bold' : 'hover:bg-gray-200 font-normal'"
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
                      d="M5.25 9a6.75 6.75 0 0 1 13.5 0v.75c0 2.123.8 4.057 2.118 5.52a.75.75 0 0 1-.297 1.206c-1.544.57-3.16.99-4.831 1.243a3.75 3.75 0 1 1-7.48 0 24.585 24.585 0 0 1-4.831-1.244.75.75 0 0 1-.298-1.205A8.217 8.217 0 0 0 5.25 9.75V9Zm4.502 8.9a2.25 2.25 0 1 0 4.496 0 25.057 25.057 0 0 1-4.496 0Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </span>
                Notifications
              </button>
            </div>

            <!-- <div class="">
              <button
                class="w-full flex text-md font-medium items-center gap-2 px-3 py-1.5 rounded-full hover:cursor-pointer"
                :class="page.url === '/settings' ? 'bg-indigo-100' : 'hover:bg-gray-200'"
              >
                <span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-5"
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
            </div> -->
          </div>
        </div>

        <!--Profile Dropdown-->
        <div v-if="isLoggedIn === true" class="py-2 px-4 dropdown dropdown-top dropdown-center">
          <button
            tabindex="0"
            class="w-full flex gap-6 px-3 py-2 text-md font-normal items-center rounded-xl hover:bg-gray-200 focus:bg-gray-200"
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
          <ul
            tabindex="-1"
            class="dropdown-content menu bg-slate-200 rounded-box z-1 w-52 p-2 shadow-sm"
          >
            <li @click="logout" class="group">
              <a>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-5 group-hover:text-red-600/80"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M15.75 9V5.25A2.25 2.25 0 0 0 13.5 3h-6a2.25 2.25 0 0 0-2.25 2.25v13.5A2.25 2.25 0 0 0 7.5 21h6a2.25 2.25 0 0 0 2.25-2.25V15m3 0 3-3m0 0-3-3m3 3H9"
                  />
                </svg>

                <span class="font-semibold group-hover:text-red-600">Logout</span></a
              >
            </li>

            <li class="group">
              <a>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-5 group-hover:text-green-700/80"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z"
                      clip-rule="evenodd"
                    />
                  </svg>

                <span class="font-semibold group-hover:text-green-700">Settings</span></a
              >
            </li>

            <li @click="" class="group">
              <a>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="size-5 group-hover:text-blue-600/80"
                >
                  <path
                    fill-rule="evenodd"
                    d="M4.5 3.75a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V6.75a3 3 0 0 0-3-3h-15Zm4.125 3a2.25 2.25 0 1 0 0 4.5 2.25 2.25 0 0 0 0-4.5Zm-3.873 8.703a4.126 4.126 0 0 1 7.746 0 .75.75 0 0 1-.351.92 7.47 7.47 0 0 1-3.522.877 7.47 7.47 0 0 1-3.522-.877.75.75 0 0 1-.351-.92ZM15 8.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15ZM14.25 12a.75.75 0 0 1 .75-.75h3.75a.75.75 0 0 1 0 1.5H15a.75.75 0 0 1-.75-.75Zm.75 2.25a.75.75 0 0 0 0 1.5h3.75a.75.75 0 0 0 0-1.5H15Z"
                    clip-rule="evenodd"
                  />
                </svg>

                <span
                  @click="goToPage(`/profile/${userId}`)"
                  class="font-semibold group-hover:text-blue-600"
                  >View Profile</span
                ></a
              >
            </li>
          </ul>
        </div>

        <div v-else class="flex items-start">
          <button
            @click="goToPage('/login')"
            class="m-4 w-full hover:bg-gray-200 font-normal py-2 px-4 rounded-xl"
          >
            Login/Register
          </button>
        </div>
      </div>
    </aside>

    <div
      class="flex-1 flex flex-col min-h-screen min-w-0 bg-gray-50 font-sans text-slate-900"
      :class="{ 'pl-60': !isMobile }"
    >
      <!-- <header
        v-if="!isMobile"
        class="sticky top-0 z-50 flex items-center justify-between h-16 bg-slate-100 px-[0.8rem]"
      >
        <div v-if="page.url === '/'" class="flex gap-12 font-semibold m-3 mt-12">
          <div>Discover</div>
          <div>Chain</div>
          <div>Connect</div>
        </div>
      </header> -->

      <header
        v-if="isMobile"
        class="fixed top-0 z-50 w-full flex items-center justify-between h-16 bg-gray-50 px-[0.8rem]"
      >
        <div class="p-4">
          <button
            @click="goToPage('/')"
            class="text-3xl font-extrabold tracking-tight text-transparent bg-clip-text bg-linear-to-r from-blue-600 to-violet-600 hover:cursor-pointer"
          >
            Clink
          </button>
        </div>
      </header>

      <!--Right Bar-->
      <!-- <aside v-if="!isMobile" class="fixed right-0 top-0 h-screen w-60 bg-gray-50 shrink-0">
        <div class="flex flex-col justify-between h-full">
        <div class="flex flex-col justify-start items-start">
          <div class="p-4 font-bold text-xl">
            Associated Chains
          </div>
        </div>
        </div>
      </aside> -->

      <main class="flex-1 my-10 sm:my-0 p-2 bg-gray-50">
        <div class="mx-auto">
          <slot />
        </div>
      </main>
    </div>

    <!-- Mobile bottom nav bar -->
    <div v-if="isMobile" class="fixed bottom-0 w-full bg-gray-50">
      <div class="flex justify-around">
        <button
          @click="goToPage('/')"
          class="p-3"
          :class="page.url === '/' ? 'text-indigo-600' : ''"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="size-8"
          >
            <path
              d="M11.47 3.841a.75.75 0 0 1 1.06 0l8.69 8.69a.75.75 0 1 0 1.06-1.061l-8.689-8.69a2.25 2.25 0 0 0-3.182 0l-8.69 8.69a.75.75 0 1 0 1.061 1.06l8.69-8.689Z"
            />
            <path
              d="m12 5.432 8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 0 1-.75-.75v-4.5a.75.75 0 0 0-.75-.75h-3a.75.75 0 0 0-.75.75V21a.75.75 0 0 1-.75.75H5.625a1.875 1.875 0 0 1-1.875-1.875v-6.198a2.29 2.29 0 0 0 .091-.086L12 5.432Z"
            />
          </svg>
        </button>

        <button
          @click="goToPage('/create-post')"
          class="p-3"
          :class="page.url === '/create-post' ? 'text-indigo-600' : ''"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="size-8"
          >
            <path
              fill-rule="evenodd"
              d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM12.75 9a.75.75 0 0 0-1.5 0v2.25H9a.75.75 0 0 0 0 1.5h2.25V15a.75.75 0 0 0 1.5 0v-2.25H15a.75.75 0 0 0 0-1.5h-2.25V9Z"
              clip-rule="evenodd"
            />
          </svg>
        </button>

        <button @click="" class="p-3">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="currentColor"
            class="size-8"
          >
            <path
              fill-rule="evenodd"
              d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
              clip-rule="evenodd"
            />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { router, usePage } from '@inertiajs/vue3'
import { ref, onMounted, onUnmounted, computed } from 'vue'
import axios from 'axios'

const userName = ref('')
const userId = ref(0)

const isLoggedIn = ref(false)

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

function goToPage(url) {
  // programmatically remove focus from the dropdown
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }

  router.get(url)
}

async function getUserName() {
  const res = await axios.get('/api/get-username')

  if(!res.data) {
    isLoggedIn.value = false
    return
  }

  isLoggedIn.value = true

  const fullName = res.data.fullName
  const capUserName = fullName
    .split(' ')
    .map((name) => name.charAt(0).toUpperCase() + name.slice(1).toLowerCase())
    .join(' ')
  userName.value = capUserName

  // User Id
  userId.value = res.data.id
}
</script>

<style lang="scss" scoped></style>
