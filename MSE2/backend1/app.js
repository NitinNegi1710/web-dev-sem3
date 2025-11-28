const express = require("express")
const server = express();


const port = 4000;


server.use(express.json())
server.use(require('./rotes/apis'))

server.listen(port, () => {
    console.log("Server is running");
})