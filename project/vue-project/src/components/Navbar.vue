<script setup>
import { ref } from 'vue'
import { loadPosts, getCookie } from '@/app'
import { io } from 'socket.io-client'

const data = ref({})
const username = ref('')
const isLoggedIn = ref(false)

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
  console.log(data.value.friendList)
  document.cookie = `friendList=${data.value.friendList};` + expires + ';path=/'
}
checkLogin()
async function signout() {
  try {
    const response = await fetch(`http://localhost:8080/signout/${getCookie('sessionToken')}`, {
      method: 'PUT'
    })
  } catch (error) {
    alert(error.response?.data?.message || 'An error occurred')
  }
  var Cookies = document.cookie.split(';')
  for (var i = 0; i < Cookies.length; i++) {
    document.cookie = Cookies[i] + '=; expires=' + new Date(0).toUTCString()
  }
  isLoggedIn.value = false
  username.value = 'Signed Out'
  window.location.replace('/')
}
</script>

<template>
<nav>
    <div class="link">
        <a href="/"><img src="../assets/home.png" alt="home" height="50px"></a>
    </div>
    
    <div class="link">
        <a href="/profile"><img src="../assets/user.png" alt="profile" height="50px"></a>
    </div>
    <div class="name">
        <h1>{{ username }}</h1>
    </div>
    <div class="action">
        <a v-if="!isLoggedIn" href="/login">To login</a>
        <button v-if="isLoggedIn" @click="signout">Sign out</button>
    </div>
</nav>
</template>

<style>
nav {
    display: grid;
    grid-template-columns: 1fr 1fr 3fr 1fr; 
    width: 100vw;
    height: 7vh;
    background-color: #B7B7B7;
}

.link {
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.name {
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

.action {
    height: 100%;
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
}

ul {
    list-style-type: none;
}
h1 {
    text-align: center;
}
/* a {
    text-align: center;
    border: 1px solid black;
    margin: 1px;
    text-decoration: none;
    color: black;
} */

a:hover {
    background-color: rgb(238, 238, 238);
}

a:active {
    background-color: lightgray;
}
</style>
