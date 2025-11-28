const http = require("http")
const server = http.createServer((req, res) => {

    console.log(req.method, req.url)
    res.writeHead(200, {
        'Content-Type': 'text/plain',
    })
    res.end("success")
})

server.listen(8080, () => {
    console.log("server is running")
})