<script setup>
import { ref } from "vue"

const username = ref('');
const password = ref('');

const login = async () => {
    try {
        const response = await fetch('http://localhost:8080/login', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username.value,
                password: password.value
            })
        });
        
        const data = await response.json();
        console.log(data.token)
        let now = new Date();
        now.setTime(now.getTime() + (1 * 24 * 60 * 60 * 1000)); // 1 day in milliseconds
        let expires = "expires=" + now.toUTCString();
        document.cookie = `sessionToken=${data.token};` + expires + ";path=/";


        //alert(data);
        // sessionStorage.setItem("username", "data");
        // alert(sessionStorage.getItem("username"));
        window.location.replace("/");
    } catch (error) {
        alert(error.response?.data?.message || 'An error occurred');
    }
};

const register = async () => {
    try {
        const response = await fetch('http://localhost:8080/login', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                username: username.value,
                password: password.value
            })
        });
        
        const data = await response.json();
        console.log(data.token)
        let now = new Date();
        now.setTime(now.getTime() + (1 * 24 * 60 * 60 * 1000)); // 1 day in milliseconds
        let expires = "expires=" + now.toUTCString();
        document.cookie = `sessionToken=${data.token};` + expires + ";path=/";


        //alert(data);
        // sessionStorage.setItem("username", "data");
        // alert(sessionStorage.getItem("username"));
        window.location.replace("/");
    } catch (error) {
        alert(error.response?.data?.message || 'An error occurred');
    }
};
</script>

<template>
<h1>Login</h1>
<div>
    <form @submit.prevent="login" method="post">
        <label for="username">Username</label>
        <input v-model="username" type="text" name="username" placeholder="Username">
        <label for="password">Password</label>
        <input v-model="password" type="password" name="password" placeholder="Password">
        <button type="submit">Login</button>
        
    </form>
    <a href="/register">No Account? Register</a>
</div>
</template>