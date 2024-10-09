import express from 'express';
import { MongoClient } from 'mongodb';
import randomId from 'random-id';
import { BadWordError } from './error.mjs';
import mongoSanitize from 'express-mongo-sanitize';

import cors from 'cors';



const uri = "mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.3.0";
const client = new MongoClient(uri);
const db = client.db("labdb");
const messages = db.collection("messages");



const app = express();
app.use(cors(
  {
    origin: 'http://127.0.0.1:5500' 

  }
));
app.use(express.json());
app.use(mongoSanitize());

// Root
app.get('/', function (req, res) {  
  res.status(200).send("Hello, World!")
});


// Messages
app.post("/messages", (req, res) => {
  try{
    let toInsert = req.body;
    toInsert["read"] = false; 
    toInsert["mId"] = randomId(20, 'aA0');
    if (!toInsert.message || !toInsert.sender || Object.keys(toInsert).length !== 4) {
      throw SyntaxError;
    } 
    let badWords = ["fuck", "din mamma", "$", "<", ">"]
    badWords.forEach((word) => {
        if (toInsert.message.toLowerCase().includes(word)){
          throw BadWordError
        }
    })
   
    messages.insertOne(toInsert);
    res.sendStatus(200);
  }catch(error){
    if (error.name === "BadWordError"){
      res.status(418).send("Fy på dig, fult ord")
    }
    else{
      //  console.log(error);
      res.sendStatus(400);
    }
   
  }
});

app.get("/messages", async (req, res) => {
  const queriedData = await messages
  .find(req.body)
  .toArray((err, result) => {
    if (err) throw err;
    return result
  })
  res.status(200).send(queriedData);
})

app.all("/messages", (req, res) => {
  res.status(405).send("You can't do that");
})


// Message <id>
app.get("/messages/:id", async (req, res) => {
  try {
    const response = await messages
      .findOne({ "mId":req.params.id })
      .then((result) => { 
          return result;
      });
      if (response === null) {
        throw TypeError;
      }
    res.status(200).send(response);
  }
  catch (err) {
    if (err.name === "TypeError"){
      res.sendStatus(400);
    }
    else {
      res.sendStatus(500)
    }
  }
})


app.patch("/messages/:id", async (req, res) => {
  try {
    const currentReadStatus = await messages
      .findOne({ "mId": req.params.id })
      .then((result) => {
          return result.read;
      });
    const newVal = {$set: {"read": !currentReadStatus }}
    messages.updateOne({ "mId":req.params.id}, newVal).then((result) => {
      //console.log(result.matchedCount + " Documents PATCHED")
    });
    res.status(200).send(`Toggled 'read'-status on document '${req.params.id}'`);
  }
  catch (err) {
    if (err.name === "TypeError"){
      res.sendStatus(400);
    }
    else {
      res.sendStatus(500)
    }
  }
})

app.all("/messages/:id", (req, res) => {
  res.status(405).send("You can't do that");
})

// Påskägg
app.all("/teapot", (req, res) => {
  res.sendStatus(418);
})


// 404
app.all('*', (req, res) => {
  res.status(404).send('404 Not Found');
});

app.listen(1337, () => {
  console.log(`Listening on http://127.0.0.1:1337`)
})

export {app}