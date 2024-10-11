<script setup>
import { ref } from "vue"
import { loadPosts } from "@/app";
import { io } from 'socket.io-client';
const posts = ref([]);
const load = async () => {
    let tempList = await loadPosts()
    tempList.reverse()
    posts.value = tempList
}

load();
const socket = io("http://localhost:8080");
socket.on('connect', () => {
    console.log('Connected to the server');
});

socket.on('disconnect', () => {
    console.log('Disconnected from the server');
});
socket.on('broadcast', () => {
    console.log('Database updated');
    load();
});
</script>

<template>
<ul>
    <li v-for="post in posts">
        <p> {{ post.user.username }} </p>  
        <p> {{ post.text }} </p>  
        <hr>
    </li>
    
</ul>
</template>

<style>
  ul {
    list-style-type: none;
  }
</style>

