<script setup>
  import { ref } from 'vue'
  import { loadPosts } from '@/app'
  import { io } from 'socket.io-client'
  const props = defineProps(['username'])
  const posts = ref([])
  const load = async () => {
    let tempList = await loadPosts(props.username)
    tempList.sort((a, b) => new Date(b.date) - new Date(a.date))
    tempList.forEach((item) => {
      item.date = item.date.split(" GMT")[0]
    });
    posts.value = tempList
  }

  const socket = io('http://localhost:8080')
  socket.on('postsUpdated', () => {
    load()
  })
  load()
</script>

<template>
  <div class="post-list">
    <div v-for="post in posts" class="post">
      <a :href="`/user?user=${post.user.username}`">{{ post.user.username }}</a>
     
      <p class="message">{{ post.text }}</p>
      <div class="date">
        <p >On {{ post.page }}'s page</p>
        <p >{{ post.date }}</p>
      </div>
      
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
    min-height: 15vh;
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
    margin-top: 7vh;
    margin-bottom: 0;
  }

  .message{
    padding-top: 1rem;
  }
</style>
