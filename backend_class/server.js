const express = require('express')
const server = express();
const port = 8080;

server.get('/', (req, res) => {
    res.send("Hello world")
})

server.listen(port, () => {
    console.log("server is running")
})