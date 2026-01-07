<template>
  <div class="flex justify-center items-center min-h-screen bg-slate-50">
    <div class="w-full max-w-md px-4">
      <div class="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 sm:p-10">
        <div class="text-center mb-8">
          <h1 class="font-bold text-3xl text-slate-800">
            Log in to <span class="text-blue-600">Clink</span>
          </h1>
          <p class="text-slate-500 text-sm mt-2">Welcome back! Please enter your details.</p>
        </div>

        <form @submit.prevent="submit" class="space-y-5">
          <input type="hidden" name="_csrf" :value="csrfToken" />

          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-slate-700">Email</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="size-5 text-slate-400"
                >
                  <path
                    d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z"
                  />
                  <path
                    d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z"
                  />
                </svg>
              </div>
              <input
                type="text"
                v-model="form.email"
                required
                placeholder="Enter your email address"
                class="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors placeholder:text-slate-400"
              />
            </div>
            <p v-if="form.errors.email" class="text-red-500 text-xs font-medium">
              {{ form.errors.email }}
            </p>
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-slate-700">Password</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  class="size-5 text-slate-400"
                >
                  <path
                    fill-rule="evenodd"
                    d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z"
                    clip-rule="evenodd"
                  />
                </svg>
              </div>
              <input
                v-model="form.password"
                required
                placeholder="Enter your password"
                class="w-full h-11 pl-10 pr-9 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors placeholder:text-slate-400"
                :type="showPassword ? 'text' : 'password'"
              />
              <button
                @click="showPassword = !showPassword"
                type="button"
                class="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                <div v-if="showPassword">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-4 text-slate-400"
                  >
                    <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                    <path
                      fill-rule="evenodd"
                      d="M1.323 11.447C2.811 6.976 7.028 3.75 12.001 3.75c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113-1.487 4.471-5.705 7.697-10.677 7.697-4.97 0-9.186-3.223-10.675-7.69a1.762 1.762 0 0 1 0-1.113ZM17.25 12a5.25 5.25 0 1 1-10.5 0 5.25 5.25 0 0 1 10.5 0Z"
                      clip-rule="evenodd"
                    />
                  </svg>
                </div>
                <div v-else>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    class="size-4 text-slate-400"
                  >
                    <path
                      d="M3.53 2.47a.75.75 0 0 0-1.06 1.06l18 18a.75.75 0 1 0 1.06-1.06l-18-18ZM22.676 12.553a11.249 11.249 0 0 1-2.631 4.31l-3.099-3.099a5.25 5.25 0 0 0-6.71-6.71L7.759 4.577a11.217 11.217 0 0 1 4.242-.827c4.97 0 9.185 3.223 10.675 7.69.12.362.12.752 0 1.113Z"
                    />
                    <path
                      d="M15.75 12c0 .18-.013.357-.037.53l-4.244-4.243A3.75 3.75 0 0 1 15.75 12ZM12.53 15.713l-4.243-4.244a3.75 3.75 0 0 0 4.244 4.243Z"
                    />
                    <path
                      d="M6.75 12c0-.619.107-1.213.304-1.764l-3.1-3.1a11.25 11.25 0 0 0-2.63 4.31c-.12.362-.12.752 0 1.114 1.489 4.467 5.704 7.69 10.675 7.69 1.5 0 2.933-.294 4.242-.827l-2.477-2.477A5.25 5.25 0 0 1 6.75 12Z"
                    />
                  </svg>
                </div>
              </button>
            </div>
            <p v-if="form.errors.password" class="text-red-500 text-xs font-medium">
              {{ form.errors.password }}
            </p>
          </div>

          <button
            type="submit"
            class="w-full h-11 mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
          >
            Enter Clink
          </button>
        </form>

        <div class="mt-8 flex items-center gap-4">
          <div class="h-px flex-1 bg-slate-100"></div>
          <Link 
            href="/" 
            class="text-[13px] font-normal tracking-wider text-slate-400 hover:text-gray-500 transition-colors cursor-pointer"
          >
            Continue as guest
          </Link>
          <div class="h-px flex-1 bg-slate-100"></div>
        </div>
        
        <div class="mt-6 text-center text-sm text-slate-600">
          New to Clink?
          <Link
            href="/register"
            class="font-semibold text-blue-600 hover:text-blue-700 hover:underline"
            >Create an account</Link
          >
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Link, useForm } from '@inertiajs/vue3'

const csrfToken = ref('')
const showPassword = ref(false)

const form = useForm({
  email: '',
  password: '',
})

function submit() {
  form.post('/login')
}

onMounted(() => {
  const meta = document.querySelector('meta[name="csrf-token"]')
  csrfToken.value = meta?.getAttribute('content') || ''
})
</script>

<style lang="scss" scoped></style>
