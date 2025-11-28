
const http = require('http');
const port = 4000;
const app = http.createServer((req, res) => {
    res.end("hello from server");
})


app.listen(port, () => {
    console.log(`server is running on http://localhost:${port}`);
});