const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/about', (req, res) => {
    // res.send('About Page')
    // res.json({ page: 'About', description: 'This is the about page.' });
    res.sendFile(__dirname + '/about.html');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
