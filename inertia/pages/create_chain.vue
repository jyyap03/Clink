<template>
  <div class="flex-1 flex flex-col justify-center items-center w-full py-10">
    <div class="w-full max-w-xl px-4">
      <div class="flex flex-col items-center">
        <div
          class="bg-slate-50 border border-gray-200 text-gray-500 rounded-xl p-4 w-full text-center shadow-sm relative opacity-80 hover:opacity-100 transition-opacity"
        >
          <h2 class="text-lg font-medium">
            <span class="text-gray-400">What if</span>
            <span class="text-blue-600 font-bold mx-1">{{ postTitle }}</span>
            <span class="text-gray-400">?</span>
          </h2>
          <!-- <div class="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-slate-50 border-b border-r border-gray-200 w-6 h-6 rotate-45"></div> -->
        </div>

        <div class="h-8 w-0.5 bg-linear-to-b from-gray-200 to-blue-500 my-1"></div>
      </div>

      <form @submit.prevent="createChain" class="flex flex-col relative z-10">
        <div
          class="bg-white border-2 border-blue-100 rounded-xl shadow-lg overflow-hidden group focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-50 transition-all duration-300"
        >
          <div class="bg-gray-50 border-b border-gray-100 px-4 py-3 flex gap-2 overflow-x-auto">
            <span class="text-xs font-bold text-gray-400 uppercase tracking-wider self-center mr-2"
              >Purpose:</span
            >

            <button
              @click="choosePurpose('extend')"
              type="button"
              class="px-3 py-1 text-xs font-medium rounded-full border hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700 transition-colors"
              :class="
                purpose === 'extend' ? 'border-emerald-400 ring-1 ring-emerald-400 bg-emerald-50 text-emerald-700' : 'border-gray-200 text-gray-500'
              "
            >
              Extend
            </button>

            <button
              @click="choosePurpose('twist')"
              type="button"
              class="px-3 py-1 text-xs font-medium rounded-full border hover:border-amber-200 hover:bg-amber-50 hover:text-amber-700 transition-colors"
              :class="purpose === 'twist' ? 'border-amber-400 ring-1 ring-amber-400 bg-amber-50 text-amber-700' : 'border-gray-200 text-gray-500'"
            >
              Twist
            </button>

            <button
              @click="choosePurpose('counter')"
              type="button"
              class="px-3 py-1 text-xs font-medium rounded-full border hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 transition-colors"
              :class="purpose === 'counter' ? 'border-rose-400 ring-1 ring-rose-400 bg-rose-50 text-rose-700' : 'border-gray-200 text-gray-500'"
            >
              Counter
            </button>

            <button
              @click="choosePurpose('explore')"
              type="button"
              class="px-3 py-1 text-xs font-medium rounded-full border hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 transition-colors"
              :class="purpose === 'explore' ? 'border-blue-400 ring-1 ring-blue-400 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-500'"
            >
              Explore
            </button>
          </div>

          <div class="relative">
            <textarea
              v-model="form.description"
              class="w-full h-48 p-5 bg-white text-lg text-gray-800 placeholder-gray-300 focus:outline-none resize-none leading-relaxed"
              placeholder="How does this idea evolve? Write your thought..."
              autofocus
            ></textarea>

            <div
              v-if="form.errors.description"
              class="absolute bottom-4 right-4 text-xs font-medium text-red-500 bg-red-50 px-2 py-1 rounded"
            >
              * {{ form.errors.description }}
            </div>
          </div>

          <div
            class="bg-gray-50 px-4 py-3 border-t border-gray-100 flex justify-between items-center"
          >
            <button
              type="submit"
              class="w-full justify-center flex items-center gap-2 bg-gray-900 text-white px-6 py-2 rounded-lg font-medium text-sm hover:bg-black hover:shadow-md active:transform active:scale-95 transition-all"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                class="size-4"
              >
                <path
                  fill-rule="evenodd"
                  d="M10 18a8 8 0 1 0 0-16 8 8 0 0 0 0 16Zm3.857-9.809a.75.75 0 0 0-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 1 0-1.06 1.061l2.5 2.5a.75.75 0 0 0 1.137-.089l4-5.5Z"
                  clip-rule="evenodd"
                />
              </svg>
              Link Chain
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { useForm } from '@inertiajs/vue3'
import App_layout from '~/layout/app_layout.vue'
import { ref } from 'vue'

const purpose = ref('extend')

defineOptions({
  layout: App_layout,
})

const props = defineProps({
  postId: Number,
  postTitle: String,
})

const form = useForm({
  description: '',
  rootPostId: null,
  rootPostTitle: '',
  purpose: '',
})

function createChain() {
  form.rootPostId = props.postId
  form.rootPostTitle = props.postTitle
  form.purpose = purpose.value

  form.post('/api/create-chain')
}

function choosePurpose(selected) {
  purpose.value = selected
  console.log(purpose)
}
</script>

<style lang="scss" scoped></style>
