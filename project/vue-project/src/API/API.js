import express from 'express'
import { MongoClient, ServerApiVersion, ObjectId } from 'mongodb'
import mongoSanitize from 'express-mongo-sanitize'
import cors from 'cors'
import md5 from 'js-md5'
import { v4 as uuidv4 } from 'uuid'
import http from 'http'
import { Server } from 'socket.io'

const uri =
  'mongodb+srv://admin:admin@tdp013-project.fokmv.mongodb.net/?retryWrites=true&w=majority&appName=tdp013-Project'
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri)
const db = client.db('Twtr')
const users = db.collection('users')
const posts = db.collection('posts')
const chat = db.collection('chat')

const app = express()
const server = http.createServer(app)
const io = new Server(server, {
  cors: {
    origins: 'http://localhost:5173/',
    methods: ['GET', 'POST', 'PATCH']
  }
})

app.use(express.static('client'))
app.use(express.json())
app.use(mongoSanitize())
app.use(
  cors({
    origins: ['http://127.0.0.1:5173'],
    methods: ['GET', 'POST', 'PATCH', 'PUT']
  })
)

const changeStream = posts.watch()
changeStream.on('change', (next) => {
  console.log('Database updated')
  io.emit('postsUpdated', 'AAA')
})

const changeStream_users = users.watch()
changeStream_users.on('change', (next) => {
  console.log('Database updated')
  io.emit('usersUpdated', 'AAA')
})

const changeStream_chat = chat.watch()
changeStream_chat.on('change', (next) => {
  console.log('Database updated')
  io.emit('chatUpdated', 'AAA')
})

app.get('/', (req, res) => {
  res.status(200).send('Hello, World!')
})

app.get('/user/:id', async (req, res) => {
  try {
    let o_id = new ObjectId(req.params.id)
    const response = await users.findOne({ _id: o_id })
    res.status(200).send({
      username: response.username,
      firstname: response.firstname,
      lastname: response.lastname
    })
    return
  } catch {
    console.log('fel')
    res.sendStatus(404)
    return
  }
})

app.post('/createPost', (req, res) => {
  try {
    let toInsert = req.body
    let date = new Date()
    // let formattedDate =
    //   date.getDate() +
    //   '/' +
    //   (date.getMonth() + 1) +
    //   '/' +
    //   date.getFullYear() +
    //   ' ' +
    //   date.getHours() +
    //   ':' +
    //   date.getMinutes() +
    //   ':' +
    //   date.getSeconds()
    toInsert['date'] = date.toString()
    console.log(toInsert.date)
    if (
      !toInsert.text ||
      !toInsert.sender ||
      !toInsert.date ||
      Object.keys(toInsert).length !== 3
    ) {
      throw SyntaxError
    }
    let badWords = ['$', '<', '>']
    badWords.forEach((word) => {
      if (toInsert.text.toLowerCase().includes(word)) {
        throw SyntaxError
      }
    })

    posts.insertOne(toInsert)
    res.sendStatus(200)
  } catch (error) {
    res.sendStatus(400)
  }
})

const getIdInstedOfUsername = async (username) => {
  try {
    const response = await users.findOne({ username: username })
    return `${response._id}`
  } catch {
    return ''
  }
}

app.post('/posts', async (req, res) => {
  let friendList = req.body.friendList

  let temp = []
  for (let i = 0; i < friendList.length; i++) {
    let uid = await getIdInstedOfUsername(friendList[i])
    const queriedData = await posts.find({ sender: uid }).toArray((err, result) => {
      if (err) throw err
      return result
    })
    temp = temp.concat(queriedData)
  }
  res.status(200).send(temp)
})

app.post('/register', async (req, res) => {
  if ((await users.findOne({ username: req.body.username })) !== null) {
    res.status(400).send('Allt är ditt fel')
    return
  }
  if (
    req.body.username === '' ||
    req.body.password === '' ||
    req.body.email === '' ||
    req.body.firstname === '' ||
    req.body.lastname === ''
  ) {
    res.sendStatus(418)
    return
  }
  let hash = md5(`**${req.body.username}_|_${req.body.password}??`)
  try {
    users.insertOne({
      username: req.body.username,
      password: hash,
      email: req.body.email,
      firstname: req.body.firstname,
      lastname: req.body.lastname,
      sessionToken: '',
      friendList: [req.body.username],
      friendRequests: []
    })
    res.status(200).send('added user')
  } catch (error) {
    res.status(400).send('Allt är ditt fel')
  }
})

app.post('/login', async (req, res) => {
  let token = uuidv4()
  let temp = await users.findOne({ username: req.body.username })
  if (temp !== null) {
    let hash = md5(`**${req.body.username}_|_${req.body.password}??`)
    if (temp.password == hash) {
      users.updateOne({ username: req.body.username }, { $set: { sessionToken: token } })
      res.status(200).send({ token: token })
      return
    }
  }
  res.sendStatus(400)
})

app.get('/getcookie/:cookie', async (req, res) => {
  try {
    const response = await users.findOne({ sessionToken: req.params.cookie })
    if (response === null) {
      throw TypeError
    }
    res.status(200).send({
      username: response.username,
      firstname: response.firstname,
      lastname: response.lastname,
      email: response.email,
      id: `${response._id}`,
      friendList: response.friendList,
      friendRequests: response.friendRequests
    })
  } catch (err) {
    if (err.name === 'TypeError') {
      res.sendStatus(400)
    } else {
      res.sendStatus(500)
    }
  }
})

app.put('/signout/:cookie', async (req, res) => {
  try {
    await users.updateOne({ sessionToken: req.params.cookie }, { $set: { sessionToken: "" }})
    res.sendStatus(200);
  } catch {
    res.sendStatus(400)
  }
})

app.get('/messages', async (req, res) => {
  const queriedData = await messages.find(req.body).toArray((err, result) => {
    if (err) throw err
    return result
  })
  res.status(200).send(queriedData)
})

app.get('/searchForUsers/:searchQuery', async (req, res) => {
  let searchQuery = req.params.searchQuery

  let temp = []
  try {
    const response = await users
      .find({ username: { $regex: searchQuery, $options: 'i' } })
      .toArray((err, result) => {
        if (err) throw err
        return result
      })
    if (response === null) {
      throw TypeError
    }
    for (let index = 0; index < response.length; index++) {
      temp.push(response[index].username)
    }
    console.log(temp)

    res.status(200).send(temp)
  } catch (err) {
    if (err.name === 'TypeError') {
      res.sendStatus(400)
    } else {
      res.sendStatus(500)
    }
  }
})

app.get('/getAllUsernames', async (req, res) => {
  try {
    const response = await users.find({}).toArray((err, res) => {
      if (err) throw err
      return res
    });
    for(let i = 0; i < response.length; i++) {
      response[i] = response[i].username
    }
    res.status(200).send(response);
  } catch {
    return res.status(400).send([]);
  }
})

app.patch('/removeFriend', async (req, res) => {
  let friendUsername = req.body.friendUsername
  let id = new ObjectId(req.body.id)
  let username = req.body.username
  let friendId = new ObjectId(await getIdInstedOfUsername(friendUsername))

  try {
    users.updateOne({ _id: id }, { $pull: { friendList: friendUsername } })
    users.updateOne({ _id: friendId }, { $pull: { friendList: username } })
    res.sendStatus(200)
  } catch (err) {
    if (err.name === 'TypeError') {
      res.sendStatus(400)
    } else {
      res.sendStatus(500)
    }
  }
})

app.patch('/sendRequest', async (req, res) => {
  let friendUsername = req.body.friendUsername
  let username = req.body.username
  let friendId = new ObjectId(await getIdInstedOfUsername(friendUsername))
  const currentFriends = await users.findOne({ username: friendUsername, friendList: username })
  if (friendUsername === username || currentFriends) {
    res.sendStatus(200)
    return
  }

  try {
    users.updateOne({ _id: friendId }, { $addToSet: { friendRequests: username } })
    res.sendStatus(200)
  } catch (err) {
    if (err.name === 'TypeError') {
      res.sendStatus(400)
    } else {
      res.sendStatus(500)
    }
  }
})

app.patch('/acceptRequest', async (req, res) => {
  let friendUsername = req.body.friendUsername
  let id = new ObjectId(req.body.id)
  let username = req.body.username
  let friendId = new ObjectId(await getIdInstedOfUsername(friendUsername))
  try {
    users.updateOne({ _id: id }, { $push: { friendList: friendUsername } })
    users.updateOne({ _id: id }, { $pull: { friendRequests: friendUsername } })
    users.updateOne({ _id: friendId }, { $push: { friendList: username } })
    res.sendStatus(200)
  } catch (err) {
    if (err.name === 'TypeError') {
      res.sendStatus(400)
    } else {
      res.sendStatus(500)
    }
  }
})

app.patch('/declineRequest', async (req, res) => {
  let request = req.body.request
  let id = new ObjectId(req.body.id)
  try {
    users.updateOne({ _id: id }, { $pull: { friendRequests: request } })
    res.sendStatus(200)
  } catch (err) {
    if (err.name === 'TypeError') {
      res.sendStatus(400)
    } else {
      res.sendStatus(500)
    }
  }
})

app.post('/getChat', async (req, res) => {
  let username = req.body.username
  let friendUsername = req.body.friendUsername

  const fromMe = await chat.find({sender: username, receiver: friendUsername }).toArray((err, result) => {
    if (err) throw err
    return result
  })
  const toMe = await chat.find({sender: friendUsername, receiver: username}).toArray((err, restult) => {
    return result;
  })
  let temp = fromMe.concat(toMe)
  temp.sort((a, b) => new Date(a.date) - new Date(b.date))
  res.status(200).send(temp)
})

app.post('/createDM', async (req, res) => {
  let sender = req.body.sender;
  let receiver = req.body.receiver;
  let message = req.body.message;
  if (message === "") {
    return res.sendStatus(400);
  }
  try {
    await chat.insertOne({
      sender: sender,
      receiver: receiver,
      message: message,
      date: new Date().toString()
    })
    return res.sendStatus(200);
  } catch {
    return res.sendStatus(500);
  }
})


io.on('connection', (socket) => {
  socket.on('disconnect', () => {
  })
})

server.listen(8080, () => {
  console.log('Listening on localhost:8080')
})
