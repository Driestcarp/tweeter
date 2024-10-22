<script setup>
  import { ref } from 'vue'
  import Navbar from './components/Navbar.vue'
  import UserPosts from './components/UserPosts.vue'
  import { getCurrentUser, acceptRequest, declineRequest, removeFriend, sendRequest, newPost } from './app'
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
  <textarea v-model="postText" id="postText" placeholder="Write Your Message"></textarea>

    <button class="post-button" @click="newPost(currentUserId, postText, username), (postText = '')" id="post">
      Post
    </button>
    <p id="errorMsg"></p>
  <button v-if="!isMe" @click="goToChat(username)"> Chat </button>
  <h3>{{ username }}'s page</h3>
  <UserPosts :username="username" />
</template>


<style>
  h3{
    text-align: center;
  }
  #postText {
    padding: 20px;
    height: 100%;
    width: 100%;
    border: 1px black solid;
    resize: none;
    font-size: 2em;
  }

  .post-button {
    grid-row: span 2;
    width: 100%;
    font-size: 50px;
    border: 1px black solid;
  }

  .post-button:hover {
    background-color: rgba(255, 0, 0, 0.1);
  }

  .post-button:active {
    background-color: rgb(0, 255, 0, 0.1);
  }
  .message-max {
    align-self: flex-start;
    color: rgb(63, 0, 0);
    
  }

  #errorMsg {
    color: red;
  }
</style>