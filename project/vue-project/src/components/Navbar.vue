<script setup>
import { ref } from "vue"
import { loadPosts } from "@/app";
import { io } from 'socket.io-client';

</script>

<template>
<button> Home </button>
<button> Profile </button>
<button> Other </button>
<form action="">
  <input type="text" name="" id="" placeholder="Sök på nåt">
  <input type="submit" value="touch me plez">
</form>
</template>

<style>
  ul {
    list-style-type: none;
  }
</style>
