import express from 'express';
import { MongoClient } from 'mongodb';
import randomId from 'random-id';

const uri = "mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.3.0";
const client = new MongoClient(uri);
const db = client.db("labdb");
const messages = db.collection("messages");

const app = express();
app.use(express.json());


app.get('/', function (req, res) {  
  res.send('Yay!')
});

// app.get('/a', function (req, res) {
//   res.send('AAAAAAAAAAAA World!')
// });

app.post("/messages", (req, res) => {
  try{
    let toInsert = req.body;
    toInsert["read"] = false; 
    toInsert["mId"] = randomId(20, 'aA0');
    messages.insertOne(toInsert);
    res.sendStatus(200);
  }catch(error){
    console.log(error);
    res.sendStatus(418);
  }
});

app.get("/messages", async (req, res) => {
  const queriedData = await messages
  .find(req.body)
  .toArray((err, result) => {
    if (err) throw err;
    return result
  })
  
  console.log(queriedData)
  res.status(200).send(queriedData);
})

app.get("/message/:id", async (req, res) => {
  const response = await messages
        .findOne({ "mId":req.params.id })
        .then((result) => { return result });
  res.status(200).send(response);
})

app.patch("/message/:id", async (req, res) => {
  const response = await messages
        .findOne({ "mId": req.params.id })
        .then((result) => {return result;});
  const newVal = {$set: {"read": !response.read}}
  messages.updateOne({ "mId":req.params.id}, newVal).then((result) => {
    console.log(result.matchedCount + " Documents PATCHED")
  });
  res.sendStatus(200);
})



app.get('*', (req, res) => {
  res.status(404).send('404');
});

let server = app.listen(1337, () => {
  let port = server.address().port
  console.log(`Listening on http://127.0.0.1:${port}`)
})
