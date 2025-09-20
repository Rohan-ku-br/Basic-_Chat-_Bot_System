const express = require('express')


const app = express()

app.get('/', (req, res) => {
    res.get("hello")

})


module.exports = app