<template>
    <div class="flex flex-col w-full pb-8 max-w-full sm:pr-8">
      <div class="w-full">
        <header class="">
          <h1 class="font-bold text-xl py-3 tracking-wide">Post a new idea</h1>
        </header>

        <form @submit.prevent="createPost" class="flex flex-col gap-8">
          <div class="group">
            <label class="font-semibold tracking-wider text-sm">Title</label>
            <div
              class="flex items-baseline border-b-2 border-gray-200 group-focus-within:border-black transition-colors duration-200 pb-2 gap-2"
            >
              
              <span class="text-2xl font-bold text-gray-400 mr-2 shrink-0 select-none"
                >What if</span
              >
              <input
                class="w-full text-2xl font-bold text-gray-900 placeholder-gray-300 outline-none bg-transparent"
                v-model="form.title"
                type="text"
                placeholder="we could trade time like money"
                autofocus
              />
              <span class="text-2xl font-bold text-gray-400 mr-2 shrink-0 select-none"
                >?</span
              >
            </div>
            <div v-if="form.errors.title" class="text-red-500">*{{ form.errors.title }}</div>
          </div>

          <div>
            <label class="font-semibold tracking-wider text-sm">Description</label>
            <textarea
                v-model="form.description"
                class="w-full h-60 mt-1 p-3 bg-gray-50 rounded-lg border border-gray-200 text-gray-700 placeholder-gray-400 focus:outline-none focus:bg-white focus:ring-1 focus:ring-black focus:border-black transition-all resize-none"
                placeholder="Add some context or details..."
            ></textarea>
            <div v-if="form.errors.description" class="text-red-500">
                *{{ form.errors.description }}
            </div>
          </div>
          

          <div class="flex justify-end items-center gap-5 px-3">
            <button
              type="submit"
              class="w-full py-2 px-4 bg-linear-to-r from-indigo-800 to-indigo-500 text-white font-medium rounded-full hover:bg-linear-to-r hover:from-indigo-900 hover:to-indigo-600 hover:scale-103 hover:cursor-pointer active:scale-98 transition-all"
            >
              Publish
            </button>
          </div>
        </form>
      </div>
    </div>
</template>

<script setup>
import { ref } from 'vue'
import axios from 'axios'
import { useForm, router } from '@inertiajs/vue3'
import App_layout from '~/layout/app_layout.vue'

defineOptions({
    layout: App_layout
})

const form = useForm({
  title: '',
  description: '',
})

function createPost() {
  form.post('/api/create-post')
}
</script>

<style lang="scss" scoped></style>
