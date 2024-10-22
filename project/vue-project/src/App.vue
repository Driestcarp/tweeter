<script setup>
  import { newPost, loadPosts } from './app'
  import Posts from './components/Posts.vue'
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
  const postText = ref('')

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
  }
  checkLogin()

</script>

<template>
  <Navbar />
  <div class="cont" v-if="isLoggedIn">
    <textarea v-model="postText" id="postText" placeholder="Write Your Message"></textarea>

    <button class="post-button" @click="newPost(data.id, postText, ''), (postText = '')" id="post">
      Post
    </button>
    <p id="errorMsg"></p>
  </div>
  <hr />
  <Posts v-if="isLoggedIn" />
</template>

<style>
  .cont > textarea {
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
