<script setup>
  import { newPost, loadPosts } from './app'
  import UserPosts from './components/UserPosts.vue'
  import Navbar from './components/Navbar.vue'
  import { ref } from 'vue'
  import { io } from 'socket.io-client'
  const getCookie = (name) => {
    let cookieArr = document.cookie.split(';')
    for (let i = 0; i < cookieArr.length; i++) {
      let cookiePair = cookieArr[i].split('=')
      if (name == cookiePair[0].trim()) {
        return decodeURIComponent(cookiePair[1])
      }
    }
    return null
  }

  const data = ref({})
  const username = ref('')
  const isLoggedIn = ref(false)
  const searchedUsers = ref([])
  const isLoaded = ref(false)

  async function checkLogin() {
    try {
      const response = await fetch(`http://localhost:8080/getcookie/${getCookie('sessionToken')}`, {
        method: 'GET'
      })
      data.value = await response.json().then((d) => {
        return d
      })
      isLoggedIn.value = true
    } catch (error) {
      console.error(error)
    }
    if (isLoggedIn.value) {
      username.value = data.value.username
    } else {
      username.value = 'Signed Out'
    }
    let now = new Date()
    now.setTime(now.getTime() + 1 * 24 * 60 * 60 * 1000)
    let expires = 'expires=' + now.toUTCString()
    document.cookie = `friendList=${data.value.friendList};` + expires + ';path=/'
    isLoaded.value = true
  }
  checkLogin()

  const searchForUsers = async () => {
    try {
      if (searchQuery.value != '') {
        const response = await fetch(`http://localhost:8080/searchForUsers/${searchQuery.value}`, {
          method: 'GET'
        })
        let temp= await response.json().then((d) => {
        
          return d
        })
        getCookie("friendList").split(',').forEach((friend) =>{
          if (temp.includes(friend)) {
            temp = temp.filter(item => item !== friend);  
          }
        })
        searchedUsers.value = temp;
        return
      }
      searchedUsers.value = [];
    } catch (e) {
      alert(e)
    }
  }
  const socket = io('http://localhost:8080')
  socket.on('usersUpdated', () => {
    checkLogin()
  })
</script>

<template>
  <Navbar />
  <div class="cont" v-if="isLoggedIn">
    <p>{{ data.firstname }} {{ data.lastname }} | {{ data.email }}</p>
    <hr />
    <p>Friends:</p>
    <div v-for="friend in data.friendList">
      <div v-if="friend != data.username" class="box">
        <label> {{ friend }} </label>
        <button @click="goToFriend(friend)"> Go to profile</button>
        <button @click="removeFriend(friend, data.id, data.username)">Remove</button>
      </div>
    </div>
    <hr />
    <p>Requests:</p>
    <div v-for="request in data.friendRequests" class="box">
      <label> {{ request }}</label>
      <button @click="acceptRequest(request, data.id, data.username)">accept</button>
      <button @click="declineRequest(request, data.id)">decline</button>
    </div>
    <hr />
    <p>Add new friends:</p>
    <form @input.prevent="searchForUsers()"  autocomplete="off">
      <input type="text" id="searchQuery" placeholder="Search for other users" />
      <!-- <input type="submit" value="Search" /> -->
    </form>
    <div v-for="user in searchedUsers">
      <label> {{ user }}</label>
      <button @click="sendRequest(user, data.username)">Send Friend Request</button>
    </div>
  </div>
  <hr />
  <h4>My Posts</h4>
  <UserPosts v-if="isLoaded" :username="data.username" />
</template>

<script>
  function goToFriend(username){
    window.location.replace(`/user?user=${username}`)
  }

  const removeFriend = async (friendUsername, id, username) => {
    try {
      const response = await fetch(`http://localhost:8080/removeFriend`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          friendUsername: friendUsername,
          id: id,
          username: username
        })
      })
    } catch (error) {
      alert(error.response?.data?.message || 'An error occurred')
    }
  }

  const sendRequest = async (request, username) => {
    //request är friends username
    try {
      const response = await fetch(`http://localhost:8080/sendRequest`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          friendUsername: request,
          username: username
        })
      })
    } catch (error) {
      alert(error.response?.data?.message || 'An error occurred')
    }
  }

  const acceptRequest = async (friendUsername, id, username) => {
    try {
      const response = await fetch(`http://localhost:8080/acceptRequest`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          friendUsername: friendUsername,
          id: id,
          username: username
        })
      })
    } catch (error) {
      alert(error.response?.data?.message || 'An error occurred')
    }
  }

  const declineRequest = async (request, id) => {
    try {
      const response = await fetch(`http://localhost:8080/declineRequest`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          request: request,
          id: id
        })
      })
    } catch (error) {
      alert(error.response?.data?.message || 'An error occurred')
    }
  }
</script>

<style>
  button {
    margin: 1px;
    margin-left: 5px;
  }
  hr{
    margin-top: 5px;
    margin-bottom: 5px;
  }
  .box {
    display: grid;
    grid-template-columns: 3fr 2fr 2fr;
    width: 20%;
    margin-left: 5px;
  }
</style>
