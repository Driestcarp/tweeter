
<script setup>
import { newPost, loadPosts } from './app';
import { ref } from 'vue'
const getCookie = (name) => {
    console.log(document.cookie)
    let cookieArr = document.cookie.split(";");
    for (let i = 0; i < cookieArr.length; i++) {
        let cookiePair = cookieArr[i].split("=");
        if (name == cookiePair[0].trim()) {
            return decodeURIComponent(cookiePair[1]);
        }
    }
    return null;
}

const data = ref({});
const username = ref("");
const isLoggedIn = ref(false);
const postText = ref("");

async function chechLogin() {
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
chechLogin();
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
        <button v-if="isLoggedIn" @click="signout">Sign out</button>
    </div>
    <!-- <div id="app">
    </div> -->
    <div class="cont">
        <textarea v-model="postText" id="postText" placeholder="Write Your Message"></textarea>

        <button class="post-button" @click="newPost(data.id, postText)" id="post">Post</button>
        <p id="errorMsg"></p>
    </div>

    <div  @loadstart="loadPosts()"  v-on:load="loadPosts()">
        <button @click="loadPosts"></button>
    </div>
    
</template>

<style>


.cont > textarea{
    padding: 20px;
    height: 100%;
    width: 90%;
    border: 1px black solid;
    border-radius: 20px;
    resize: none;
    font-size: 2em;
}


.post-button {
    grid-row: span 2;
    width: 20rem;
    font-size: 50px;
    border-radius: 20px;
    border: 1px black solid;
}

.post-button:hover {
    background-color:rgb(255, 0, 0);
}

.post-button:active {
    background-color: rgb(0, 255, 0);
}
.message-max{
    align-self: flex-start;
    color: red;
    margin-left: 2.5%;    
}

#errorMsg {
    color: red;
}
</style>




