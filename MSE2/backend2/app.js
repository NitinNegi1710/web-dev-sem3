const express = require('express')
const app = express();

const port = 4001;

app.use(express.json());
app.use(require("./route"))

app.get('/', (req, res) => {
    res.send("hello from express")
})

app.listen(port, () => {
    console.log(`server is running on port http://localhost:${port}`)
})