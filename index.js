require('dotenv').config()
const express = require('express')
const app = express()
const port = process.env.PORT || 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/insta', (req, res) => {
    res.send('harsh_srimal')
})

app.get('/login', (req, res) => {
    res.send('Please enter your login details')
})

app.get('/youtube', (req, res) => {
    res.send('Welcome to my youtube channel')
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
  console.log(`http://localhost:${port}`)
})
