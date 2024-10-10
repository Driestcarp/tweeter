// import { load } from "./components/Posts.vue";
const newPost = async (id, text) => {
    const field = document.getElementById("postText")
    const errorMsg = document.getElementById("errorMsg")
    try {
        const response = await fetch('http://localhost:8080/createPost', {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                text: text,
                sender: id
            })
        });
        
    } catch {
        alert('An error occurred');
    }

    if (text === "") {
        errorMsg.innerHTML = "Can't be empty"
        return
    }
    else if (text.length > 140) {
        errorMsg.innerHTML = "Message can be a maximum of 140 chars!"
        return
    }
    field.value = ""
    field.innerHTML = ""
    errorMsg.innerHTML = "";
    loadPosts()
};


const loadPosts = async () => {
    const response = await fetch('http://localhost:8080/posts', {
        method: "GET"
    });
    let data = await response.json().then((r) => {return r})
    console.log(data)
    for(let i = 0; i < data.length; i++) {
        let something = await fetch(`http://localhost:8080/user/${data[i].sender}`, {
            method: "GET",
        });
        something = await something.json().then((r) => {return r})
        data[i]["user"] = something;
    }
    console.log(data)
    // load()
    return data
    
}

export { newPost, loadPosts }