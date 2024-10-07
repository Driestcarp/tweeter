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
        // alert(data);
        sessionStorage.setItem("username", data.username);
        alert(sessionStorage.getItem("username"));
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
        <label>
            <input type="checkbox" checked="checked" name="remember"> Remember me
        </label>
    </form>
    
</div>
</template>