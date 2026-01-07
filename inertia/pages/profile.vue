<template>
  <div class="max-w-5xl mx-auto w-full pt-4 pb-8 sm:pr-8">
    <div class="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
      <div
        class="h-32 bg-linear-to-r from-blue-500 via-indigo-500 to-violet-500 flex items-end pb-4"
      >
        <div class="px-8 w-full">
          <div class="relative flex flex-col sm:flex-row items-end w-full justify-between">
            <div class="flex items-center gap-4">
              <div class="h-16 w-16 rounded-2xl bg-white/40 p-1 shadow-xl shrink-0">
                <div
                  class="h-full w-full flex items-center justify-center text-3xl font-black text-black"
                >
                  {{ user.fullName?.charAt(0).toUpperCase() }}
                </div>
              </div>

              <div class="flex-1 text-center sm:text-left">
                <h1 class="text-2xl font-bold text-white tracking-tight">
                  {{ user.fullName }}
                </h1>
                <p class="text-white/80 text-sm font-medium">Member #{{ user.id }}</p>
              </div>
            </div>

            <div class="flex gap-2">
              <button
                v-if="user.id !== loggedInUser && isLoggedIn"
                @click="connectWithUser"
                class="flex items-center gap-2 px-3 py-2 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full text-sm font-bold transition-all border border-white/20"
              >
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-4">
                  <path d="M5.25 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM2.25 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM18.75 7.5a.75.75 0 0 0-1.5 0v2.25H15a.75.75 0 0 0 0 1.5h2.25v2.25a.75.75 0 0 0 1.5 0v-2.25H21a.75.75 0 0 0 0-1.5h-2.25V7.5Z" />
                </svg>

                <span>{{ connectionStatusLabel[currentStatus] }}</span>
              </button>
              
              <button
                v-if="user.id === loggedInUser"
                class="flex items-center gap-2 p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full text-sm font-bold transition-all border border-white/20"
              >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-4">
                <path d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z" />
                <path d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z" />
              </svg>
                <!-- <span>Edit Profile</span> -->
              </button>

              <button
                v-if="user.id === loggedInUser"
                class="flex items-center gap-2 p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md text-white rounded-full text-sm font-bold transition-all border border-white/20"
              >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-4">
                <path fill-rule="evenodd" d="M15.75 4.5a3 3 0 1 1 .825 2.066l-8.421 4.679a3.002 3.002 0 0 1 0 1.51l8.421 4.679a3 3 0 1 1-.729 1.31l-8.421-4.678a3 3 0 1 1 0-4.132l8.421-4.679a3 3 0 0 1-.096-.755Z" clip-rule="evenodd" />
              </svg>
                <!-- <span>Share Profile</span> -->
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="px-8">
        <div class="grid grid-cols-3 gap-4 py-5">
          <div class="text-center">
            <div class="text-xl font-bold text-slate-900">{{ posts.length }}</div>
            <div class="text-[10px] uppercase tracking-widest font-bold text-slate-400">
              Ideas
            </div>
          </div>
          <div class="text-center border-x border-slate-100">
            <div class="text-xl font-bold text-slate-900">N/A</div>
            <div class="text-[10px] uppercase tracking-widest font-bold text-slate-400">Chains</div>
          </div>
          <div class="text-center">
            <div class="text-xl font-bold text-slate-900">{{ totalResonance }}</div>
            <div class="text-[10px] uppercase tracking-widest font-bold text-slate-400">
              Resonance
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="space-y-6">
      <div class="flex items-center justify-between px-2">
        <h2 class="text-sm font-black uppercase tracking-wider text-slate-400">
          Recent Thinking
        </h2>
        <div class="h-px flex-1 mx-4 bg-slate-100"></div>
      </div>

      <div v-if="posts.length > 0" class="columns-2 md:columns-3 gap-2">
        <div
          v-for="post in posts"
          :key="post.id"
          class="break-inside-avoid mb-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-xs hover:shadow-md hover:border-blue-100 transition-all cursor-pointer group"
          @click="goChain(post)"
        >
          <div class="flex items-start justify-between mb-4">
            <span
              class="px-2.5 py-1 rounded-md bg-blue-50 text-blue-600 text-[10px] font-black tracking-tighter"
            >
              {{ user.fullName }}
            </span>
            <!-- <span class="text-[10px] font-mono text-slate-300">#{{ post.id }}</span> -->
          </div>

          <h3 class="text-lg font-bold text-slate-900 mb-2 leading-snug">
            <span class="text-slate-400 font-medium"></span> {{ post.title }}
          </h3>

          <p class="text-slate-600 text-sm leading-relaxed line-clamp-3">
            {{ post.description }}
          </p>

          <div class="mt-6 pt-4 border-t border-slate-50 flex items-center justify-between">
            <div class="flex gap-4">
              <div class="flex items-center gap-1 text-slate-400">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                  class="size-4"
                >
                  <path
                    d="m9.653 16.915-.005-.003-.019-.01a20.759 20.759 0 0 1-1.162-.682 22.045 22.045 0 0 1-2.582-1.9c-.405-.351-.851-.774-1.285-1.26a5.99 5.99 0 0 1-1.356-3.447 3.97 3.97 0 0 1 1.107-2.747 3.67 3.67 0 0 1 2.458-1.087 3.235 3.235 0 0 1 2.102.544 3.374 3.374 0 0 1 1.244 1.233 3.374 3.374 0 0 1 1.244-1.233 3.235 3.235 0 0 1 2.102-.544 3.67 3.67 0 0 1 2.458 1.087 3.97 3.97 0 0 1 1.107 2.747 5.99 5.99 0 0 1-1.356 3.447c-.434.486-.88 1.04-1.285 1.26a22.047 22.047 0 0 1-2.582 1.9 20.749 20.749 0 0 1-1.162.682l-.019.01-.005.003h-.002a.75.75 0 0 1-.71 0l-.002-.001Z"
                  />
                </svg>
                <span class="text-xs font-bold">{{ post.resonateCount }}</span>
              </div>
            </div>
            <button class="text-[10px] font-bold text-blue-600 group-hover:underline">
              View Idea →
            </button>
          </div>
        </div>
      </div>

      <div
        v-else
        class="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200"
      >
        <p class="text-slate-400 font-medium">This mind is still warming up...</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, computed, ref } from 'vue'
import { usePage, router } from '@inertiajs/vue3'
import App_layout from '~/layout/app_layout.vue'
import axios from 'axios'

const isLoggedIn = ref(false)

const posts = ref([])

const currentStatus = ref('no_connection')
const connectionStatusLabel = {
  'pending': 'Pending request',
  'accepted': 'Connected',
  'no_connection': 'Connect',
}

const props = defineProps({
  user: Object,
  loggedInUser: Number,
})

defineOptions({
  layout: App_layout,
})

onMounted(async () => {
  await getUserPost()
  await getConnectionStatus()

  if(props.loggedInUser){
    isLoggedIn.value = true
  }
  else{
    isLoggedIn.value = false
  }
})

async function getUserPost() {
  const res = await axios.get('/api/get-user-post', {
    params: {
      userId: props.user.id,
    },
  })

  posts.value = res.data
}

const totalResonance = computed(() => {
  return posts.value.reduce((total, post) => total + post.resonateCount, 0)
})

async function connectWithUser() {
  try {
    await axios.post('/api/connect-user', {
    requesterId: props.loggedInUser,
    receivedId: props.user.id,
  })

  await getConnectionStatus()

  } catch (error) {
    console.log(error)
  }
}

async function getConnectionStatus() {
  const res = await axios.get('/api/get-connection-status', {
    params: {
      requesterId: props.loggedInUser,
      receivedId: props.user.id,
      currentStatus: currentStatus.value,
    },
  })

  currentStatus.value = res.data

  console.log(currentStatus.value)
}

function goChain(post) {
  router.get('/chain', {
    postId: post.id,
  })
}
</script>

<style lang="scss" scoped></style>
