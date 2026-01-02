<template>
  <div class="sm:h-screen sm:flex sm:flex-col sm:overflow-hidden">
  <header class="font-bold text-xl px-2 py-3 tracking-wide">Trending</header>

  <div class="sm:flex-1 sm:overflow-y-scroll sm:mb-3">
    <div v-if="posts.length > 0" class="columns-1 sm:columns-2 gap-3 py-3 px-2 sm:mb-10">
      <div
        v-for="post in posts"
        :key="post.id"
        class="break-inside-avoid rounded-xl shadow-sm mx-auto w-full flex flex-col gap-3 mb-3 hover:scale-101 hover:shadow-indigo-200 hover:shadow-lg hover:cursor-pointer transition-all"
        :class="postColors[post.id % postColors.length]"
        @click="goChain(post)"
      >
        <div class="flex justify-between items-center px-4 pt-4">
          <div class="flex gap-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="size-10"
            >
              <path
                fill-rule="evenodd"
                d="M18.685 19.097A9.723 9.723 0 0 0 21.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 0 0 3.065 7.097A9.716 9.716 0 0 0 12 21.75a9.716 9.716 0 0 0 6.685-2.653Zm-12.54-1.285A7.486 7.486 0 0 1 12 15a7.486 7.486 0 0 1 5.855 2.812A8.224 8.224 0 0 1 12 20.25a8.224 8.224 0 0 1-5.855-2.438ZM15.75 9a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0Z"
                clip-rule="evenodd"
              />
            </svg>
            <div class="flex flex-col">
              <div class="text-black font-semibold">
                {{ post.username }}
              </div>

              <div class="text-gray-400 text-[11px]">
                {{ postedPeriod(post.createdAt) }}
              </div>
            </div>
          </div>

          <!-- More action icon -->
          <div class="dropdown dropdown-end shrink-0" @click.stop>
            <button
              tabindex="0"
              class="p-1 rounded-full hover:bg-gray-200 hover:cursor-pointer transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="size-6"
              >
                <path
                  fill-rule="evenodd"
                  d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
            <ul
              tabindex="-1"
              class="dropdown-content menu bg-slate-200 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li
                v-if="post.userId === props.userId"
                @click.stop="openEditModal(post.id, post.title, post.description)"
                class="group"
              >
                <a
                  ><svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-4 group-hover:text-blue-600/80"
                  >
                    <path
                      d="M21.731 2.269a2.625 2.625 0 0 0-3.712 0l-1.157 1.157 3.712 3.712 1.157-1.157a2.625 2.625 0 0 0 0-3.712ZM19.513 8.199l-3.712-3.712-8.4 8.4a5.25 5.25 0 0 0-1.32 2.214l-.8 2.685a.75.75 0 0 0 .933.933l2.685-.8a5.25 5.25 0 0 0 2.214-1.32l8.4-8.4Z"
                    />
                    <path
                      d="M5.25 5.25a3 3 0 0 0-3 3v10.5a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3V13.5a.75.75 0 0 0-1.5 0v5.25a1.5 1.5 0 0 1-1.5 1.5H5.25a1.5 1.5 0 0 1-1.5-1.5V8.25a1.5 1.5 0 0 1 1.5-1.5h5.25a.75.75 0 0 0 0-1.5H5.25Z"
                    />
                  </svg>
                  <span class="font-semibold group-hover:text-blue-600">Edit</span></a
                >
              </li>
              <li v-if="post.userId === props.userId" @click.stop="deletePost(post)" class="group">
                <a
                  ><svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-4 group-hover:text-red-500/80"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M16.5 4.478v.227a48.816 48.816 0 0 1 3.878.512.75.75 0 1 1-.256 1.478l-.209-.035-1.005 13.07a3 3 0 0 1-2.991 2.77H8.084a3 3 0 0 1-2.991-2.77L4.087 6.66l-.209.035a.75.75 0 0 1-.256-1.478A48.567 48.567 0 0 1 7.5 4.705v-.227c0-1.564 1.213-2.9 2.816-2.951a52.662 52.662 0 0 1 3.369 0c1.603.051 2.815 1.387 2.815 2.951Zm-6.136-1.452a51.196 51.196 0 0 1 3.273 0C14.39 3.05 15 3.684 15 4.478v.113a49.488 49.488 0 0 0-6 0v-.113c0-.794.609-1.428 1.364-1.452Zm-.355 5.945a.75.75 0 1 0-1.5.058l.347 9a.75.75 0 1 0 1.499-.058l-.346-9Zm5.48.058a.75.75 0 1 0-1.498-.058l-.347 9a.75.75 0 0 0 1.5.058l.345-9Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                  <span class="font-semibold group-hover:text-red-500">Delete</span></a
                >
              </li>
              <li @click.stop="" class="group">
                <a
                  ><svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-4 group-hover:text-slate-700/80"
                  >
                    <path
                      fill-rule="evenodd"
                      d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 0 1 .67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 1 1-.671-1.34l.041-.022ZM12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
                      clip-rule="evenodd"
                    />
                  </svg>

                  <span class="font-semibold group-hover:text-slate-700">About</span></a
                >
              </li>
            </ul>
          </div>
        </div>

        <div class="flex justify-between px-5">
          <h3 class="flex-1 font-bold text-lg text-slate-700 wrap-anywhere leading-relaxed">
            <span class="">What if</span>
            <span class=" ml-1">{{ post.title }}</span
            >?
          </h3>
        </div>

        <p class="text-gray-700 px-5 leading-relaxed text-justify wrap-anywhere">
          {{ post.description }}
        </p>

        <div class="flex gap-4 px-4 pt-1 pb-4">
          <div class="flex items-center gap-0.5">
            <button
              @click.stop="resonate(post.id)"
              class="hover:bg-gray-200 md:tooltip md:tooltip-bottom w-auto p-1 rounded-full hover:cursor-pointer transition-all"
              data-tip="Resonate"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="size-5"
                :class="resonates[post.id] ? 'text-red-500' : 'text-black'"
              >
                <path
                  d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z"
                />
              </svg>
            </button>
            {{ post.resonateCount }}
          </div>

          <div class="flex items-center gap-0.5">
            <button
              @click.stop="goCreateChain(post)"
              class="hover:bg-gray-200 md:tooltip md:tooltip-bottom w-auto p-1 rounded-full hover:cursor-pointer transition-all"
              data-tip="Chain"
              title="chain"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                class="size-4.5"
              >
                <path
                  fill-rule="evenodd"
                  d="M19.902 4.098a3.75 3.75 0 0 0-5.304 0l-4.5 4.5a3.75 3.75 0 0 0 1.035 6.037.75.75 0 0 1-.646 1.353 5.25 5.25 0 0 1-1.449-8.45l4.5-4.5a5.25 5.25 0 1 1 7.424 7.424l-1.757 1.757a.75.75 0 1 1-1.06-1.06l1.757-1.757a3.75 3.75 0 0 0 0-5.304Zm-7.389 4.267a.75.75 0 0 1 1-.353 5.25 5.25 0 0 1 1.449 8.45l-4.5 4.5a5.25 5.25 0 1 1-7.424-7.424l1.757-1.757a.75.75 0 1 1 1.06 1.06l-1.757 1.757a3.75 3.75 0 1 0 5.304 5.304l4.5-4.5a3.75 3.75 0 0 0-1.035-6.037.75.75 0 0 1-.354-1Z"
                  clip-rule="evenodd"
                />
              </svg>
            </button>
            {{ getBranchLength(post) }}
          </div>
        </div>
      </div>
    </div>

    <div v-else class="text-center">
      <p class="text-md text-gray-500">Start sharing ideas today!</p>
    </div>

    <!-- Edit Modal -->
    <dialog
      ref="editModal"
      class="modal backdrop:bg-gray-900/40 backdrop:backdrop-blur-sm transition-all"
    >
      <div
        class="modal-box bg-white rounded-2xl shadow-2xl p-0 w-full max-w-2xl overflow-hidden transform transition-all"
      >
        <div
          class="bg-gray-50 px-6 py-4 border-b border-gray-100 flex justify-between items-center"
        >
          <h3 class="font-bold text-gray-800 text-sm uppercase tracking-wide">Refine Concept</h3>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            class="size-4 text-gray-400"
          >
            <path
              d="M5.433 13.917l1.262-3.155A4 4 0 0 1 7.58 9.42l6.92-6.918a2.121 2.121 0 0 1 3 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 0 1-.65-.65Z"
            />
            <path
              d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0 0 10 3H4.75A2.75 2.75 0 0 0 2 5.75v9.5A2.75 2.75 0 0 0 4.75 18h9.5A2.75 2.75 0 0 0 17 15.25V10a.75.75 0 0 0-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5Z"
            />
          </svg>
        </div>

        <div class="p-10 flex flex-col items-center justify-center gap-5">
          <div class="w-full relative group">
            <div class="flex items-baseline justify-center gap-1">
              <span class="text-2xl font-bold text-gray-500 select-none tracking-tight"
                >What if</span
              >

              <input
                type="text"
                v-model="editPostTitle"
                class="flex-1 min-w-[50px] bg-transparent text-center text-2xl font-bold text-blue-600 border-b-2 border-gray-200 focus:border-blue-500 outline-none px-1 py-1 transition-all placeholder-blue-200/50"
                placeholder="idea..."
              />

              <span class="text-2xl font-bold text-gray-300 select-none">?</span>
            </div>
          </div>

          <div class="w-full border-t border-dashed border-gray-200"></div>

          <div class="w-full">
            <label class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2 block"
              >Context & Details</label
            >
            <textarea
              v-model="editPostDescription"
              class="w-full h-32 sm:h-50 bg-gray-50 focus:bg-white border border-gray-200 focus:border-blue-400 rounded-lg p-3 text-sm text-gray-700 leading-relaxed outline-none resize-none transition-all placeholder-gray-400"
              placeholder="Elaborate on this idea..."
            ></textarea>
          </div>
        </div>

        <div class="bg-gray-50 px-6 py-4 border-t border-gray-100 flex gap-3">
          <button
            @click="closeEditModal"
            class="flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold text-gray-500 hover:bg-white hover:text-gray-700 hover:shadow-sm border border-transparent hover:border-gray-200 transition-all"
          >
            Cancel
          </button>

          <button
            @click="editPost()"
            class="flex-1 px-4 py-2.5 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-700 shadow-md shadow-blue-500/20 active:scale-95 transition-all flex justify-center items-center gap-2"
          >
            Save Changes
          </button>
        </div>
      </div>

      <form method="dialog" class="modal-backdrop">
        <button>close</button>
      </form>
    </dialog>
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
  // 'bg-gray-900 border border-gray-700 !text-gray-100 shadow-lg shadow-gray-900/50',
  'bg-gray-100/80 shadow-lg shadow-slate-200/50',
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
  console.log(postId)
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
