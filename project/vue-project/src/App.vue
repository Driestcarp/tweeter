<script setup>
import { ref } from 'vue'
let user = "";
console.log(sessionStorage);

function getCookie(name) {
    console.log(document.cookie)
  let cookieArr = document.cookie.split(";"); // Get all cookies

  for (let i = 0; i < cookieArr.length; i++) {
    let cookiePair = cookieArr[i].split("="); // Split cookie into key and value

    // Remove leading space and compare the cookie name
    if (name == cookiePair[0].trim()) {
      return decodeURIComponent(cookiePair[1]); // Return cookie value
    }
  }
  return null; // Return null if cookie not found
}

let cookie = getCookie("sessionToken");
console.log(cookie);


const isLoggedIn = ref(false);
if (sessionStorage.getItem("username")){
    user = sessionStorage.getItem("username")
    isLoggedIn.value = true;

} else {
    user = "Signed Out";
    //window.location.replace("/login");
}



// async function getdata()
// {
//     try {
//         const response = await fetch('http://localhost:8080/messages', {
//             method: "GET",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 username: sessionStorage.getItem("username"),
//             })
//         });
//         const data = await response.json();    
//     } catch (error) {
//         alert(error.response?.data?.message || 'An error occurred');
//     }
// }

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
        <a v-if="!isLoggedIn" href="/login">To login</a>
        <button v-if="isLoggedIn"  @click="signout">Sign out</button>
    </div>
    <div id="app">
        <button  @click="getdata">AAA</button>
    </div>
</template>
