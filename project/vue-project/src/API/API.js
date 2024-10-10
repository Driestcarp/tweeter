import express from "express";
import { MongoClient, ServerApiVersion } from 'mongodb';
import mongoSanitize from 'express-mongo-sanitize';
import cors from "cors";
import md5 from "js-md5";
import { v4 as uuidv4 } from "uuid";

const uri = "mongodb+srv://admin:admin@tdp013-project.fokmv.mongodb.net/?retryWrites=true&w=majority&appName=tdp013-Project";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri);
const db = client.db("Twtr");
const users = db.collection("users");
const posts = db.collection("posts");

const app = express();
app.use(express.json());
app.use(mongoSanitize());
app.use(cors());


app.get('/', (req, res) => {  
    res.status(200).send("Hello, World!")
});


app.post("/createPost", (req, res) => {
    try{
      let toInsert = req.body;
      let date = new Date()
      let formattedDate = date.getDate() + '/' + (date.getMonth() + 1) + '/' + date.getFullYear() + ' ' + 
                    date.getHours() + ':' + date.getMinutes() + ':' + date.getSeconds();
      toInsert["date"] = formattedDate;
      console.log(toInsert.date)
      if (!toInsert.text || !toInsert.sender || !toInsert.date || Object.keys(toInsert).length !== 3) {
        throw SyntaxError;
      } 
      let badWords = ["$", "<", ">"]
      badWords.forEach((word) => {
          if (toInsert.text.toLowerCase().includes(word)){
            throw SyntaxError
          }
      })
     
      posts.insertOne(toInsert);
      res.sendStatus(200);
    }
    catch(error){
        res.sendStatus(400);     
    }
  });

app.get("/posts", async (req, res) => {
    const queriedData = await posts
    .find({})
    .toArray((err, result) => {
      if (err) throw err;
      return result
    })
    res.status(200).send(queriedData);
})

app.post('/register', async (req, res) => {
    if (await users.findOne({username: req.body.username}) !== null){
        res.status(400).send("Allt är ditt fel")
        return;
    }
    if(
        req.body.username === "" ||
        req.body.password === "" ||
        req.body.email === "" ||
        req.body.firstname === "" ||
        req.body.lastname === ""
    )
    {
        res.sendStatus(418)
        return
    }
    let hash = md5(`**${req.body.username}_|_${req.body.password}??`);
    try {
        users.insertOne({
            username: req.body.username,
            password: hash,
            email: req.body.email,
            firstname: req.body.firstname,
            lastname: req.body.lastname,
            sessionToken: ""
        });
        res.status(200).send("added user");
    } catch(error) {
        res.status(400).send("Allt är ditt fel")
    }
    

});

app.post('/login', async (req,res) => {
    let token = uuidv4()
    let temp = await users.findOne({username: req.body.username});
    if (temp !== null){
        let hash = md5(`**${req.body.username}_|_${req.body.password}??`);
        if(temp.password == hash){
            users.updateOne({"username": req.body.username}, {$set: {"sessionToken": token}})
            res.status(200).send({"token": token})
            return
        }
    }
    res.sendStatus(418)

});

app.get("/getcookie/:cookie", async (req, res) => {
    try {
        const response = await users.findOne({ "sessionToken": req.params.cookie });
        if (response === null) {
            throw TypeError;
        }
        res.status(200).send({
            "username": response.username,
            "firstname": response.firstname,
            "lastname": response.lastname,
            "email": response.email,
            "id": `${response._id}`
        });
      }
      catch (err) {
        if (err.name === "TypeError"){
          res.sendStatus(400);
        }
        else {
          res.sendStatus(500)
        }
      }
});

app.put("/signout/:cookie", (req, res) => {
    try {
        users.updateOne({"sessionToken": req.params.cookie}, {$set: {"sessionToken": ""}})
        res.sendStatus(200)
    } catch {
        res.sendStatus(418)
    }
})


app.get("/messages", async (req, res) => {
    const queriedData = await messages
    .find(req.body)
    .toArray((err, result) => {
      if (err) throw err;
      return result
    })
    res.status(200).send(queriedData);
})

app.listen(8080, () => {
    console.log("Listening on localhost:8080");
});