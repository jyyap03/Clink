<template>
    <div>
        hi {{ user.fullName }} {{ user.id }}
    </div>
    <div v-for="post in posts" :key="post.id">
        {{ post.title }}
        {{ post.description }}
    </div>
</template>

<script setup>
import { onMounted, computed, ref } from 'vue';
import { usePage } from '@inertiajs/vue3';
import App_layout from '~/layout/app_layout.vue'
import axios from 'axios'

const posts = ref({})

const props = defineProps({
    user: Object,
})

defineOptions({
  layout: App_layout,
})

onMounted(async () => {
    await getUserPost()
})

async function getUserPost() {
    const res = await axios.get('/api/get-user-post', { params: {
        userId: props.user.id,
    }})

    posts.value = res.data
}
</script>

<style lang="scss" scoped>

</style>