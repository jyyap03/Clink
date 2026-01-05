<template>
  <div class="max-w-full mx-auto w-full py-4 sm:pr-8">
    
    <div class="bg-white border border-gray-200 shadow-xl shadow-slate-200/50 rounded-3xl overflow-hidden">
      
      <div class="bg-white px-8 py-4 border-b border-gray-100">
        <h1 class="font-bold text-2xl text-slate-900 tracking-tight">Post a new idea</h1>
        <p class="text-slate-700 text-sm mt-1">Spark a new conversation or a chain of thought.</p>
      </div>

      <div class="px-8 py-4">
        <form @submit.prevent="createPost" class="flex flex-col gap-6">
          
          <div class="group">
            <label class="font-black uppercase tracking-widest text-[10px] text-slate-600 ml-1">The Idea</label>
            <div
              class="flex items-baseline border-b-2 border-slate-100 group-focus-within:border-blue-500 transition-all duration-300 pb-3 mt-2 gap-1"
            >
              <!-- <span class="text-2xl font-light text-slate-300 shrink-0 select-none italic mr-1">What if</span> -->
              <input
                class="w-full text-2xl font-medium text-slate-900 placeholder-slate-200 outline-none bg-transparent"
                v-model="form.title"
                type="text"
                placeholder="What if we could trade time?"
                autofocus
              />
              <!-- <span class="text-2xl font-light text-slate-300 shrink-0 select-none italic">?</span> -->
            </div>
            <div v-if="form.errors.title" class="text-red-500 text-xs mt-2 font-bold uppercase ml-1 italic">
              {{ form.errors.title }}
            </div>
          </div>

          <div>
            <label class="font-black uppercase tracking-widest text-[10px] text-slate-600 ml-1">Context & Details</label>
            <textarea
                v-model="form.description"
                class="w-full h-64 mt-3 p-4 bg-white rounded-2xl border-2 border-gray-100 text-slate-700 placeholder-slate-400/60 focus:outline-none focus:border-blue-500/10 focus:ring-4 focus:ring-blue-500/5 transition-all resize-none leading-relaxed"
                placeholder="Elaborate on your vision..."
            ></textarea>
            <div v-if="form.errors.description" class="text-red-500 text-xs mt-2 font-bold uppercase ml-1 italic">
              {{ form.errors.description }}
            </div>
          </div>

          <div class="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-slate-50">
            <p class="text-[11px] text-slate-400 font-medium max-w-[240px] text-center sm:text-left">
              By publishing, you are starting a new idea chain that others can resonate with.
            </p>
            <button
              type="submit"
              class="w-full sm:w-auto min-w-[160px] py-3.5 px-8 bg-linear-to-r from-blue-600 to-indigo-600 text-white font-black text-sm uppercase tracking-widest rounded-xl hover:shadow-lg hover:shadow-blue-200 hover:-translate-y-0.5 active:translate-y-0 active:scale-95 transition-all cursor-pointer"
            >
              Publish Idea
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- <div class="mt-8 px-8 grid grid-cols-1 sm:grid-cols-2 gap-6 opacity-60">
      <div class="flex gap-3">
        <div class="h-5 w-5 rounded-full bg-blue-100 shrink-0 flex items-center justify-center text-blue-600 font-bold text-[10px]">1</div>
        <p class="text-[11px] text-slate-500 font-medium">Keep titles concise and provocative to encourage chains.</p>
      </div>
      <div class="flex gap-3">
        <div class="h-5 w-5 rounded-full bg-indigo-100 shrink-0 flex items-center justify-center text-indigo-600 font-bold text-[10px]">2</div>
        <p class="text-[11px] text-slate-500 font-medium">Use the description to set the rules of your hypothetical world.</p>
      </div>
    </div> -->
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
