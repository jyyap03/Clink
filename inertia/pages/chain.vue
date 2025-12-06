<template>
      <div class="flex flex-col min-h-screen bg-white px-4">
    <div class="flex-1 flex flex-col justify-center items-center w-full">
      <div class="w-full max-w-xl">
        <header class="">
          <h1 class="text-xl font-semibold text-gray-900">Chain</h1>
        </header>

        <form @submit.prevent="createChain" class="flex flex-col gap-8">
          <div class="group">
            <div
              class="flex items-baseline border-b-2 border-gray-200 group-focus-within:border-black transition-colors duration-200 pb-2 gap-2"
            >
              <span class="text-2xl font-bold text-gray-400 mr-2 shrink-0 select-none"
                >What if</span
              >
              <!-- <input
                class="w-full text-2xl font-bold text-gray-900 placeholder-gray-300 outline-none bg-transparent"
                v-model="form.title"
                type="text"
                placeholder="we could trade time like money?"
                autofocus
              /> -->
              <span class="text-2xl font-bold text-gray-900">{{ postTitle }}</span>
              <span class="text-2xl font-bold text-gray-400 mr-2 shrink-0 select-none"
                >?</span
              >
            </div>
            <!-- <div v-if="form.errors.title" class="text-red-500">*{{ form.errors.title }}</div> -->
          </div>

          <div>
            <textarea
                v-model="form.description"
                class="w-full h-48 bg-gray-50 rounded-lg border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black transition-all resize-none"
                style="padding:0.8rem !important"
                placeholder="Add some context or details..."
            ></textarea>
            <div v-if="form.errors.description" class="text-red-500">
                *{{ form.errors.description }}
            </div>
          </div>
          

          <div class="flex justify-end items-center gap-5">
            <button
              type="submit"
              class="w-[10vw] bg-black text-white font-medium rounded-md hover:bg-gray-800 hover:scale-103 active:scale-98 transition-all"
            >
              Chain
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useForm } from '@inertiajs/vue3';
import App_layout from '~/layout/app_layout.vue';

defineOptions({
    layout: App_layout
})

const props = defineProps({
  postId: Number,
  postTitle: String,
})

const form = useForm({
  description: '',
  rootPostId: null,
  rootPostTitle: '',
})

function createChain() {
  form.rootPostId = props.postId
  form.rootPostTitle = props.postTitle

  form.post('/api/create-chain')
}
</script>

<style lang="scss" scoped>

</style>