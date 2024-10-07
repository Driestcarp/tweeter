<script setup>
import { ref } from 'vue'
const count = ref(0);
let user = "";
console.log(sessionStorage);

const isLoggedIn = ref(false);
if (sessionStorage.getItem("username")){
    user = sessionStorage.getItem("username")
    isLoggedIn.value = true;

} else {
    user = "Signed Out";
    //window.location.replace("/login");
}

const username = ref(user)
function signout() {
  sessionStorage.removeItem("username");
  isLoggedIn.value = false; 
  username.value = "Signed Out"
}
</script>

<template>
    <h1>{{ username }}</h1>
    <div id="app">
        <button @click="count++">
            Count is: {{ count }}
        </button>
        <a v-if="!isLoggedIn" href="/login">To login</a>
        <button v-if="isLoggedIn"  @click="signout">Sign out</button>
    </div>

</template>
