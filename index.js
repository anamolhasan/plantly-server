require("dotenv").config();
const express = require("express");
const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const cors = require("cors");

const app = express();
const port = process.env.PORT || 3000;

// tOsjXYLpuVb1hx6y
// plantly-server

// middleware
app.use(cors());
app.use(express.json());

const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.0ksef.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();

    const plantlyCollection = client.db("plantlysDB").collection("plantly");
    const usersCollection = client.db("plantlysDB").collection("users");

    //  plantly
    app.get("/plantly", async (req, res) => {
      const email = req.query.email;
      let query = {};

      if (email) {
        query = { email }; // শুধু ওই ইউজারের গাছ দেখাবে
      }

      const result = await plantlyCollection.find(query).toArray();
      res.send(result);
    });

    app.get('/plantly/:id', async(req, res)=>{
      const id = req.params.id
      const query = {_id: new ObjectId(id)}

      const result = await plantlyCollection.findOne(query)
      res.send(result)
    })

    app.post("/plantly", async (req, res) => {
      const newPlantly = req.body;
      console.log(newPlantly);

      const result = await plantlyCollection.insertOne(newPlantly);
      res.send(result);
    });

    app.put('/plantly/:id', async(req, res) => {
      const id = req.params.id
      const  filter = {_id: new ObjectId(id)}
      const options = {upsert: true}
      const updatePlant = req.body
      const updateDoc = {
        $set: updatePlant
      }

      const result = await plantlyCollection.updateOne(filter, updateDoc, options)
      res.send(result)

    })

    app.delete('/plantly/:id', async(req, res)=>{
      const id= req.params.id
      const query = {_id: new ObjectId(id)}
      const result = await plantlyCollection.deleteOne(query)
      res.send(result)
    })



    // users
    app.get("/users", async (req, res) => {
      const result = await usersCollection.find().toArray();
      res.send(result);
    });
    app.post("/users", async (req, res) => {
      const newUser = req.body;
      // console.log(newUser);
      const result = await usersCollection.insertOne(newUser);
      res.send(result);
    });

    // Send a ping to confirm a successful connection
    // await client.db("admin").command({ ping: 1 });
    // console.log(
    //   "Pinged your deployment. You successfully connected to MongoDB!"
    // );
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

// simple route
app.get("/", (req, res) => {
  res.send("server is running");
});

// listen
app.listen(port, () => {
  console.log(`✅ Plantly server is running at http://localhost:${port}`);
});
