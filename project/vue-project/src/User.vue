<script setup>
import { ref } from 'vue'
import Navbar from './components/Navbar.vue'
import UserPosts from './components/UserPosts.vue'
import { getCurrentUser, acceptRequest, declineRequest, removeFriend, sendRequest } from './app'

const username = ref(`${window.location.href.split('?')[1].split('=')[1]}`)
const signedInUser = ref({})
const isMyFriend = ref(false)
const pendingRequest = ref(false)
const currentUserId = ref('')
const currentUsername = ref('')


const loadCurrentUserStats = async () => {
    let currentUser = await getCurrentUser()
    currentUserId.value = currentUser.id
    currentUsername.value = currentUser.username
    if(currentUser.friendList.includes(username.value)){
        isMyFriend.value = true
    } else if (currentUser.friendRequests.includes(username.value)) {
        pendingRequest.value = true
    }
}
loadCurrentUserStats()

</script>

<template>
    <Navbar />
    <h2>{{ username }}</h2>
    <div v-if="isMyFriend">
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
    <h3>{{username}}'s posts</h3>
    <UserPosts :username="username" />
</template>
