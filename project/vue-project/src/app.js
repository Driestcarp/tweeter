// import { load } from "./components/Posts.vue";
const newPost = async (id, text) => {
  const field = document.getElementById('postText')
  const errorMsg = document.getElementById('errorMsg')
  let textToSend = text.trimStart();
  textToSend = textToSend.trimEnd();
  try {
    const response = await fetch('http://localhost:8080/createPost', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        text: textToSend,
        sender: id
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

const loadPosts = async () => {
  let cookieFriendList = getCookie('friendList')
  console.log(cookieFriendList)
  console.log('______________________')
  cookieFriendList = cookieFriendList.split(',')
  console.log(cookieFriendList)
  console.log('______________________')
 
  
  const response = await fetch('http://localhost:8080/posts', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      friendList: cookieFriendList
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
      friendList: [username]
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
  console.log(data.value.friendList)
  document.cookie = `friendList=${data.value.friendList};` + expires + ';path=/'
}

export { newPost, loadPosts, checkLogin, loadPostsFromUser }
