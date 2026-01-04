const express = require('express')
const path = require('path')
const app = express()
const port = 3000

//create own middleware
const study = (req, res, next) => {
    console.log('Studying Middleware')
    next()
}

//Middleware to serve static files
app.use(express.static(path.join(__dirname, "public"))) 
app.use(study)


app.get('/hello', (req, res) => {
  res.send('Hello World user')
    // res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.get('/about', (req, res) => {
  res.send('About Page')
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
