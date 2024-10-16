<script setup>
  import { ref } from 'vue'
  import md5 from 'js-md5'

  const username = ref('')
  const password = ref('')

  const login = async () => {
    let hash = md5(`--_-${password.value}¤${username.value}..knas`)
    try {
      const response = await fetch('http://localhost:8080/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: username.value,
          password: hash
        })
      })
      const data = await response.json()
      let now = new Date()
      now.setTime(now.getTime() + 1 * 24 * 60 * 60 * 1000) // 1 day in milliseconds
      let expires = 'expires=' + now.toUTCString()
      document.cookie = `sessionToken=${data.token};` + expires + ';path=/'
      window.location.replace('/')
    } catch (error) {
      alert(error.response?.data?.message || 'An error occurred')
    }
  }
</script>

<template>
  <div class="container">
    <h1>Login to Twtr</h1>
    <div class="login-form">
      <form @submit.prevent="login" method="post">
        <label for="username">Username</label>
        <input v-model="username" type="text" name="username" placeholder="Username" />
        <label for="password">Password</label>
        <input v-model="password" type="password" name="password" placeholder="Password" />
        <button type="submit">Login</button>
      </form>
    </div>
    <a href="/register">No Account? Register</a>
  </div>
</template>

<style scoped>
  .container {
    width: 30%;
    height: 30%;
    display: flex;
    justify-content: space-around;
    align-items: center;
    flex-direction: column;
    background: white;
    border-radius: 2rem;
  }

  .login-form {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
  }

  .login-form > form {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
  }
</style>
