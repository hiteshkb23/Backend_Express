import express from 'express'
import 'dotenv/config'

//The express() function creates a new Express application instance,
//This app object is the main interface for configuring and running the server.
const app = express()
const port = process.env.PORT || 3000


///////////1
//app.get() is a method that defines how the server should respond to an HTTP GET request.
// The first argument, "/", is the route or URL path
app.get("/", (req,res) => {
    res.send("hello from hitesh");
});

//another route
app.get("/coffee", (req,res) => {
    res.send("hello from hitesh while drinking coffee");
});

app.get("/twitter", (req,res) => {
    res.send("hello from hitesh in twitter");
});


/////////////2
/*
here
.use() is a tool for adding middleware to your application
express.json() middleware intercepts the incoming request before
it reaches the route handler (app.post('/teas', ...) in this case).
It reads the JSON data from the request body, parses it into
a JavaScript object, and then adds that object to the req.body property
*/
app.use(express.json())

let teaData = []
let nextId = 1

//add a tea
app.post('/teas', (req,res) => {
    const {name,price} = req.body;
    const newTea = {id:nextId++, name, price};
    teaData.push(newTea)
    res.status(201).send(newTea);
})

//get all tea
app.get('/teas', (req,res) => {
    res.status(200).send(teaData);
})

//get tea by id
app.get('/teas/:id',(req,res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if(!tea){
        return res.status(404).send('tea not found')
    }
    res.status(200).send(tea)
})

//update tea
//.put method defines how the server should respond to a HTTP PUT request
app.put('/teas/:id' ,(req,res) => {
    const tea = teaData.find(t => t.id === parseInt(req.params.id))
    if(!tea){
        return res.status(404).send('tea not found')
    }
    const {name,price} = req.body
    tea.name = name
    tea.price = price
    res.status(200).send(tea)
})

//deleting tea
app.delete('/teas/:id' ,(req,res) => {
    const index = teaData.findIndex(t => t.id === parseInt(req.params.id))
    if(index === -1){
        return res.status(404).send('tea not found')
    }
    teaData.splice(index, 1)
    return res.status(204).send('deleted')
})

app.listen(port, () => {
    console.log(`server is running at port: ${port}...`);
})