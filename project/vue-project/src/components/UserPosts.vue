<script setup>
import { ref } from 'vue'
import { loadPostsFromUser } from '@/app'
import { io } from 'socket.io-client'
const props = defineProps(['username'])
const posts = ref([])
const load = async () => {
  let tempList = await loadPostsFromUser(props.username)
  tempList.sort((a, b) => b.date.localeCompare(a.date))
  posts.value = tempList
}

const socket = io('http://localhost:8080')
socket.on('connect', () => {
  console.log('Connected to the server')
  load()
})

socket.on('disconnect', () => {
  console.log('Disconnected from the server')
})
socket.on('broadcast', () => {
  console.log('Database updated')
  load()
})
load()
</script>

<template>
<div class="post-list">
    <div v-for="post in posts"class="post">
        <a :href='`/user?user=${post.user.username}`'>{{ post.user.username }}</a>
        <p>{{ post.text }}</p>
    </div>
</div>
</template>

<style>
.post-list {
    width: 100vw;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.post {
    padding: 1rem;
    min-height: 10vh;
    width: 30vw;
    background-color: #B7B7B7;
    margin: 0.5rem;
    border-radius: 1rem;
}

.post > a {
    text-decoration: none;
    color: blue;
}

</style>
