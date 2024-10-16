<script setup>
  import { ref } from 'vue'
  import Navbar from './components/Navbar.vue'
  import UserPosts from './components/UserPosts.vue'
  import { getCurrentUser, acceptRequest, declineRequest, removeFriend, sendRequest } from './app'
  import { io } from 'socket.io-client'

  const username = ref(`${window.location.href.split('?')[1].split('=')[1]}`)
  const signedInUser = ref({})
  const isMe = ref(false)
  const isMyFriend = ref(false)
  const pendingRequest = ref(false)
  const currentUserId = ref('')
  const currentUsername = ref('')


  const loadCurrentUserStats = async () => {
    isMe.value = false;
    isMyFriend.value = false;
    pendingRequest.value = false
    let currentUser = await getCurrentUser()
    currentUserId.value = currentUser.id
    currentUsername.value = currentUser.username
    if (currentUser.username === username.value) {
      isMe.value = true
    } else if (currentUser.friendList.includes(username.value)) {
      isMyFriend.value = true
    } else if (currentUser.friendRequests.includes(username.value)) {
      pendingRequest.value = true
    }
  }
  loadCurrentUserStats()
  const socket = io('http://localhost:8080')
  socket.on('usersUpdated', () => {
    loadCurrentUserStats()
  })
  function goToChat(username){
    window.location.replace(`/chat?with=${username}`)
  }
</script>

<template>
  <Navbar />
  <h2>{{ username }}</h2>
  <div v-if="isMe">
    <p>It's you.</p>
  </div>
  <div v-else-if="isMyFriend">
    <p>You are friends with {{ username }}</p>
    <label> Remove friend: {{ username }} </label>
    <button @click="removeFriend(username, currentUserId, currentUsername)">Remove</button>
  </div>
  <div v-else-if="pendingRequest">
    <label> {{ username }}</label>
    <button @click="acceptRequest(username, currentUserId, currentUsername)">accept</button>
    <button @click="declineRequest(username, currentUserId)">decline</button>
  </div>
  <div v-else>
    <label> {{ username }}</label>
    <button @click="sendRequest(username, currentUsername)">Send Friend Request</button>
  </div>
  <button v-if="!isMe" @click="goToChat(username)"> Chat </button>
  <h3>{{ username }}'s posts</h3>
  <UserPosts :username="username" />
</template>


<style>
  h3{
    text-align: center;
  }
</style>