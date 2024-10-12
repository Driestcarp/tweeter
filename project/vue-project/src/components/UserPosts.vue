<script setup>
import { ref } from 'vue'
import { loadPostsFromUser } from '@/app'
import { io } from 'socket.io-client'
const props = defineProps(["username"])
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
  <ul>
    <li v-for="post in posts">
      <p>{{ post.user.username }}</p>
      <p>{{ post.text }}</p>
      <hr />
    </li>
  </ul>
</template>

<style>
ul {
  list-style-type: none;
}
</style>
