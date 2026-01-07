<template>
  <div class="max-w-full w-full py-8 sm:pr-8">
    <div class="relative">
      <div class="relative z-10 mb-5 group">
        <div
          class="transition-all duration-300 overflow-hidden"
        >
          <div
            class="py-2 flex justify-between items-center"
          >
            <div @click="goToPage(`/profile/${props.rootPost.userId}`)" class="flex items-center gap-3 hover:cursor-pointer">
              <div
                class="h-7 w-7 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold"
              >
                {{ props.rootPost.username?.charAt(0).toUpperCase() }}
              </div>
              <span class="text-sm font-semibold text-gray-700 tracking-tight">
                {{ props.rootPost.username }}
              </span>
            </div>

            <div class="dropdown dropdown-end shrink-0" @click.stop>
              <button
                tabindex="0"
                class="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-all"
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
                class="dropdown-content menu bg-white rounded-xl z-100 w-44 p-2 shadow-xl border border-gray-100"
              >
                <li v-if="props.rootPost.userId === props.userId" @click.stop="openEditModal">
                  <a class="flex items-center gap-2 py-2.5">Edit Post</a>
                </li>
                <li v-if="props.rootPost.userId === props.userId" @click.stop="deletePost()">
                  <a class="flex items-center gap-2 py-2.5 text-red-600">Delete</a>
                </li>
                <li>
                  <a class="flex items-center gap-2 py-2.5">Report</a>
                </li>
              </ul>
            </div>
          </div>

          <div class="py-4">
            <h3 class="font-bold text-lg sm:text-xl text-gray-900 leading-tight text-justify mb-2">
              <!-- <span class="text-gray-400 font-medium">What if</span> -->
              <span class="">{{ props.rootPost.title }}</span
              >
            </h3>
            <p class="text-gray-600 leading-relaxed text-justify text-sm sm:text-base">
              {{ props.rootPost.description }}
            </p>
          </div>

          <div
            class="py-3 bg-gray-50/30 border-t border-gray-100 flex items-center justify-between"
          >
            <div class="flex items-center gap-6">
              <button
                @click="resonate(props.rootPost.id)"
                class="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-all active:scale-90 group/heart"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  :class="isResonated ? 'fill-red-500 stroke-red-500' : 'fill-none'"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-5 transition-colors group-hover/heart:stroke-red-500"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                  />
                </svg>
                <span class="font-semibold">{{ resonateCount }}</span>
              </button>
            </div>
            <div class="text-[11px] font-semibold uppercase tracking-widest text-gray-400">
              {{ formatDate(props.rootPost.createdAt) }}
            </div>
          </div>
        </div>
      </div>

      <!-- Branch post -->
      <!-- <div v-for="(post, index) in props.branchPost" :key="post.id" class="relative z-10 mb-8 group ml-8">
        <div class="absolute -left-8 top-10 w-8 h-px bg-gray-200"></div>

        <div class="absolute -left-11 top-7 bg-white p-1 rounded-full border border-gray-100 shadow-sm z-20">
          <div v-if="index % 3 === 0" class="bg-emerald-100 text-emerald-600 p-1.5 rounded-full" title="Extension">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4"><path d="M10.75 4.75a.75.75 0 0 0-1.5 0v4.5h-4.5a.75.75 0 0 0 0 1.5h4.5v4.5a.75.75 0 0 0 1.5 0v-4.5h4.5a.75.75 0 0 0 0-1.5h-4.5v-4.5Z" /></svg>
          </div>
          <div v-else-if="index % 3 === 1" class="bg-amber-100 text-amber-600 p-1.5 rounded-full" title="Twist">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4"><path d="M15.98 1.804a1 1 0 0 0-1.96 0l-.24 1.192a1 1 0 0 1-.784.785l-1.192.238a1 1 0 0 0 0 1.962l1.192.238a1 1 0 0 1 .785.785l.238 1.192a1 1 0 0 0 1.962 0l.238-1.192a1 1 0 0 1 .785-.785l1.192-.238a1 1 0 0 0 0-1.962l-1.192-.238a1 1 0 0 1-.785-.785l-.238-1.192ZM6.949 5.684a1 1 0 0 0-1.898 0l-.683 2.051a1 1 0 0 1-.95.69h-2.16a1 1 0 0 0 0 2h2.16a1 1 0 0 1 .95.69l.683 2.051a1 1 0 0 0 1.898 0l.683-2.051a1 1 0 0 1 .95-.69h2.16a1 1 0 0 0 0-2h-2.16a1 1 0 0 1-.95-.69l-.683-2.051Z" /></svg>
          </div>
          <div v-else class="bg-rose-100 text-rose-600 p-1.5 rounded-full" title="Counter">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" class="size-4"><path d="M6.28 5.22a.75.75 0 0 0-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 1 0 1.06 1.06L10 11.06l3.72 3.72a.75.75 0 1 0 1.06-1.06L11.06 10l3.72-3.72a.75.75 0 0 0-1.06-1.06L10 8.94 6.28 5.22Z" /></svg>
          </div>
        </div>

        <div class="bg-white border border-gray-200 rounded-xl hover:border-blue-200 transition-all p-5 shadow-sm">
          <div class="flex items-center gap-3 mb-3">
            <span v-if="index % 3 === 0" class="text-[10px] font-black tracking-widest uppercase text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">Extend</span>
            <span v-else-if="index % 3 === 1" class="text-[10px] font-black tracking-widest uppercase text-amber-600 bg-amber-50 px-2 py-0.5 rounded">Twist</span>
            <span v-else class="text-[10px] font-black tracking-widest uppercase text-rose-600 bg-rose-50 px-2 py-0.5 rounded">Counter</span>
            <span class="text-[10px] text-gray-400 font-mono">ID-{{ index + 1 }}0{{ post.id.toString().slice(-1) }}</span>
          </div>

          <div class="text-gray-700 text-md leading-relaxed mb-4">
            {{ post.description }}
          </div>

          <div class="flex items-center justify-between pt-3 border-t border-gray-50">
            <div class="flex gap-4">
              <button class="flex items-center gap-1.5 text-gray-400 hover:text-red-500 text-xs font-bold transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-3.5"><path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" /></svg>
                {{ resonateCount }}
              </button>
              <button class="flex items-center gap-1.5 text-gray-400 hover:text-blue-600 text-xs font-bold transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2.5" stroke="currentColor" class="size-3.5"><path stroke-linecap="round" stroke-linejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" /></svg>
                Compare
              </button>
            </div>
          </div>
        </div>
      </div> -->

      <div class="">
        <div class="relative z-20 bg-white p-2 border border-gray-200 rounded-3xl shadow-sm">
          <div class="flex flex-col gap-2">
            <textarea
              v-model="commentText"
              placeholder="Add to the story..."
              rows="1"
              class="w-full px-4 py-3 rounded-2xl bg-white outline-none transition-all resize-none text-gray-700"
              style="field-sizing: content"
            ></textarea>

            <div class="flex justify-between items-center px-2 py-1">
              <div
                class="flex gap-1 bg-gray-100 px-1 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-tight"
              >
                <button
                  @click="commentType = 'Agree'"
                  class="px-3 py-1.5 rounded-lg transition-all"
                  :class="
                    commentType === 'Agree'
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  "
                >
                  Agree
                </button>
                <button
                  @click="commentType = 'Comment'"
                  class="px-3 py-1.5 rounded-lg transition-all"
                  :class="
                    commentType === 'Comment'
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  "
                >
                  Comment
                </button>
                <button
                  @click="commentType = 'Challenge'"
                  class="px-3 py-1.5 rounded-lg transition-all"
                  :class="
                    commentType === 'Challenge'
                      ? 'bg-white text-indigo-600 shadow-sm'
                      : 'text-gray-500 hover:text-gray-700'
                  "
                >
                  Challenge
                </button>
              </div>
              <button
                :disabled="!commentText || !/\S/.test(commentText)"
                @click="commentPost"
                class="rounded-full p-1.5 text-sm font-bold shadow-md"
                :class="
                  !commentText || !/\S/.test(commentText)
                    ? 'bg-gray-100 text-gray-400'
                    : 'bg-blue-600 text-white shadow-blue-200 cursor-pointer hover:scale-110 transition-all active:scale-95'
                "
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="1.5"
                  stroke="currentColor"
                  class="size-6 rotate-270"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div class="mt-8 space-y-6">
        <div class="flex items-center justify-between mb-2">
          <h4 class="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Comment</h4>
          <span
            class="text-[10px] font-bold text-gray-300 bg-gray-50 px-2 py-0.5 rounded-full border border-gray-100"
          >
            {{ comments.length }} total
          </span>
        </div>

        <div
          class="flex gap-1 p-1 bg-gray-100/80 backdrop-blur-sm rounded-xl mb-8 border border-gray-200/50"
        >
          <button
            @click="currentCommentType = 'All'"
            class="flex-1 py-2 text-xs font-bold rounded-lg "
            :class="currentCommentType === 'All' ? 'bg-white shadow-sm text-gray-800' : 'hover:text-gray-800 text-gray-500 transition-all'"
          >
            All
          </button>
          <button
            @click="currentCommentType = 'Agree'"
            class="flex-1 py-2 text-xs font-bold rounded-lg"
            :class="currentCommentType === 'Agree' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-500 hover:text-emerald-600 transition-all'"
          >
            Agree
          </button>
          <button
            @click="currentCommentType = 'Normal'"
            class="flex-1 py-2 text-xs font-bold rounded-lg"
            :class="currentCommentType === 'Normal' ? 'bg-white shadow-sm text-blue-600' : 'text-gray-500 hover:text-blue-600 transition-all'"
          >
            Normal
          </button>
          <button
            @click="currentCommentType = 'Challenge'"
            class="flex-1 py-2 text-xs font-bold rounded-lg"
            :class="currentCommentType === 'Challenge' ? 'bg-white shadow-sm text-amber-600' : 'text-gray-500 hover:text-amber-600 transition-all'"
          >
            Challenge
          </button>
        </div>

        <div v-if="comments.length > 0" class="space-y-10">
          <div v-show="currentCommentType === 'All' || currentCommentType === 'Agree'">
            <div v-if="agreeComments.length > 0" class="space-y-4">
              <div class="flex items-center gap-2 opacity-60">
                <span class="h-px flex-1 bg-emerald-100"></span>
                <span class="text-[10px] font-bold text-emerald-600 uppercase tracking-widest"
                  >Agree</span
                >
                <span class="h-px flex-1 bg-emerald-100"></span>
              </div>
              <div
                v-for="comment in agreeComments"
                :key="comment.id"
                class="group bg-white border border-gray-100 p-4 rounded-2xl shadow-sm hover:border-emerald-200 transition-all duration-300"
              >
                <div class="flex items-center gap-2 mb-2">
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]"
                  ></div>
                  <span class="text-xs font-bold text-gray-500">{{ comment.username }}</span>
                </div>
                <div
                  class="text-gray-700 text-sm leading-relaxed wrap-anywhere pl-3.5 border-l border-emerald-50 ml-0.5"
                >
                  {{ comment.content }}
                </div>
              </div>
            </div>
          </div>

          <div v-show="currentCommentType === 'All' || currentCommentType === 'Normal'">
            <div v-if="normalComments.length > 0" class="space-y-4">
              <div class="flex items-center gap-2 opacity-60">
                <span class="h-px flex-1 bg-blue-100"></span>
                <span class="text-[10px] font-bold text-blue-600 uppercase tracking-widest"
                  >Normal</span
                >
                <span class="h-px flex-1 bg-blue-100"></span>
              </div>
              <div
                v-for="comment in normalComments"
                :key="comment.id"
                class="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm hover:border-blue-200 transition-all duration-300"
              >
                <div class="flex items-center gap-2 mb-2">
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.5)]"
                  ></div>
                  <span class="text-xs font-bold text-gray-500">{{ comment.username }}</span>
                </div>
                <div
                  class="text-gray-700 text-sm leading-relaxed wrap-anywhere pl-3.5 border-l border-blue-50 ml-0.5"
                >
                  {{ comment.content }}
                </div>
              </div>
            </div>
          </div>

          <div v-show="currentCommentType === 'All' || currentCommentType === 'Challenge'">
            <div v-if="challengeComments.length > 0" class="space-y-4">
              <div class="flex items-center gap-2 opacity-60">
                <span class="h-px flex-1 bg-amber-100"></span>
                <span class="text-[10px] font-bold text-amber-600 uppercase tracking-widest"
                  >Challenge</span
                >
                <span class="h-px flex-1 bg-amber-100"></span>
              </div>
              <div
                v-for="comment in challengeComments"
                :key="comment.id"
                class="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm hover:border-amber-200 transition-all duration-300"
              >
                <div class="flex items-center gap-2 mb-2">
                  <div
                    class="w-1.5 h-1.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.5)]"
                  ></div>
                  <span class="text-xs font-bold text-gray-500">{{ comment.username }}</span>
                </div>
                <div
                  class="text-gray-700 text-sm leading-relaxed wrap-anywhere pl-3.5 border-l border-amber-50 ml-0.5"
                >
                  {{ comment.content }}
                </div>
              </div>
            </div>
          </div>

          <div class="flex items-center gap-4 py-4">
            <div
              class="flex-1 h-px bg-linear-to-r from-transparent via-gray-200 to-transparent"
            ></div>
            <span class="text-[10px] font-black tracking-[0.3em] text-gray-300 uppercase"
              >End of conversation</span
            >
            <div
              class="flex-1 h-px bg-linear-to-r from-transparent via-gray-200 to-transparent"
            ></div>
          </div>
        </div>

        <div
          v-else
          class="text-center py-8 px-4"
        >
          <div class="inline-flex items-center justify-center">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="currentColor"
              class="size-7 text-gray-300"
            >
              <path
                fill-rule="evenodd"
                d="M4.804 21.644A6.707 6.707 0 0 0 6 21.75a6.721 6.721 0 0 0 3.583-1.029c.774.182 1.584.279 2.417.279 5.322 0 9.75-3.97 9.75-9 0-5.03-4.428-9-9.75-9s-9.75 3.97-9.75 9c0 2.409 1.025 4.587 2.674 6.192.232.226.277.428.254.543a3.73 3.73 0 0 1-.814 1.686.75.75 0 0 0 .44 1.223ZM8.25 10.875a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25ZM10.875 12a1.125 1.125 0 1 1 2.25 0 1.125 1.125 0 0 1-2.25 0Zm4.875-1.125a1.125 1.125 0 1 0 0 2.25 1.125 1.125 0 0 0 0-2.25Z"
                clip-rule="evenodd"
              />
            </svg>
          </div>
          <p class="text-gray-400 text-xs">Be the first to spark a conversation.</p>
        </div>
      </div>
    </div>

    <dialog
      ref="editModal"
      class="modal backdrop:bg-gray-900/60 backdrop:backdrop-blur-md transition-all"
    >
      <div
        class="modal-box bg-white rounded-3xl shadow-2xl p-0 w-full max-w-lg overflow-hidden border border-white/20"
      >
        <div
          class="bg-gray-50/80 px-8 py-5 border-b border-gray-100 flex justify-between items-center"
        >
          <h3 class="font-black text-gray-900 text-xs uppercase tracking-[0.15em]">
            Refine Concept
          </h3>
          <button
            @click="closeEditModal"
            class="p-1 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke-width="2"
              stroke="currentColor"
              class="size-5 text-gray-400"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div class="p-8 space-y-8">
          <div class="text-center">
            <div class="flex items-center justify-center gap-2 flex-wrap">
              <span class="text-3xl font-light text-gray-300">What if</span>
              <input
                type="text"
                v-model="editPostTitle"
                class="bg-transparent text-center text-3xl font-black text-blue-600 border-b-4 border-blue-50 focus:border-blue-500 outline-none px-2 py-1 transition-all placeholder-blue-100 min-w-[200px]"
                placeholder="the world changed"
              />
              <span class="text-3xl font-light text-gray-300">?</span>
            </div>
          </div>

          <div class="space-y-3">
            <label class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1"
              >Context & Details</label
            >
            <textarea
              v-model="editPostDescription"
              class="w-full h-40 bg-gray-50 focus:bg-white border-2 border-transparent focus:border-blue-500/10 rounded-2xl p-4 text-gray-700 leading-relaxed outline-none resize-none transition-all shadow-inner"
              placeholder="Elaborate on this idea..."
            ></textarea>
          </div>
        </div>

        <div class="bg-gray-50 px-8 py-6 flex gap-4">
          <button
            @click="closeEditModal"
            class="flex-1 px-6 py-3 rounded-xl text-sm font-bold text-gray-500 hover:bg-white transition-all"
          >
            Discard
          </button>
          <button
            @click="editPost()"
            class="flex-1 px-6 py-3 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 active:scale-95 transition-all"
          >
            Save Changes
          </button>
        </div>
      </div>
    </dialog>
  </div>
</template>

<script setup>
import App_layout from '~/layout/app_layout.vue'
import { ref, onMounted, onUnmounted, computed } from 'vue'
import axios from 'axios'
import { router } from '@inertiajs/vue3'

const isLoggedIn = ref(false)

const isResonated = ref(false)
const resonates = ref({})
const resonateCount = ref(0)

const editModal = ref(null)
const editPostId = ref(0)
const editPostTitle = ref('')
const editPostDescription = ref('')

const commentText = ref('')
const commentType = ref('Comment')
const comments = ref({})
const agreeComments = ref({})
const normalComments = ref({})
const challengeComments = ref({})
const currentCommentType = ref('All')

defineOptions({
  layout: App_layout,
})

const props = defineProps({
  rootPost: Object,
  branchPost: Object,
  resonate: Boolean,
  userId: Number,
})

const windowWidth = ref(window.innerWidth)

const isMobile = computed(() => {
  return windowWidth.value <= 768
})

function handleResize() {
  windowWidth.value = window.innerWidth
}

onMounted(async () => {
  window.addEventListener('resize', handleResize)
  isResonated.value = props.resonate
  resonateCount.value = props.rootPost.resonateCount
  await getComments()

  if(props.userId){
    isLoggedIn.value = true
  }
  else
  {
    isLoggedIn.value = false
  }

  console.log('isLoggedIn:', isLoggedIn.value)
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
  if(!isLoggedIn.value){
    router.visit('/login')
    return
  }
  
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
  if(!isLoggedIn.value){
    router.visit('/login')
    return
  }

  router.post('/api/comment-post', {
    post_id: props.rootPost.id,
    comment_text: commentText.value,
    comment_type: commentType.value,
  }, {
    preserveScroll: true,
    onSuccess: async () => {
      commentText.value = ''
      await getComments()
    },
    onError: (err) => {
      console.log("Submission failed", err)
    },
  })

  console.log('done')
}

async function getComments() {
  const res = await axios.get('/api/get-comments', {
    params: {
      post_id: props.rootPost.id,
    },
  })

  console.log('comments: ', res.data)

  comments.value = res.data

  // Filter types of comment
  // Agree
  agreeComments.value = comments.value.filter((comment) => comment.type === 'Agree')
  console.log('agree', agreeComments)
  // Challenge
  challengeComments.value = comments.value.filter((comment) => comment.type === 'Challenge')
  console.log('challenge', challengeComments)
  // Normal
  normalComments.value = comments.value.filter((comment) => comment.type === 'Comment')
  console.log('normal', normalComments)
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

function goToPage(url) {
  // programmatically remove focus from the dropdown
  if (document.activeElement instanceof HTMLElement) {
    document.activeElement.blur();
  }

  router.get(url)
}
</script>

<style lang="scss" scoped></style>
