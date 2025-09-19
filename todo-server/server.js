const express = require('express')
const dotenv = require('dotenv')
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
dotenv.config();

const app = express()
app.use(cors())
app.use(express.json());

const port = process.env.PORT || 5000;

// mongodb connection
const uri = "mongodb+srv://admin:677324@cluster0.s3p49ek.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
// const uri = "mongodb+srv://admin:677324@cluster0.s3p49ek.mongodb.net/todo-apis?retryWrites=true&w=majority&appName=Cluster0";

  //  const uri = "mongodb+srv://admin:677324@cluster0.s3p49ek.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0"

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

    const database = client.db("todo-apis")
    const todoscollection = database.collection("todo")

async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    await client.connect();
    // Send a ping to confirm a successful connection
    await client.db("admin").command({ ping: 1 });
    console.log("Pinged your deployment. You successfully connected to MongoDB!");

  } catch (error) {
    console.error("mongodb connection error:")
    
  }
}
run().catch(console.dir)
// mongo end

app.get('/', async (req, res) => {
        res.send("Backend is running successfully 🚀");
    });

// APIs connection
    app.get('/todo', async (req, res) => {
      try {
        let todo = (await todoscollection.find({}).toArray()).reverse();
        res.send(todo);
        
      } catch (error) {
        res.status(500).send("error:" + error);
        
      }
    });

    app.post('/todo', async (req, res) => {

      try {
        const { title, description, complited, timestamp } = req.body
        if (!title || !description) {
          res.json('Must provided a title and description requard')
        }
        const todoObj = {
          title: title,
          description: description,
          complited: complited,
          timestamp: timestamp ? timestamp : new Date().toISOString()
        }

        let todo = await todoscollection.insertOne(todoObj)

        // console.log('req body', req?.body);
        res.status(201).json(todoObj)
        
      } catch (error) {
        res.status(400).send("error:" + error);
        
      }
    });

    app.delete('/todo/:id', async (req, res) => {
      const { id } = req.params;
      try {
        const rst = await todoscollection.deleteOne({ _id: new ObjectId(id)})
        if (rst.deletedCount === 0) {
          return res.send('document not found')        
        }
        res.send({message: 'document is deleted successfully!'})       
      } catch (error) {
        res.send('error from server apis')
      }
    })

app.listen(port, async () => {
  console.log(`Applications is app listening on port ${port}`)
})
