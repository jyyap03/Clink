<template>
  <!-- <header class="font-bold tracking-wide text-2xl">Dashboard</header> -->

  <div>
    <div v-if="posts.length > 0" class="flex flex-col gap-3">
      <div
        v-for="post in posts"
        :key="post.id"
        class="bg-slate-50 border-2 border-gray-300 rounded-xl shadow-sm p-4 mx-auto w-full flex flex-col gap-3"
      >
        <div class="flex justify-between">
          <h3 class="flex-1 font-bold text-xl text-gray-900 wrap-anywhere leading-relaxed">
            <span class="bg-gray-200 rounded-lg px-2 py-1">What if</span>
            <span class="text-blue-600 mx-1">{{ post.title }}</span
            >?
            <span class="text-[13px] text-gray-500 font-medium">{{
              formatDate(post.createdAt)
            }}</span>
          </h3>

          <!-- More action icon -->
          <div class="dropdown dropdown-end shrink-0">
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
              class="dropdown-content menu bg-gray-200 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li class="group">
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
                    /></svg>
                    <span class="font-semibold group-hover:text-blue-600">Edit</span></a
                >
              </li>
              <li @click="deletePost(post)" class="group">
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
            </ul>
          </div>
        </div>

        <p class="text-gray-700 px-2 py-1 leading-relaxed text-justify wrap-anywhere">
          {{ post.description }}
        </p>

        <div class="flex gap-8">
          <div class="flex items-center gap-0.5">
            <button
              @click="resonate(post.id)"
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

          <div class="flex items-center gap-1">
            <button
              @click="goChain(post)"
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
  res.data.forEach((post) => {
    resonates.value[post.id] = post.isResonated
  })
}

async function deletePost(post) {
  await axios.post('/api/delete-post', {
    postId: post.id
  })

  await getPost()
}

function goChain(post) {
  router.get('/chain', {
    postId: post.id,
    postTitle: post.title,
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
