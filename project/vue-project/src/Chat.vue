<script setup>
import { ref } from 'vue'
import Navbar from './components/Navbar.vue'
import UserPosts from './components/UserPosts.vue'
import { getCurrentUser, acceptRequest, declineRequest, removeFriend, sendRequest, getChat, sendDM, getUsers } from './app'
import { io } from 'socket.io-client'


const friendUsername = ref(false)
const currentUser = ref()
const currentUserId = ref('')
const currentUsername = ref('')
const message = ref('')
const users = ref([])

const loadUsernames = async () => {
  users.value = await getUsers()
  console.log(users.value)
}

const chatRef = ref()
const loadCurrentUserStats = async () => {
  try{
    currentUser.value = await getCurrentUser()
    currentUsername.value = await currentUser.value.username;
    friendUsername.value = `${window.location.href.split('?')[1].split('=')[1]}`
    if (friendUsername.value === currentUsername.value){
      window.location.replace('/chat')
    }
    chatRef.value = await getChat(currentUsername.value, friendUsername.value)
  } catch{
    friendUsername.value = false;
    loadUsernames();
  }

}

async function loadChat(){
  chatRef.value = await getChat(currentUsername.value, friendUsername.value)
}

const chatWith = (username) => {
  window.location.replace("/chat?with="+username)
}

loadChat()
loadCurrentUserStats()

const goToProfile = (username) =>{
    window.location.replace(`/user?user=${username}`)
}


const socket = io('http://localhost:8080')
socket.on('chatUpdated', () => {
  console.log('Database (Chat) updated')
  loadChat()
})
</script>

<template>
  <Navbar />
  <div v-if="friendUsername" class="chatArea">
    <div class="temp">
      <div v-for="text in chatRef" style="width: 100%;">
        <div v-if="text.sender === currentUsername" class="fromYou">{{ text.message }}</div>
        <div v-if="text.receiver === currentUsername" class="toYou">{{ text.message }}</div>
      </div>
    </div>
    <form class="textForm" @submit.prevent="sendDM(currentUsername, friendUsername, message); message=''">
      <input v-model="message" type="text" :placeholder="`Send message to ${friendUsername}`" class="message-field">
      <input type="submit" value="send" style="padding-left: 15px; padding-right: 15px;">
    </form>
  </div>
  <div v-else >
    <h2>Users:</h2>
    <div v-for="user in users">
      <div v-if="user !== currentUsername" class="box">
        {{ user }}
        <button @click="chatWith(user)">Chat</button>
        <button @click="goToProfile(user)">Go to profile</button>
      </div>
    </div>
  </div>
   
</template>


<style>
.chatArea{
  width: 100vw;
  min-height: 50vh;
  height: 90vh;
}
.temp{
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: auto;
  margin-top: 0px;
  margin-bottom: 0px;
  background-color: rgb(240, 240, 240);
  border-bottom-left-radius: 25px;
  border-bottom-right-radius: 25px;
  padding: 5px;
  padding-bottom: 10px;
  width: 50%;
  overflow: scroll;
  height: 90%;

}
.textForm{
  padding-top: 1rem;
  display: flex;
  justify-content: center;
}

.message-field {
  width: 30vw;
  height: 5vh;
}

.toYou, .fromYou{
  padding: .75rem;
  margin: .5rem;
  max-width: 60%;
  border-radius: 10px;
  overflow:hidden;
  overflow-wrap: break-word;
}
.fromYou {
  color: white;
  background-color: rgba(0, 0, 187, 0.85);
  border-radius: 10px;
  border-bottom-right-radius: 0px;
  float: right;
}
.toYou {
  position: relative;
  color: white;
  background-color: rgba(0, 128, 0, 0.85);
  border-radius: 10px;
  border-bottom-left-radius: 0px;
  float: left;
}

.box {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  width: 20%;
}
</style>