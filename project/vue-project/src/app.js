// import { load } from "./components/Posts.vue";
const newPost = async (id, text, page) => {
  const field = document.getElementById('postText')
  const errorMsg = document.getElementById('errorMsg')
  let textToSend = text.trimStart()
  textToSend = textToSend.trimEnd()
  if (textToSend === '') {
    errorMsg.innerHTML = "Can't be empty"
    return
  } else if (textToSend.length > 140) {
    errorMsg.innerHTML = 'Message can be a maximum of 140 chars!'
    return
  }
  try {
    await fetch('http://localhost:8080/createPost', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: textToSend,
        sender: id,
        page: page
      })
    })
  } catch {
    alert('An error occurred')
  }

  if (text === '') {
    errorMsg.innerHTML = "Can't be empty"
    return
  } else if (text.length > 140) {
    errorMsg.innerHTML = 'Message can be a maximum of 140 chars!'
    return
  }
  field.value = ''
  field.innerHTML = ''
  errorMsg.innerHTML = ''
  loadPosts()
}

const getCookie = (name) => {
  let cookieArr = document.cookie.split(';')
  for (let i = 0; i < cookieArr.length; i++) {
    let cookiePair = cookieArr[i].split('=')
    if (name == cookiePair[0].trim()) {
      return decodeURIComponent(cookiePair[1])
    }
  }
  return null
}

const getCurrentUser = async () => {
  const response = await fetch(`http://localhost:8080/getcookie/${getCookie('sessionToken')}`, {
    method: 'GET'
  })
  const data = await response.json().then((r) => {
    return r
  })
  // console.log(data)
  return data
}

const loadPosts = async (page) => {
  let cookieFriendList = getCookie('friendList')
  // console.log(cookieFriendList)
  // console.log('______________________')
  cookieFriendList = cookieFriendList.split(',')
  // console.log(cookieFriendList)
  // console.log('______________________')

  const response = await fetch('http://localhost:8080/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      friendList: cookieFriendList,
      page: page
    })
  })
  let data = await response.json().then((r) => {
    return r
  })

  for (let i = 0; i < data.length; i++) {
    try {
      let something = await fetch(`http://localhost:8080/user/${data[i].sender}`, {
        method: 'GET'
      })
      something = await something.json().then((r) => {
        return r
      })
      data[i]['user'] = something
    } catch {
      data[i]['user'] = { username: '[deleted user]' }
    }
  }
  return data
}

const loadPostsFromUser = async (username) => {
  const response = await fetch('http://localhost:8080/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      friendList: [username],
      page: username
    })
  })
  let data = await response.json().then((r) => {
    return r
  })

  for (let i = 0; i < data.length; i++) {
    try {
      let something = await fetch(`http://localhost:8080/user/${data[i].sender}`, {
        method: 'GET'
      })
      something = await something.json().then((r) => {
        return r
      })
      data[i]['user'] = something
    } catch {
      data[i]['user'] = { username: '[deleted user]' }
    }
  }
  return data
}

async function checkLogin() {
  try {
    const response = await fetch(`http://localhost:8080/getcookie/${getCookie('sessionToken')}`, {
      method: 'GET'
    })
    data.value = await response.json().then((d) => {
      return d
    })
    isLoggedIn.value = true
  } catch (error) {
    console.error(error)
  }
  if (isLoggedIn.value) {
    username.value = data.value.username
  } else {
    username.value = 'Signed Out'
  }
  let now = new Date()
  now.setTime(now.getTime() + 1 * 24 * 60 * 60 * 1000)
  let expires = 'expires=' + now.toUTCString()
  document.cookie = `friendList=${data.value.friendList};` + expires + ';path=/'
}

const removeFriend = async (friendUsername, id, username) => {
  try {
    const response = await fetch(`http://localhost:8080/removeFriend`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        friendUsername: friendUsername,
        id: id,
        username: username
      })
    })
  } catch (error) {
    alert(error.response?.data?.message || 'An error occurred')
  }
}

const sendRequest = async (request, username) => {
  //request är friends username
    try {
        await fetch(`http://localhost:8080/sendRequest`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                friendUsername: request,
                username: username
            })
        })
    } catch (error) {
        alert(error.response?.data?.message || 'An error occurred')
    }
}

const acceptRequest = async (friendUsername, id, username) => {
    try {
        await fetch(`http://localhost:8080/acceptRequest`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                friendUsername: friendUsername,
                id: id,
                username: username
            })
        })
    } catch (error) {
        alert(error.response?.data?.message || 'An error occurred')
    }
}

const declineRequest = async (request, id) => {
    try {
        await fetch(`http://localhost:8080/declineRequest`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                request: request,
                id: id
            })
        })
    } catch (error) {
        alert(error.response?.data?.message || 'An error occurred')
    }
}


const getChat = async (username, friendUsername) => {
  const response = await fetch('http://localhost:8080/getChat', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      username: username,
      friendUsername: friendUsername
    })
  })
  let data = await response.json().then((r) => {
    return r
  })

  return data
}

const sendDM = async (sender, receiver, message) => {
   await fetch('http://localhost:8080/createDM', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      sender: sender,
      receiver: receiver,
      message: message
    })
  })
}

const getUsers = async ()=>{
  let response = await fetch('http://localhost:8080/getAllUsernames', {
    method: 'GET'
  });
  let data = await response.json().then((r) => {
    return r;
  })
  return data
}

export {
    newPost,
    loadPosts,
    checkLogin,
    loadPostsFromUser,
    getCookie,
    getCurrentUser,
    removeFriend,
    acceptRequest,
    declineRequest,
    sendRequest,
    getChat,
    sendDM,
    getUsers
}
