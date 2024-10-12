<script setup>
import { newPost, loadPosts } from './app'
import UserPosts from './components/UserPosts.vue'
import Navbar from './components/Navbar.vue'
import { ref } from 'vue'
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
    console.log(data.value.friendList)
    document.cookie = `friendList=${data.value.friendList};` + expires + ';path=/'
    isLoaded.value = true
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
}

const searchForUsers = async () => {
    try {
        if (searchQuery.value != '') {
            console.log(searchQuery.value)
            const response = await fetch(`http://localhost:8080/searchForUsers/${searchQuery.value}`, {
                method: 'GET'
            })
            searchedUsers.value = await response.json().then((d) => {
                return d
            })
            console.log(searchedUsers.value)
            return
        }
        alert('No text')
    } catch (e) {
        alert(e)
    }
}
</script>

<template>
  <Navbar />
  <h1>{{ username }}</h1>
  <div id="app">
    <a v-if="!isLoggedIn" href="/login">To login</a>
    <button v-if="isLoggedIn" @click="signout">Sign out</button>
  </div>
  <div class="cont" v-if="isLoggedIn">
    <p>{{ data.firstname }} {{ data.lastname }} | {{ data.email }}</p>
    <hr />
    <p>Friends:</p>
    <div v-for="friend in data.friendList">
      <div v-if="friend != data.username">
        <label> {{ friend }} </label>
        <button @click="removeFriend(friend, data.id, data.username)">Remove</button>
      </div>
    </div>
    <hr />
    <p>Requests:</p>
    <div v-for="request in data.friendRequests">
      <label> {{ request }}</label>
      <button @click="acceptRequest(request, data.id, data.username)">accept</button>
      <button @click="declineRequest(request, data.id)">decline</button>
    </div>
    <hr />
    <p>Add new friends:</p>
    <form @submit.prevent="searchForUsers()">
      <input type="text" id="searchQuery" placeholder="Search for other users" />
      <input type="submit" value="Search" />
    </form>
    <div v-for="user in searchedUsers">
      <label> {{ user }}</label>
      <button @click="sendRequest(user, data.username)">Send Friend Request</button>
    </div>
  </div>
  <hr />
  <h4>My Posts</h4>
  <UserPosts v-if='isLoaded' :username="data.username"/>
</template>

<script>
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
</style>
