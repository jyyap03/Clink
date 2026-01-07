<template>
  <div class="max-w-full w-full py-4 sm:pr-8">
    <header class="flex items-center justify-between">
      <div class="mb-6">
        <h1 class="font-bold text-2xl text-slate-900 tracking-tight">Trending</h1>
        <p class="text-slate-500 text-sm font-normal mt-1">What the world is thinking about right now.</p>
      </div>
      </header>

    <div class="sm:mb-3">
      <div v-if="posts.length > 0" class="columns-1 md:columns-2 lg:columns-3 gap-2 space-y-2 sm:mb-10">
        <div
          v-for="post in posts"
          :key="post.id"
          class="break-inside-avoid relative group bg-white border border-slate-100 rounded-3xl p-6 shadow-xs hover:shadow-xl hover:shadow-blue-500/5 hover:border-blue-100 transition-all duration-300 cursor-pointer"
          @click="goChain(post)"
        >
          <div class="flex justify-between items-start mb-5">
            <div class="flex items-center gap-3">
              <div class="h-9 w-9 rounded-full flex items-center justify-center text-white text-sm font-black shadow-md"
              :class="postColors[post.userId % postColors.length]">
                <span class="drop-shadow-sm">{{ post.username?.charAt(0).toUpperCase() }}</span>
              </div>
              <div class="flex flex-col">
                <span class="text-sm font-bold text-slate-900 leading-none mb-1">
                  {{ post.username }}
                </span>
                <span class="text-[10px] tracking-widest text-slate-400">
                  {{ postedPeriod(post.createdAt) }}
                </span>
              </div>
            </div>

            <div class="dropdown dropdown-end" @click.stop>
              <button tabindex="0" class="p-2 text-slate-300 hover:text-slate-600 rounded-full hover:bg-slate-50 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-5">
                  <path fill-rule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" clip-rule="evenodd" />
                </svg>
              </button>
              <ul tabindex="-1" class="dropdown-content menu bg-white rounded-2xl z-20 w-44 p-2 shadow-2xl border border-slate-50">
                <li v-if="post.userId === props.userId" @click.stop="openEditModal(post.id, post.title, post.description)">
                  <a class="text-slate-600 font-bold text-xs py-3">Edit Post</a>
                </li>
                <li v-if="post.userId === props.userId" @click.stop="deletePost(post)">
                  <a class="text-red-500 font-bold text-xs py-3">Delete</a>
                </li>
                <li><a class="text-slate-600 font-bold text-xs py-3">Report</a></li>
              </ul>
            </div>
          </div>

          <div class="space-y-3">
            <h3 class="font-semibold text-xl text-slate-900 leading-tight line-clamp-2">
              <!-- <span class="text-blue-500 italic">What if</span>  -->
              {{ post.title }}
            </h3>

            <p class="text-black text-sm leading-relaxed text-justify line-clamp-4">
              {{ post.description }}
            </p>
          </div>

          <div class="mt-8 pt-4 border-t border-slate-50 flex items-center justify-between">
            <div class="flex items-center gap-4">
              <button 
                @click.stop="resonate(post.id)"
                class="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all group/btn"
                :class="resonates[post.id] ? 'bg-red-50 text-red-500' : 'text-slate-400 hover:bg-slate-50 hover:text-slate-600'"
              >
                <svg xmlns="http://www.w3.org/2000/svg" :fill="resonates[post.id] ? 'currentColor' : 'none'" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4 transition-transform group-active/btn:scale-90">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
                <span class="text-xs font-medium">{{ post.resonateCount }}</span>
              </button>

              <!-- <div class="flex items-center gap-1.5 text-slate-400 px-3 py-1.5">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-4">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244" />
                </svg>
                <span class="text-xs font-black">{{ getBranchLength(post) }}</span>
              </div> -->
            </div>

            <span class="text-[10px] font-bold text-blue-600 group-hover:translate-x-1 transition-transform">
              Explore →
            </span>
          </div>
        </div>
      </div>

      <div v-else class="flex flex-col items-center justify-center py-20 bg-white rounded-3xl border border-slate-100">
        <div class="h-16 w-16 bg-slate-50 rounded-full flex items-center justify-center mb-4">
           <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-8 text-slate-300">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 7.5h1.5m-1.5 3h1.5m-7.5 3h7.5m-7.5 3h7.5m3-9h3.375c.621 0 1.125.504 1.125 1.125V18a2.25 2.25 0 0 1-2.25 2.25M16.5 7.5V18a2.25 2.25 0 0 0 2.25 2.25M16.5 7.5V4.875c0-.621-.504-1.125-1.125-1.125H4.125C3.504 3.75 3 4.254 3 4.875V18a2.25 2.25 0 0 0 2.25 2.25h13.5M6 7.5h3v3H6v-3Z" />
          </svg>
        </div>
        <p class="text-slate-400 font-bold">Start sharing ideas today!</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref, computed } from 'vue'
import app_layout from '~/layout/app_layout.vue'
import axios from 'axios'
import { router } from '@inertiajs/vue3'
import swal from 'sweetalert2'

defineOptions({
  layout: app_layout,
})

const props = defineProps({
  userId: Number,
})

const posts = ref([])
const branch = ref([])
const resonates = ref({})

const editModal = ref(null)
const editPostId = ref(0)
const editPostTitle = ref('')
const editPostDescription = ref('')

const postColors = [
  'bg-linear-to-br from-blue-400 to-indigo-400 shadow-blue-100',
  'bg-linear-to-br from-rose-300 to-red-400 shadow-rose-100',
  'bg-linear-to-br from-amber-300 to-orange-400 shadow-amber-100',
  'bg-linear-to-br from-teal-300 to-emerald-400 shadow-teal-100',
  'bg-linear-to-br from-violet-300 to-purple-400 shadow-violet-100',
]

// let interval

onMounted(() => {
  getPost()
  // interval = setInterval(getPost, 10000)
})

onUnmounted(() => {
  // clearInterval(interval)
})

async function getPost() {
  const res = await axios.get('/api/get-all-post')
  posts.value = res.data.filter((post) => post.type === 'root')
  branch.value = res.data.filter((post) => post.type === 'branch')

  resonates.value = {}
  res.data.forEach((post) => {
    resonates.value[post.id] = post.isResonated
  })
}

async function deletePost(post) {
  await axios.post('/api/delete-post', {
    postId: post.id,
  })

  await getPost()
}

function goCreateChain(post) {
  router.get('/create-chain', {
    postId: post.id,
    postTitle: post.title,
  })
}

function goChain(post) {
  router.get('/chain', {
    postId: post.id,
  })
}

const formatDate = (date) =>
  new Date(date).toLocaleString('en-US', {
    timeZone: 'Asia/Kuala_Lumpur',
    dateStyle: 'medium',
    timeStyle: 'short',
  })

const postedPeriod = (date) => {
  const now = new Date()
  const diff = now - new Date(date)

  const seconds = Math.floor(diff / 1000)
  const minutes = Math.floor(seconds / 60)
  const hours = Math.floor(minutes / 60)
  const days = Math.floor(hours / 24)
  const months = Math.floor(days / 30)
  const years = Math.floor(days / 365)

  if (seconds < 60) return 'Just now'
  if (minutes < 60) return `${minutes} min ago`
  if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`
  if (days < 30) return `${days} day${days > 1 ? 's' : ''} ago`
  if (months < 12) return `${months} month${months > 1 ? 's' : ''} ago`

  return `${years} year${years > 1 ? 's' : ''} ago`
}

const resonate = async (postId) => {
  if(!props.userId){
    router.visit('/login')
    return
  }

  const res = await axios.post('/api/resonate', { postId })
  resonates.value[postId] = res.data.isResonated
  getPost()
}

const getBranchLength = (post) => {
  return branch.value.filter((p) => p.parentId === post.id).length
}

async function editPost() {
  try {
    await axios.post('/api/edit-post', {
      id: editPostId.value,
      title: editPostTitle.value,
      description: editPostDescription.value,
    })

    swal.fire({
      title: 'Updated Successfully',
      icon: 'success',
    })
  } catch (error) {
    console.log(error)
    swal.fire({
      title: 'Error',
      text: error.response.data.message,
      icon: 'error',
    })
  } finally {
    closeEditModal()
    getPost()
  }
}

function openEditModal(id, title, description) {
  editPostId.value = id
  editPostTitle.value = title
  editPostDescription.value = description

  editModal.value?.showModal()
}

function closeEditModal() {
  editModal.value?.close()
}
</script>

<style lang="scss" scoped></style>
