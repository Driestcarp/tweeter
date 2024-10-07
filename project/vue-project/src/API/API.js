import express from "express";
import { MongoClient, ServerApiVersion } from 'mongodb';
import mongoSanitize from 'express-mongo-sanitize';
import cors from "cors";
import md5 from "js-md5";

const uri = "mongodb+srv://admin:admin@tdp013-project.fokmv.mongodb.net/?retryWrites=true&w=majority&appName=tdp013-Project";
// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri);
const db = client.db("Twtr");
const users = db.collection("users");

const app = express();
app.use(express.json());
app.use(mongoSanitize());
app.use(cors());


app.get('/', (req, res) => {  
    res.status(200).send("Hello, World!")
});

app.post('/register', async (req, res) => {
    if (await users.findOne({username: req.body.username}) !== null){
        res.status(400).send("Allt är ditt fel")
        return;
    }
    let hash = md5(`**${req.body.username}_|_${req.body.password}??`);
    try {
        users.insertOne({
            username: req.body.username,
            password: hash,
            email: req.body.email,
            firstname: req.body.firstname,
            lastname: req.body.lastname 
        });
        res.status(200).send("added user");
    } catch(error) {
        res.status(400).send("Allt är ditt fel")
    }
    
//   try{
//     let toInsert = req.body;
//     if (!toInsert.username || !toInsert.password) {
//       throw SyntaxError;
//     } 
   
//     messages.insertOne(toInsert);
//     res.sendStatus(200);
//   }catch(error){
//     if (error.name === "BadWordError"){
//       res.status(418).send("Fy på dig, fult ord")
//     }
//     else{
//       res.sendStatus(400);
//     }
   
//   }

});

app.post('/login', async (req,res) => {
    let temp = await users.findOne({username: req.body.username});
    if (temp !== null){
        let hash = md5(`**${req.body.username}_|_${req.body.password}??`);
        if(temp.password == hash){
            res.status(200).send({
                id: temp._id,
                username: temp.username,
                email: temp.email,
                firstname: temp.firstname,
                lastname: temp.lastname
            })
            return
        }
    }
    res.sendStatus(418)

});


app.listen(8080, () => {
    console.log("Listening on localhost:8080");
});