const express = require('express');
const router = express.Router();

const logger = require("./middleware")

router.get("/", logger, (req, res) => {
    res.send("hello from jflkjdslkjflk")
})

module.exports = router;