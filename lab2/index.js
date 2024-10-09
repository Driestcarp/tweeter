const textArea = document.getElementById("ta");
const button = document.getElementById("post");
const errorMsg = document.getElementById("errorMsg");
const messageList = document.getElementById("messagesList");
const senderField = document.getElementById("sender");

async function loadData() {
    messageList.innerHTML = ""
    const response = await fetch("http://localhost:1337/messages", {
        method: "GET"
    });  
    if (!response.ok) {
        console.error('Error:', response.statusText);
        return;
    }

    const data = await response.json();
    for (let i = data.length - 1; i >= 0; i--) {
        let item = data[i];
        let check = "";
        if (item.read) {
            check = "checked"
        }
        messageList.innerHTML += `<li>
        <div class="List" id="${item.mId}">
            <p>${item.sender}</p>
            <p>${item.message}</p>
            <input type="checkbox" name="read" value="${item.mId}" ${check}/>
            <label for="read">Read</label>
        </div>
        </li>`
    };

    var checkboxes = document.querySelectorAll("input[type=checkbox][name=read]");
    checkboxes.forEach(function(checkbox) {
        checkbox.addEventListener('change', async function() {
            try{
                await fetch(`http://localhost:1337/messages/${this.value}`, {
                    method: "PATCH"
                })
            }
            catch{
                this.checked = false;
            }
        })
    });
}

button.addEventListener("click", async () => {
    let text = textArea.value;
    let sender = senderField.value;
    if (text === "" || sender === "") {
        errorMsg.innerHTML = "Can't be empty"
        return
    }
    else if (text.length > 140) {
        errorMsg.innerHTML = "Message can be a maximum of 140 chars!"
        return
    }
    else if (sender.length > 30) {
        errorMsg.innerHTML = "That's not your real name"
        return
    }
    errorMsg.innerHTML = "";
    textArea.value = "";
    senderField.value = "";
    const res = await fetch("http://localhost:1337/messages", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            sender: sender,
            message: text
        })
    });
    if (res.status === 418) {
        errorMsg.innerHTML = "Bad Words are not permitted"
        return;
    }
    loadData()
})

// loadData()
// window.onload = async () => {
//     loadData()
// }
// window.onload = loadData()
