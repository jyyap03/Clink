<template>
  <div class="max-w-3xl mx-auto w-full py-8 sm:flex sm:overflow-hidden sm:h-screen">
    <div class="relative sm:flex-1 sm:overflow-y-scroll">

      <div class="relative px-2 z-10 mb-5 group">
        <div class="bg-white border border-gray-300 rounded-2xl transition-all duration-300 overflow-hidden">
          <div class="bg-slate-50/50 border-b border-gray-100 px-6 py-3 flex justify-between items-center">
            <div class="flex items-center gap-3">
              <div class="h-8 w-8 rounded-full bg-blue-600 flex items-center justify-center text-white text-xs font-bold">
                {{ props.rootPost.username?.charAt(0).toUpperCase() || 'U' }}
              </div>
              <span class="text-sm font-semibold text-gray-700 tracking-tight">
                {{ props.rootPost.username || 'username' }}
              </span>
            </div>

            <div class="dropdown dropdown-end shrink-0" @click.stop>
              <button tabindex="0" class="p-2 text-gray-400 hover:text-gray-700 rounded-full hover:bg-gray-100 transition-all">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-5">
                  <path fill-rule="evenodd" d="M10.5 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Zm0 6a1.5 1.5 0 1 1 3 0 1.5 1.5 0 0 1-3 0Z" clip-rule="evenodd" />
                </svg>
              </button>
              <ul tabindex="-1" class="dropdown-content menu bg-white rounded-xl z-100 w-44 p-2 shadow-xl border border-gray-100">
                <li @click.stop="openEditModal"><a class="flex items-center gap-2 py-2.5">Edit Post</a></li>
                <li @click.stop="deletePost()"><a class="flex items-center gap-2 py-2.5 text-red-600">Delete</a></li>
              </ul>
            </div>
          </div>

          <div class="px-6 py-4">
            <h3 class="font-extrabold text-2xl text-gray-900 leading-tight mb-3">
              <span class="text-gray-400 font-medium">What if</span>
              <span class="text-blue-600 mx-1">{{ props.rootPost.title }}</span>?
            </h3>
            <p class="text-gray-600 leading-relaxed text-lg">
              {{ props.rootPost.description }}
            </p>
          </div>

          <div class="px-6 py-3 bg-gray-50/30 border-t border-gray-100 flex items-center justify-between">
            <div class="flex items-center gap-6">
              <button @click="resonate(props.rootPost.id)" 
                class="flex items-center gap-2 text-gray-500 hover:text-red-500 transition-all active:scale-90 group/heart"
              >
                <svg xmlns="http://www.w3.org/2000/svg" :class="isResonated ? 'fill-red-500 stroke-red-500' : 'fill-none'" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5 transition-colors group-hover/heart:stroke-red-500">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
                </svg>
                <span class="font-bold">{{ resonateCount }}</span>
              </button>
            </div>
            <div class="text-[11px] font-bold uppercase tracking-widest text-gray-400">
              {{ formatDate(props.rootPost.createdAt) }}
            </div>
          </div>
        </div>
      </div>

      <div v-for="(post, index) in props.branchPost" :key="post.id" class="relative z-10 mb-8 group ml-8">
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
      </div>

      <div class="px-2">
      <div class="relative z-20 bg-white p-4 border border-gray-200 rounded-3xl shadow-md">
        <div class="flex flex-col gap-4">
            <textarea
              v-model="commentText"
              placeholder="Add to the story..."
              rows="1"
              class="w-full p-4 rounded-2xl bg-white outline-none transition-all resize-none text-gray-700"
              style="field-sizing: content;"
            ></textarea>

          <div class="flex justify-between items-center px-2">
            <div class="flex gap-1 bg-gray-100 px-1 py-1.5 rounded-xl text-[11px] font-bold uppercase tracking-tight">
              <button @click="commentType = 'Agree'" class="px-3 py-1.5 rounded-lg transition-all"
                :class="commentType === 'Agree' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'">
                Agree
              </button>
              <button @click="commentType = 'Comment'" class="px-3 py-1.5 rounded-lg transition-all"
                :class="commentType === 'Comment' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'">
                Comment
              </button>
              <button @click="commentType = 'Challenge'" class="px-3 py-1.5 rounded-lg transition-all"
                :class="commentType === 'Challenge' ? 'bg-white text-indigo-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'">
                Challenge
              </button>
            </div>
              <button 
                :disabled="!commentText"
                @click="commentPost" 
                class="rounded-full p-1.5 text-sm font-bold shadow-md"
                :class="!commentText ? 'bg-gray-100 text-gray-400' : 'bg-blue-600 text-white shadow-blue-200 cursor-pointer hover:scale-110 transition-all active:scale-95'"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 rotate-270">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5" />
                </svg>
              </button>
          </div>
        </div>
      </div>
      </div>

      <div class="mt-8 space-y-6 px-2 mb-10">
        <h4 class="text-sm font-bold uppercase tracking-wider text-gray-400">Comments</h4>
        
        <div v-if="comments.length > 0" class="space-y-4">
          <div>Agree</div>
          <div v-for="comment in agreeComments" :key="comment.id" class="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm hover:border-gray-200 transition-all">
            <div class="flex items-center gap-2 mb-2">
               <div class="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
               <span class="text-xs font-bold text-gray-400 wrap-anywhere">{{ comment.username }}</span>
            </div>
            <div class="text-gray-700 text-sm leading-relaxed wrap-anywhere">{{ comment.content }}</div>
          </div>

          <div>Normal</div>
          <div v-for="comment in normalComments" :key="comment.id" class="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm hover:border-gray-200 transition-all">
            <div class="flex items-center gap-2 mb-2">
               <div class="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
               <span class="text-xs font-bold text-gray-400 wrap-anywhere">{{ comment.username }}</span>
            </div>
            <div class="text-gray-700 text-sm leading-relaxed wrap-anywhere">{{ comment.content }}</div>
          </div>

          <div>Challenge</div>
          <div v-for="comment in challengeComments" :key="comment.id" class="bg-white border border-gray-100 p-4 rounded-2xl shadow-sm hover:border-gray-200 transition-all">
            <div class="flex items-center gap-2 mb-2">
               <div class="w-1.5 h-1.5 rounded-full bg-blue-400"></div>
               <span class="text-xs font-bold text-gray-400 wrap-anywhere">{{ comment.username }}</span>
            </div>
            <div class="text-gray-700 text-sm leading-relaxed wrap-anywhere">{{ comment.content }}</div>
          </div>


          <div class="flex items-center gap-4 mt-12 mb-6">
            <div class="flex-1 border-t-2 border-dotted border-gray-200"></div>
            
            <span class="text-sm font-light tracking-wider text-gray-400 select-none">
              End
            </span>
            
            <div class="flex-1 border-t-2 border-dotted border-gray-200"></div>
          </div>
        </div>
        
        <div v-else class="text-center py-10 bg-gray-50/50 rounded-2xl border border-dashed border-gray-200">
          <p class="text-gray-400 text-sm italic">Be the first to comment on this idea...</p>
        </div>
      </div>
    </div>

    <dialog ref="editModal" class="modal backdrop:bg-gray-900/60 backdrop:backdrop-blur-md transition-all">
      <div class="modal-box bg-white rounded-3xl shadow-2xl p-0 w-full max-w-lg overflow-hidden border border-white/20">
        <div class="bg-gray-50/80 px-8 py-5 border-b border-gray-100 flex justify-between items-center">
          <h3 class="font-black text-gray-900 text-xs uppercase tracking-[0.15em]">Refine Concept</h3>
          <button @click="closeEditModal" class="p-1 hover:bg-gray-200 rounded-lg transition-colors">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" class="size-5 text-gray-400">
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
            <label class="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Context & Details</label>
            <textarea
              v-model="editPostDescription"
              class="w-full h-40 bg-gray-50 focus:bg-white border-2 border-transparent focus:border-blue-500/10 rounded-2xl p-4 text-gray-700 leading-relaxed outline-none resize-none transition-all shadow-inner"
              placeholder="Elaborate on this idea..."
            ></textarea>
          </div>
        </div>

        <div class="bg-gray-50 px-8 py-6 flex gap-4">
          <button @click="closeEditModal" class="flex-1 px-6 py-3 rounded-xl text-sm font-bold text-gray-500 hover:bg-white transition-all">
            Discard
          </button>
          <button @click="editPost()" class="flex-1 px-6 py-3 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 active:scale-95 transition-all">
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

onMounted(async () => {
  window.addEventListener('resize', handleResize)
  isResonated.value = props.resonate
  resonateCount.value = props.rootPost.resonateCount
  await getComments()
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
  await getComments()
}

async function getComments() {
  const res = await axios.get('/api/get-comments', {
    params: {
      post_id: props.rootPost.id,
    }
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
</script>

<style lang="scss" scoped></style>
