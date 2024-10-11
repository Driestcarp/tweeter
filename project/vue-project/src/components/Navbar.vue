<script setup>
import { ref } from "vue"
import { loadPosts } from "@/app";
import { io } from 'socket.io-client';


</script>

<template>
<a href="/"> Home </a>
<a href="/profile"> Profile </a>
<!-- <a href="/users"> Users </a>
<form action="">
  <input type="text" name="" id="" placeholder="Search for other users">
  <input type="submit" value="Search">
</form> -->
</template>

<style>
  ul {
    list-style-type: none;
  }
  a{
    border: 1px solid black;
    margin: 1px;
    text-decoration: none;
    color: black;
  }

  a:hover{
    background-color: rgb(238, 238, 238);
  }
  
  a:active{
    background-color: lightgray;
  }
</style>
