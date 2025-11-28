const express = require("express");
const router = express.Router()

const logger = require("../middleWare/logger");


router.get("/test", logger, async (req, res) => {
    try {
        await res.send("Vamossss");
    }
    catch (error) {
        console.log(error)
    }
})

// axios.get('url')
//     .then(res => console.log(res.data))
//     .catch(err => console.error(err))




module.exports = router;
