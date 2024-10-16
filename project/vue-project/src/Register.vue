<script setup>
import { ref } from 'vue'
import md5 from 'js-md5'

const username = ref('')
const email = ref('')
const firstname = ref('')
const lastname = ref('')
const password = ref('')
const confirmPassword = ref('')

const register = async () => {
  
  if (password.value !== confirmPassword.value) {
    alert('password')
    return
  }
  let hash = md5(`--_-${password.value}¤${username.value}..knas`)
  try {
    const response = await fetch('http://localhost:8080/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: username.value,
        password: hash,
        email: email.value,
        firstname: firstname.value,
        lastname: lastname.value
      })
    })
    if (response.ok) {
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
      // alert(`user: ${username.value} created`)
      // window.location.replace('/login')
    } else {
      alert('allt är ditt fel')
    }
  } catch {
    alert('An error occurred')
  }
}
</script>

<template>
  <h1>Register</h1>
  <div>
    <form @submit.prevent="register" method="post">
      <ul style="list-style-type: none">
        <li>
          <label for="username">Username</label>
          <input v-model="username" type="text" name="username" placeholder="Username" />
        </li>
        <li>
          <label for="username">Firstname</label>
          <input v-model="firstname" type="text" name="firstname" placeholder="Firstname" />
        </li>
        <li>
          <label for="username">Lastname</label>
          <input v-model="lastname" type="text" name="lastname" placeholder="Lastname" />
        </li>
        <li>
          <label for="username">Email</label>
          <input v-model="email" type="text" name="email" placeholder="Email" />
        </li>
        <li>
          <label for="password">Password</label>
          <input v-model="password" type="password" name="password" placeholder="Password" />
        </li>
        <li>
          <label for="password">Confirm Password</label>
          <input
            v-model="confirmPassword"
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
          />
        </li>
        <li>
          <button type="submit">Register</button>
        </li>
      </ul>
    </form>
    <a href="/login">Go back</a>
  </div>
</template>

<style scoped>
form {
  display: flex;
  flex-direction: column;
}
label {
}
</style>
