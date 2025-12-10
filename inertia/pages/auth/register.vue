<template>
  <div class="flex justify-center items-center min-h-screen bg-slate-50">
    <div class="w-full max-w-md px-4">
      
      <div class="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 sm:p-10">
        
        <div class="text-center mb-8">
          <h1 class="font-bold text-3xl text-slate-800">
            Create a <span class="text-blue-600">Clink</span> account
          </h1>
          <p class="text-slate-500 text-sm mt-2">Join us today! It only takes a minute.</p>
        </div>

        <form @submit.prevent="submit" class="space-y-5">
          <input type="hidden" name="_csrf" :value="csrfToken" />

          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-slate-700">Full Name</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 text-slate-400">
                  <path fill-rule="evenodd" d="M7.5 6a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM3.751 20.105a8.25 8.25 0 0 1 16.498 0 .75.75 0 0 1-.437.695A18.683 18.683 0 0 1 12 22.5c-2.786 0-5.433-.608-7.812-1.7a.75.75 0 0 1-.437-.695Z" clip-rule="evenodd" />
                </svg>
              </div>
              <input 
                type="text" 
                v-model="form.full_name"
                required
                placeholder="Enter your full name" 
                class="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors placeholder:text-slate-400"
              />
            </div>
            <p v-if="form.errors.full_name" class="text-red-500 text-xs font-medium">{{ form.errors.full_name }}</p>
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-slate-700">Email</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 text-slate-400">
                  <path d="M1.5 8.67v8.58a3 3 0 0 0 3 3h15a3 3 0 0 0 3-3V8.67l-8.928 5.493a3 3 0 0 1-3.144 0L1.5 8.67Z" />
                  <path d="M22.5 6.908V6.75a3 3 0 0 0-3-3h-15a3 3 0 0 0-3 3v.158l9.714 5.978a1.5 1.5 0 0 0 1.572 0L22.5 6.908Z" />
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
            <p v-if="form.errors.email" class="text-red-500 text-xs font-medium">{{ form.errors.email }}</p>
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-slate-700">Password</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 text-slate-400">
                  <path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clip-rule="evenodd" />
                </svg>
              </div>
              <input 
                type="password" 
                v-model="form.password"
                required
                placeholder="Create a password" 
                class="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors placeholder:text-slate-400"
              />
            </div>
            <p v-if="form.errors.password" class="text-red-500 text-xs font-medium">{{ form.errors.password }}</p>
          </div>

          <div class="space-y-1.5">
            <label class="block text-sm font-semibold text-slate-700">Confirm Password</label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-5 h-5 text-slate-400">
                  <path fill-rule="evenodd" d="M12 1.5a5.25 5.25 0 0 0-5.25 5.25v3a3 3 0 0 0-3 3v6.75a3 3 0 0 0 3 3h10.5a3 3 0 0 0 3-3v-6.75a3 3 0 0 0-3-3v-3c0-2.9-2.35-5.25-5.25-5.25Zm3.75 8.25v-3a3.75 3.75 0 1 0-7.5 0v3h7.5Z" clip-rule="evenodd" />
                </svg>
              </div>
              <input 
                type="password" 
                v-model="form.password_confirmation"
                required
                placeholder="Confirm your password" 
                class="w-full h-11 pl-10 pr-4 bg-slate-50 border border-slate-300 rounded-lg text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-colors placeholder:text-slate-400"
              />
            </div>
          </div>

          <button 
            type="submit"
            class="w-full h-11 mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
          >
            Register
          </button>
        </form>

        <div class="mt-8 text-center text-sm text-slate-600">
          Already have an account?
          <Link href="/login" class="font-semibold text-blue-600 hover:text-blue-700 hover:underline">Log in</Link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Link, useForm } from '@inertiajs/vue3'

const csrfToken = ref('')

const form = useForm({
  full_name: '',
  email: '',
  password: '',
  password_confirmation: '',
})

function submit(){
  form.post('/register')
}

onMounted(() => {
  const meta = document.querySelector('meta[name="csrf-token"]')
  csrfToken.value = meta?.getAttribute('content') || ''
})

defineOptions({
    
})
</script>

<style lang="scss" scoped>

</style>