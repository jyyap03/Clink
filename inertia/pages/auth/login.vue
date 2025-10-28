<template>
    <!-- bg -->
    <div class="flex justify-center items-center min-h-screen bg-linear-to-t from-gray-300 to-blue-300">
        <!-- card -->
        <div class="flex flex-col w-[90vw] sm:w-[70vw] md:w-[50vw] lg:w-[35vw] h-[70vh] rounded-2xl shadow-lg bg-gray-100 p-8 justify-center gap-5">
            <!-- login text -->
            <h1 class="font-bold text-3xl text-gray-800 text-center">
                    Log in to <span class="font-extrabold text-blue-500">Clink</span>
            </h1>
            <!-- inputs -->
            <form @submit.prevent="submit">
                <input type="hidden" name="_csrf" :value="csrfToken" />
                <div class="flex flex-col gap-2.5 items-center">
                    <div class="flex flex-col gap-1 w-[80vw] sm:w-[60vw] md:w-[40vw] lg:w-[25vw]">
                        <label class="font-medium text-gray-700 text-sm">Email</label>
                        <input 
                            type="text" 
                            v-model="form.email"
                            placeholder="Enter your email address" 
                            class="w-full h-10 border border-gray-400 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none hover:scale-[1.03] transition-all"
                            style="padding: 0.8rem !important;"
                        />
                        <p v-if="form.errors.email" class="text-red-500 text-xs">{{ form.errors.email }}</p>
                    </div>
                    <div class="flex flex-col gap-1 w-[80vw] sm:w-[60vw] md:w-[40vw] lg:w-[25vw]">
                        <label class="font-medium text-gray-700 text-sm">Password</label>
                        <input 
                            type="password" 
                            v-model="form.password"
                            placeholder="Enter your password" 
                            class="w-full h-10 border border-gray-400 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none hover:scale-[1.03] transition-all"
                            style="padding: 0.8rem !important;"
                        />
                        <p v-if="form.errors.password" class="text-red-500 text-xs">{{ form.errors.password }}</p>
                    </div>
                    <button 
                        type="submit"
                        class="w-[80vw] sm:w-[60vw] md:w-[40vw] lg:w-[25vw] h-10 bg-blue-600 text-white font-semibold rounded-4xl hover:bg-blue-700 hover:scale-[1.03] transition-all duration-150 active:scale-95"
                        style="margin-top: 0.7rem !important;"
                    >
                        Enter Clink
                    </button>
                </div>
            </form>
            <div class="flex gap-2 justify-center">
                New to Clink?
                <Link href="/register" class="text-blue-600 hover:underline underline-offset-2 transition-colors duration-150">Sign Up</Link>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { Link, useForm } from '@inertiajs/vue3'
import { loginValidator } from '#validators/user'

const csrfToken = ref('')

const form = useForm({
  email: '',
  password: '',
})

function submit(){
  form.post('/login')
}

onMounted(() => {
  const meta = document.querySelector('meta[name="csrf-token"]')
  csrfToken.value = meta?.getAttribute('content') || ''
})
</script>

<style lang="scss" scoped>

</style>