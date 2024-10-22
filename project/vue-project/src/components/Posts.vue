<script setup>
  import { ref } from 'vue'
  import { loadPosts } from '@/app'
  import { io } from 'socket.io-client'
  const posts = ref([])
  const load = async () => {
    let tempList = await loadPosts("")
    tempList.sort((a, b) => new Date(b.date) - new Date(a.date))
    tempList.forEach((item) => {
      item.date = item.date.split(" GMT")[0]
    });
    posts.value = tempList
  }

  load()
  const socket = io('http://localhost:8080')
  socket.on('postsUpdated', () => {
    load()
  })
</script>

<template>
  <div class="post-list">
    <div v-for="post in posts" class="post">
      <a :href="`/user?user=${post.user.username}`">{{ post.user.username }}</a>
      <p class="date">{{ post.date }}</p>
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
    background-color: #f1f1f1;
    margin: 0.5rem;
    border-radius: 1rem;
  }

  .post > a {
    text-decoration: none;
    color: blue;
  }

  .date{
    font-size:x-small;
    color: rgb(123, 123, 123);
  }
</style>
