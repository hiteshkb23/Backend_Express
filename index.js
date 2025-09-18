import express from 'express'
import 'dotenv/config'
import logger from "./logger.js";
import morgan from "morgan";

//The express() function creates a new Express application instance,
//This app object is the main interface for configuring and running the server.
const app = express()
const port = process.env.PORT || 3000

const morganFormat = ":method :url :status :response-time ms";
//adding a middleware
app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  })
);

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


/*
for winston and morgan part
const morganFormat = ":method :url :status :response-time ms";: This line defines a custom log format.
It tells Morgan what information to capture for each request
app.use(morgan(morganFormat, { ... })): This line adds Morgan as middleware to the Express application.
stream: { write: (message) => { ... } }: This is the key part of the integration. Instead of writing 
logs to the console, this configuration redirects Morgan's output to a stream.

then
logObject is converted to a JSON string, and then sends it to the Winston logger using logger.info().
Winston then handles writing this JSON log to its configured transports 

workflow:
-An HTTP request (e.g., GET /coffee) is received by your Node.js server. The first piece of middleware the request encounters is Morgan
-Morgan intercepts the request and collects information based on the morganFormat string (:method :url :status :response-time ms).
-Instead of printing this information to the console, Morgan uses the custom stream you've provided in its configuration.
-The custom stream tells Morgan to send its log output to the write function.
-The write function then parses this string, extracts the method, URL, status, and response time, and creates a structured JavaScript object from it.
-This object is then converted into a JSON string and handed to winston logger
-The Winston logger object receives the JSON string. Since you've configured Winston to use multiple transports,
it processes the log entry and sends it to each destination

*/