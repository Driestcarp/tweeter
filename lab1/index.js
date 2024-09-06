import express from 'express';
import { MongoClient } from 'mongodb';

const uri = "mongodb://127.0.0.1:27017/?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.3.0";
const client = new MongoClient(uri);
const db = client.db("labdb");
const messages = db.collection("messages");

const app = express();
app.use(express.json());


app.get('/', function (req, res) {  
  res.send('/output.jpg')
});

// app.get('/a', function (req, res) {
//   res.send('AAAAAAAAAAAA World!')
// });

app.post("/messages", (req, res) => {
  try{
    messages.insertOne(req.body);
    res.sendStatus(200);
  }catch(error){
    console.log(error);
    res.sendStatus(418);
  }
});

app.get("/messages", async (req, res) => {
  let queriedData = await messages.find(req.body).toArray((err, result) => {
    if (err) throw err;
    return result
  })
  console.log(queriedData)
  res.status(200).send(JSON.stringify(queriedData));
})

let server = app.listen(1337, () => {
  let port = server.address().port
  console.log(`Listening on http://127.0.0.1:${port}`)
})
