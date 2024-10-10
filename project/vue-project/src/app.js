const newPost = async (id, text) => {
    const field = document.getElementById("postText")
    const errorMsg = document.getElementById("errorMsg")
    try {
        // const response = await fetch('http://localhost:8080/createPost', {
        //     method: "POST",
        //     headers: {
        //         "Content-Type": "application/json"
        //     },
        //     body: JSON.stringify({
        //         text: text,
        //         sender: id
        //     })
        // });
        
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
    
    errorMsg.innerHTML = "";
    // const res = await fetch("http://localhost:1337/messages", {
    //     method: "POST",
    //     headers: {
    //         "Content-Type": "application/json"
    //     },
    //     body: JSON.stringify({
    //         sender: sender,
    //         message: text
    //     })
    // });
    // if (res.status === 418) {
    //     errorMsg.innerHTML = "Bad Words are not permitted"
    //     return;
    // }
};


const loadPosts = async () => {
    const response = await fetch('http://localhost:8080/posts', {
        method: "GET"
    });
    let data = await response.json().then((r) => {return r})
    console.log(data)
}

export { newPost, loadPosts }