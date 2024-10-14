<script setup>
import { ref } from 'vue'
import { loadPostsFromUser } from '@/app'
import { io } from 'socket.io-client'
const props = defineProps(['username'])
const posts = ref([])
const load = async () => {
  let tempList = await loadPostsFromUser(props.username)
  tempList.sort((a, b) => new Date(b.date) - new Date(a.date))
  posts.value = tempList
}

const socket = io('http://localhost:8080')
socket.on('postsUpdated', () => {
  console.log('Database (posts) updated')
  load()
})
load()
</script>

<template>
  <div class="post-list">
    <div v-for="post in posts" class="post">
      <a :href="`/user?user=${post.user.username}`">{{ post.user.username }}</a>
      <p>{{ post.text }}</p>
      {{ console.log(post) }}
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
  background-color: #f1f1f1;
  margin: 0.5rem;
  border-radius: 1rem;
}

.post > a {
  text-decoration: none;
  color: blue;
}
</style>
