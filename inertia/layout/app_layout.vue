<template>
    <div>
        <header class="flex font-bold bg-blue-400 justify-between w-full h-[10vh]">
            <h1 class="m-10">Clink</h1>
            <div class="">
                <Link href="/" class="hover:text-gray-400">Home</Link>
                <Link href="" class="hover:text-gray-400">Algorithms</Link>
                <Button @click="logout" class="btn btn-error">Logout</Button>
            </div>
        </header>
        <slot />
    </div>
</template>

<script setup>
import { Link, router } from '@inertiajs/vue3';

function logout(){
    router.post('/logout')
}

</script>

<style lang="scss" scoped>

</style>