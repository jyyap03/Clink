<template>
  <!-- <header class="font-bold tracking-wide text-2xl">Dashboard</header> -->

  <div style="padding: 0.5rem !important">
    <div v-if="posts.length > 0" class="flex flex-col gap-3">
      <div
        v-for="post in posts"
        :key="post.id"
        class="bg-white border-2 border-gray-300 rounded-xl shadow-sm max-w-full mx-auto w-full flex flex-col gap-3"
        style="padding: 1.3rem !important"
      >
        <h3 class="font-bold text-xl text-gray-900 wrap-break-word leading-relaxed">
          What if <span class="text-blue-600">{{ post.title }}</span
          >?
          <span class="text-[13px] text-gray-500 font-medium">{{
            formatDate(post.createdAt)
          }}</span>
        </h3>

        <p class="text-gray-700 leading-relaxed text-justify wrap-break-word">
          {{ post.description }}
        </p>

        <div class="flex gap-8">
          <div class="flex items-center gap-0.5">
          <button
            @click="resonate(post.id)"
            class="hover:bg-gray-200 tooltip tooltip-bottom w-fit rounded-full transition-all"
            data-tip="Resonate"
            style="padding: 0.4rem !important"
          >
            
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-5" :class="resonates[post.id] ? 'text-red-500' : 'text-black'">
              <path d="m11.645 20.91-.007-.003-.022-.012a15.247 15.247 0 0 1-.383-.218 25.18 25.18 0 0 1-4.244-3.17C4.688 15.36 2.25 12.174 2.25 8.25 2.25 5.322 4.714 3 7.688 3A5.5 5.5 0 0 1 12 5.052 5.5 5.5 0 0 1 16.313 3c2.973 0 5.437 2.322 5.437 5.25 0 3.925-2.438 7.111-4.739 9.256a25.175 25.175 0 0 1-4.244 3.17 15.247 15.247 0 0 1-.383.219l-.022.012-.007.004-.003.001a.752.752 0 0 1-.704 0l-.003-.001Z" />
            </svg>

          </button>
          {{ post.resonateCount }}
        </div>

        <div class="flex items-center gap-1">
          <button
            @click="goChain(post)"
            class="hover:bg-gray-200 tooltip tooltip-bottom w-fit rounded-full transition-all"
            data-tip="Chain"
            style="padding: 0.4rem !important"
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
        </div>
        </div>
        
      </div>
    </div>

    <div v-else class="text-center">
      <p class="text-md text-gray-500">Start sharing ideas today!</p>
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import app_layout from '~/layout/app_layout.vue'
import axios from 'axios'
import { router } from '@inertiajs/vue3'

defineOptions({
  layout: app_layout,
})

const posts = ref([])
const resonates = ref({})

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
  posts.value = res.data

  resonates.value = {}
  res.data.forEach(post => {
    resonates.value[post.id] = post.isResonated
  })
}

function goChain(post) {
  router.get('/chain', {
    postId: post.id,
    postTitle: post.title
  })
}

const formatDate = (date) =>
  new Date(date).toLocaleString('en-US', {
    timeZone: 'Asia/Kuala_Lumpur',
    dateStyle: 'medium',
    timeStyle: 'short',
  })

const resonate = async (postId) => {
  console.log(postId)
  const res = await axios.post('/api/resonate', { postId })
  resonates.value[postId] = res.data.isResonated
  getPost()
}


</script>

<style lang="scss" scoped></style>
