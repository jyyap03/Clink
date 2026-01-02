<template>
  <div class="max-w-3xl mx-auto w-full px-4 py-6">
    <div class="relative">
      <div class="relative z-10 mb-8 group">
        <div
          class="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300 overflow-hidden"
        >
          <div
            class="bg-slate-50 border-b border-gray-100 px-5 py-3 flex justify-between items-center"
          >
            <div class="flex items-center gap-2">
              <span
                class="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-0.5 rounded-full uppercase tracking-wide"
              >
                username
              </span>
            </div>

            <div class="dropdown dropdown-end shrink-0" @click.stop>
              <button
                tabindex="0"
                class="p-1 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-all"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="size-5"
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
                class="dropdown-content menu bg-white rounded-box z-1 w-40 p-2 shadow-lg border border-gray-100"
              >
                <li @click.stop="openEditModal"><a>Edit</a></li>
                <li @click.stop="deletePost()"><a>Delete</a></li>
              </ul>
            </div>
          </div>

          <div class="p-5">
            <h3 class="font-bold text-xl text-gray-900 leading-snug mb-2">
              <span class="text-gray-400 font-normal">What if </span>
              <span class="text-blue-600">{{ props.rootPost.title }}</span
              >?
            </h3>
            <p class="text-gray-700 leading-relaxed text-justify">
              {{ props.rootPost.description }}
            </p>
          </div>

          <div class="px-5 py-3 border-t border-gray-50 flex items-center gap-6">
            <button
              @click="resonate(props.rootPost.id)"
              class="flex items-center gap-1.5 text-gray-500 hover:text-red-500 transition-colors group/heart"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke-width="1.5"
                stroke="currentColor"
                class="size-5 group-hover/heart:fill-red-500 group-hover/heart:stroke-red-500"
                :class="isResonated ? 'fill-red-500 stroke-red-500' : ''"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                />
              </svg>
              <span class="text-sm font-medium">{{ resonateCount }}</span>
            </button>
            <div class="text-xs text-gray-700">
              Posted in {{ formatDate(props.rootPost.createdAt) }}
            </div>
          </div>
        </div>
      </div>

      <div
        v-for="(post, index) in props.branchPost"
        :key="post.id"
        class="relative z-10 mb-6 group"
      >
        <div
          class="absolute left-8 top-8 w-8 h-8 border-b-2 border-l-2 border-gray-300 rounded-bl-xl -z-10"
        ></div>

        <div class="absolute left-8 -translate-x-1/2 top-10 bg-white z-20">
          <div
            v-if="index % 3 === 0"
            class="bg-emerald-100 text-emerald-600 p-1.5 rounded-md border border-emerald-200 shadow-sm"
            title="Extension"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="size-4"
            >
              <path
                fill-rule="evenodd"
                d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm.75-11.25a.75.75 0 0 0-1.5 0v2.5h-2.5a.75.75 0 0 0 0 1.5h2.5v2.5a.75.75 0 0 0 1.5 0v-2.5h2.5a.75.75 0 0 0 0-1.5h-2.5v-2.5Z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <div
            v-else-if="index % 3 === 1"
            class="bg-amber-100 text-amber-600 p-1.5 rounded-md border border-amber-200 shadow-sm"
            title="Twist"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="size-4"
            >
              <path
                d="M15.98 1.804a1 1 0 0 0-1.96 0l-.24 1.192a1 1 0 0 1-.784.785l-1.192.238a1 1 0 0 0 0 1.962l1.192.238a1 1 0 0 1 .785.785l.238 1.192a1 1 0 0 0 1.962 0l.238-1.192a1 1 0 0 1 .785-.785l1.192-.238a1 1 0 0 0 0-1.962l-1.192-.238a1 1 0 0 1-.785-.785l-.238-1.192ZM6.949 5.684a1 1 0 0 0-1.898 0l-.683 2.051a1 1 0 0 1-.95.69h-2.16a1 1 0 0 0 0 2h2.16a1 1 0 0 1 .95.69l.683 2.051a1 1 0 0 0 1.898 0l.683-2.051a1 1 0 0 1 .95-.69h2.16a1 1 0 0 0 0-2h-2.16a1 1 0 0 1-.95-.69l-.683-2.051Z"
              />
            </svg>
          </div>
          <div
            v-else
            class="bg-rose-100 text-rose-600 p-1.5 rounded-md border border-rose-200 shadow-sm"
            title="Counter"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              class="size-4"
            >
              <path
                d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z"
              />
            </svg>
          </div>
        </div>

        <div
          class="ml-16 mr-0 bg-white border border-gray-200 rounded-lg hover:border-gray-300 transition-all p-4 relative"
        >
          <div class="flex items-center gap-2 mb-2">
            <span
              v-if="index % 3 === 0"
              class="text-[11px] font-bold tracking-wider uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded"
              >Extend</span
            >
            <span
              v-else-if="index % 3 === 1"
              class="text-[11px] font-bold tracking-wider uppercase text-amber-600 bg-amber-50 px-2 py-0.5 rounded"
              >Twist</span
            >
            <span
              v-else
              class="text-[11px] font-bold tracking-wider uppercase text-rose-600 bg-rose-50 px-2 py-0.5 rounded"
              >Counter</span
            >

            <span class="text-[11px] text-gray-400 font-mono">v1.{{ index + 1 }}</span>
          </div>

          <div class="text-gray-800 text-sm leading-relaxed mb-3">
            {{ post.description }}
          </div>

          <div class="flex items-center justify-between pt-2 border-t border-gray-50">
            <div class="flex gap-4">
              <button
                class="flex items-center gap-1 text-gray-400 hover:text-red-500 text-xs font-medium transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  class="size-3.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                  />
                </svg>
                {{ resonateCount }}
              </button>
              <button
                class="flex items-center gap-1 text-gray-400 hover:text-blue-600 text-xs font-medium transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="currentColor"
                  class="size-3.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5"
                  />
                </svg>
                Compare
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="flex flex-col justify-center items-center gap-2">
        <div class="relative w-full">
                <textarea
        v-model="commentText"
        placeholder="Comment anything..."
        rows="1"
        type="text"
        class="w-full p-3 rounded-3xl border border-gray-400 bg-white shadow-lg backdrop-blur-lg focus:outline-none resize-none"
        style="field-sizing: content;"
      ></textarea>

        <div class="absolute top-1/2 -translate-y-1/2 right-2"
        >
          <button @click="commentPost" class="rounded-full py-2 px-8 text-sm font-semibold"
          :class="!commentText ? 'bg-red-200' : 'bg-red-400'"
          >Send</button>
        </div>
        </div>


      <div class="w-full flex justify-between items-center">
        <div class="flex gap-1 bg-gray-300 rounded-full px-2 py-1.5 text-xs">
          <button
            @click="commentType = 'Agree'"
            class="px-2 py-1 rounded-full"
            :class="commentType === 'Agree' ? 'bg-indigo-300' : 'hover:bg-gray-400/30'"
          >
            Agree
          </button>

          <button
            @click="commentType = 'Comment'"
            class="px-2 py-1 rounded-full"
            :class="commentType === 'Comment' ? 'bg-indigo-300' : 'hover:bg-gray-400/30'"
          >
            Comment
          </button>

          <button
            @click="commentType = 'Challenge'"
            class="px-2 py-1 rounded-full"
            :class="commentType === 'Challenge' ? 'bg-indigo-300' : 'hover:bg-gray-400/30'"
          >
            Challenge
          </button>
        </div>
      </div>


    </div>
    </div>

    

    <!-- Edit Modal -->
    <dialog
      ref="editModal"
      class="modal backdrop:bg-gray-900/40 backdrop:backdrop-blur-sm transition-all"
    >
      <div
        class="modal-box bg-white rounded-2xl shadow-2xl p-0 w-full max-w-md overflow-hidden transform transition-all"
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
              <span class="text-2xl font-bold text-gray-300 select-none tracking-tight"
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
              class="w-full h-32 bg-gray-50 focus:bg-white border border-gray-200 focus:border-blue-400 rounded-lg p-3 text-sm text-gray-700 leading-relaxed outline-none resize-none transition-all placeholder-gray-400"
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
</template>

<script setup>
import App_layout from '~/layout/app_layout.vue'
import { ref, onMounted, onUnmounted, computed } from 'vue'
import axios from 'axios'
import { router } from '@inertiajs/vue3'

const isResonated = ref(false)
const resonates = ref({})
const resonateCount = ref(0)

const editModal = ref(null)
const editPostId = ref(0)
const editPostTitle = ref('')
const editPostDescription = ref('')

const commentText = ref('')
const commentType = ref('Comment')

defineOptions({
  layout: App_layout,
})

const props = defineProps({
  rootPost: Object,
  branchPost: Object,
  resonate: Boolean,
})

const windowWidth = ref(window.innerWidth)

const isMobile = computed(() => {
  return windowWidth.value <= 768
})

function handleResize() {
  windowWidth.value = window.innerWidth
}

onMounted(() => {
  window.addEventListener('resize', handleResize)
  isResonated.value = props.resonate
  resonateCount.value = props.rootPost.resonateCount
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
})

const formatDate = (date) =>
  new Date(date).toLocaleString('en-US', {
    timeZone: 'Asia/Kuala_Lumpur',
    dateStyle: 'medium',
    timeStyle: 'short',
  })

const resonate = async (postId) => {
  const res = await axios.post('/api/resonate', { postId })
  resonates.value[postId] = res.data.isResonated
  isResonated.value = res.data.isResonated
  resonateCount.value = res.data.resonateCount
}

async function deletePost() {
  console.log(props.rootPost.id)
  await axios.post('/api/delete-post', {
    postId: props.rootPost.id,
  })
  router.visit('/')
}

async function editPost() {
  await axios.post('/api/edit-post', {
    id: editPostId.value,
    title: editPostTitle.value,
    description: editPostDescription.value,
  })
  closeEditModal()
  router.visit(`/chain?postId=${props.rootPost.id}`)
}

async function commentPost() {
  await axios.post('/api/comment-post', {
    post_id: props.rootPost.id,
    comment_text: commentText.value,
    comment_type: commentType.value,
  })
  commentText.value = ''
}

function openEditModal(id, title, description) {
  editPostId.value = props.rootPost.id
  editPostTitle.value = props.rootPost.title
  editPostDescription.value = props.rootPost.description

  editModal.value?.showModal()
}

function closeEditModal() {
  editModal.value?.close()
}
</script>

<style lang="scss" scoped></style>
