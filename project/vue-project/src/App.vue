<script setup>
import { ref } from 'vue'
let user = "";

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

const data = ref({});
const username = ref("");
const isLoggedIn = ref(false);
// async function temp(){
//     try {
//         const response = fetch(`http://localhost:8080/getcookie/${cookie}`, {
//             method: "GET"
//         }).then(( res ) => {
//             data = res.json()
//         });
//         // data = response.json().then((res) => { res });  
//     } catch {
//         alert("AAAAAAAAAAAA")
//     }

// }

async function temp() {
    try {
        const response = await fetch(`http://localhost:8080/getcookie/${getCookie("sessionToken")}`, {
            method: "GET"
        });
        data.value = await response.json().then((d)=>{ return d });
        isLoggedIn.value = true
    } catch (error) {
        alert("Error fetching data");
        console.error(error);
    }

    if (isLoggedIn.value){
        username.value = data.value.username
    } else {
        username.value = "Signed Out";
    }
}
temp();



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

async function signout() {
    try {
        const response = await fetch(`http://localhost:8080/signout/${getCookie("sessionToken")}`, {
            method: "PUT",
        });  
    } catch (error) {
        alert(error.response?.data?.message || 'An error occurred');
    }
    var Cookies = document.cookie.split(';');
    for (var i = 0; i < Cookies.length; i++) {
        document.cookie = Cookies[i] + "=; expires="+ new Date(0).toUTCString();
    }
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
