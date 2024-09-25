const textArea = document.getElementById("ta")
const button = document.getElementById("post")
const erroeMsg = document.getElementById("errorMsg")

button.addEventListener("click", () => {
    let text = textArea.value;
    if (text === ""){
        erroeMsg.innerHTML = "Can't be empty"
    }
    else if (text.length >= 140){

        erroeMsg.innerHTML = "Message can be a maximum of 140 chars!"
    }
    else{
        textArea.value = "";
        console.log(text);
    }
})

document.getElementById("cookies").innerHTML = document.cookie